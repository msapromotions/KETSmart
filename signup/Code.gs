/**
 * Free email sign-up with one-time codes
 * Google Sheet + Google Apps Script only (no server, no paid services).
 *
 * Actions (sent by POST as JSON text, or GET for check_pass):
 *   request_code  { name, email, privacy, marketing, website (honeypot), elapsed }
 *   verify_code   { email, code }
 *   check_pass    { pass }
 *
 * Secrets live in Script Properties (created by setup()). Nothing secret is in the page.
 */

// ===================== 1. EDIT THESE =====================
var CONFIG = {
  COURSE_URL: 'https://example.com/my-course/',   // where people go after a correct code
  COURSE_NAME: 'My Online Course',                 // shown in the email
  FROM_NAME: 'My Online Course',                   // sender name in the email
  SHEET_TAB: 'signups',

  CODE_MINUTES: 10,          // a code works for 10 minutes
  MAX_WRONG_GUESSES: 5,      // per code
  MAX_CODES_PER_EMAIL: 3,    // per email, in any 10 minutes
  EMAIL_WINDOW_MINUTES: 10,
  MAX_CODES_PER_HOUR: 30,    // everyone together (stops bots draining your quota)
  MAX_CODES_PER_DAY: 80,     // everyone together; keep below your daily quota
  QUOTA_RESERVE: 10,         // stop when fewer than this many emails are left today
  MIN_SECONDS_ON_PAGE: 3,    // faster than this looks like a bot
  PASS_DAYS: 30,             // how long an access pass is valid
  CHECK_PASS_AGAINST_SHEET: true // a deleted row = pass stops working
};
// =========================================================

var HEADERS = ['email', 'name', 'marketing consent', 'date accepted',
               'first sign-up date', 'last verified date', 'number of verifications'];

/* ---------------------------------------------------------------
 * SETUP: run once from the editor (Run > setup). Safe to run again.
 * ------------------------------------------------------------- */
function setup() {
  var props = PropertiesService.getScriptProperties();
  if (!props.getProperty('HMAC_SECRET')) props.setProperty('HMAC_SECRET', randomSecret_());
  if (!props.getProperty('CODE_SECRET')) props.setProperty('CODE_SECRET', randomSecret_());

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Open this script from your Google Sheet (Extensions > Apps Script) and run setup again.');
  props.setProperty('SHEET_ID', ss.getId());

  var sh = ss.getSheetByName(CONFIG.SHEET_TAB) || ss.insertSheet(CONFIG.SHEET_TAB);
  sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
  sh.setFrozenRows(1);
  sh.getRange('D:F').setNumberFormat('yyyy-mm-dd hh:mm:ss');
  sh.getRange('G:G').setNumberFormat('0');

  Logger.log('Setup done. Sheet: ' + ss.getUrl());
  Logger.log('Emails you can still send today: ' + MailApp.getRemainingDailyQuota());
}

/** Sends one test email to you (the script owner) and shows the quota left. */
function sendTestEmail() {
  var me = Session.getEffectiveUser().getEmail();
  MailApp.sendEmail({
    to: me,
    subject: 'Test from your sign-up script',
    body: 'It works. Emails left today: ' + MailApp.getRemainingDailyQuota(),
    name: CONFIG.FROM_NAME
  });
  Logger.log('Test email sent to ' + me + '. Emails left today: ' + MailApp.getRemainingDailyQuota());
}

/** Emergency switch: makes every existing access pass invalid. */
function revokeAllPasses() {
  PropertiesService.getScriptProperties().setProperty('HMAC_SECRET', randomSecret_());
  Logger.log('All passes revoked. Everyone must verify their email again.');
}

/* ---------------------------------------------------------------
 * WEB APP ENTRY POINTS
 * ------------------------------------------------------------- */
function doPost(e) {
  var data;
  try {
    var raw = (e && e.postData && e.postData.contents) || '';
    if (raw.length > 2000) return reply_({ ok: false, error: 'too_large' });
    data = JSON.parse(raw);
  } catch (err) {
    return reply_({ ok: false, error: 'bad_request' });
  }
  return route_(data);
}

function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.action === 'check_pass') return route_({ action: 'check_pass', pass: p.pass });
  return reply_({ ok: true, service: 'signup', actions: ['request_code', 'verify_code', 'check_pass'] });
}

function route_(data) {
  try {
    if (!data || typeof data !== 'object') return reply_({ ok: false, error: 'bad_request' });
    switch (data.action) {
      case 'request_code': return reply_(requestCode_(data));
      case 'verify_code':  return reply_(verifyCode_(data));
      case 'check_pass':   return reply_(checkPass_(data));
      default:             return reply_({ ok: false, error: 'unknown_action' });
    }
  } catch (err) {
    console.error(err);
    return reply_({ ok: false, error: 'server_error' });
  }
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/* ---------------------------------------------------------------
 * ACTION 1: request_code
 * ------------------------------------------------------------- */
function requestCode_(d) {
  // Honeypot / too fast: pretend it worked, send nothing.
  if (str_(d.website) !== '') return { ok: true, sent: true };
  if (Number(d.elapsed) < CONFIG.MIN_SECONDS_ON_PAGE * 1000) return { ok: true, sent: true };

  var email = cleanEmail_(d.email);
  if (!email) return { ok: false, error: 'bad_email' };
  var name = cleanName_(d.name);
  if (!name) return { ok: false, error: 'bad_name' };
  if (d.privacy !== true) return { ok: false, error: 'privacy_required' };
  var marketing = d.marketing === true;

  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return { ok: false, error: 'busy' };
  try {
    var cache = CacheService.getScriptCache();
    var key = emailKey_(email);
    var now = Date.now();

    // Per-email limit: max N codes in the window.
    var sentKey = 'sent:' + key;
    var windowMs = CONFIG.EMAIL_WINDOW_MINUTES * 60000;
    var sent = JSON.parse(cache.get(sentKey) || '[]').filter(function (t) { return now - t < windowMs; });
    if (sent.length >= CONFIG.MAX_CODES_PER_EMAIL) {
      var waitSec = Math.ceil((sent[0] + windowMs - now) / 1000);
      return { ok: false, error: 'too_many_codes', retry_after: waitSec };
    }

    // Overall limits (all visitors together) + real Gmail quota.
    var props = PropertiesService.getScriptProperties();
    var g = globalCounts_(props, now);
    if (g.hourCount >= CONFIG.MAX_CODES_PER_HOUR || g.dayCount >= CONFIG.MAX_CODES_PER_DAY) {
      return { ok: false, error: 'busy_try_later' };
    }
    if (MailApp.getRemainingDailyQuota() <= CONFIG.QUOTA_RESERVE) {
      return { ok: false, error: 'busy_try_later' };
    }

    // New code. Only its hash is stored. A new code replaces any older one.
    var code = randomCode_();
    var salt = Utilities.getUuid();
    var record = {
      h: codeHash_(email, code, salt),
      s: salt,
      exp: now + CONFIG.CODE_MINUTES * 60000,
      wrong: 0,
      name: name,
      marketing: marketing,
      accepted: now
    };

    MailApp.sendEmail({
      to: email,
      subject: 'Your code for ' + CONFIG.COURSE_NAME + ': ' + code,
      body: 'Your sign-up code is: ' + code + '\n\n' +
            'It works once, for ' + CONFIG.CODE_MINUTES + ' minutes.\n' +
            'If you did not ask for this, you can ignore this email.\n',
      name: CONFIG.FROM_NAME
    });

    cache.put('code:' + key, JSON.stringify(record), CONFIG.CODE_MINUTES * 60);
    sent.push(now);
    cache.put(sentKey, JSON.stringify(sent), CONFIG.EMAIL_WINDOW_MINUTES * 60);
    g.hourCount++; g.dayCount++;
    props.setProperty('GLOBAL_COUNTS', JSON.stringify(g));

    return { ok: true, sent: true, minutes: CONFIG.CODE_MINUTES };
  } finally {
    lock.releaseLock();
  }
}

/* ---------------------------------------------------------------
 * ACTION 2: verify_code
 * ------------------------------------------------------------- */
function verifyCode_(d) {
  var email = cleanEmail_(d.email);
  var code = str_(d.code).replace(/\s+/g, '');
  if (!email) return { ok: false, error: 'bad_email' };
  if (!/^\d{6}$/.test(code)) return { ok: false, error: 'wrong_code' };

  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return { ok: false, error: 'busy' };
  try {
    var cache = CacheService.getScriptCache();
    var codeKey = 'code:' + emailKey_(email);
    var rec = JSON.parse(cache.get(codeKey) || 'null');
    var now = Date.now();
    if (!rec || now > rec.exp) { cache.remove(codeKey); return { ok: false, error: 'expired' }; }

    if (!safeEqual_(codeHash_(email, code, rec.s), rec.h)) {
      rec.wrong++;
      if (rec.wrong >= CONFIG.MAX_WRONG_GUESSES) {
        cache.remove(codeKey);
        return { ok: false, error: 'too_many_wrong' };
      }
      var secondsLeft = Math.max(1, Math.floor((rec.exp - now) / 1000));
      cache.put(codeKey, JSON.stringify(rec), secondsLeft);
      return { ok: false, error: 'wrong_code', tries_left: CONFIG.MAX_WRONG_GUESSES - rec.wrong };
    }

    // Correct: burn the code first so it can never be used again.
    cache.remove(codeKey);
    saveSignup_(email, rec.name, rec.marketing, new Date(rec.accepted), new Date(now));

    return {
      ok: true,
      pass: makePass_(email, now),
      redirect: CONFIG.COURSE_URL
    };
  } finally {
    lock.releaseLock();
  }
}

/* ---------------------------------------------------------------
 * ACTION 3: check_pass (for your course pages)
 * ------------------------------------------------------------- */
function checkPass_(d) {
  var info = readPass_(str_(d.pass));
  if (!info) return { ok: true, valid: false };
  if (CONFIG.CHECK_PASS_AGAINST_SHEET && findRow_(getSheet_(), info.e) < 0) {
    return { ok: true, valid: false };
  }
  return { ok: true, valid: true, email: info.e, expires: new Date(info.exp).toISOString() };
}

/* ---------------------------------------------------------------
 * SHEET
 * ------------------------------------------------------------- */
function getSheet_() {
  var id = PropertiesService.getScriptProperties().getProperty('SHEET_ID');
  if (!id) throw new Error('Run setup() first.');
  return SpreadsheetApp.openById(id).getSheetByName(CONFIG.SHEET_TAB);
}

function findRow_(sh, email) {
  var last = sh.getLastRow();
  if (last < 2) return -1;
  var col = sh.getRange(2, 1, last - 1, 1).getValues();
  for (var i = 0; i < col.length; i++) {
    if (String(col[i][0]).trim().toLowerCase() === email) return i + 2;
  }
  return -1;
}

/** One row per email: insert the first time, update after that. Caller holds the lock. */
function saveSignup_(email, name, marketing, acceptedAt, verifiedAt) {
  var sh = getSheet_();
  var row = findRow_(sh, email);
  var consent = marketing ? 'yes' : 'no';
  if (row < 0) {
    sh.appendRow([asText_(email), asText_(name), consent, acceptedAt, verifiedAt, verifiedAt, 1]);
  } else {
    var count = Number(sh.getRange(row, 7).getValue()) || 0;
    sh.getRange(row, 2, 1, 3).setValues([[asText_(name), consent, acceptedAt]]);
    sh.getRange(row, 6, 1, 2).setValues([[verifiedAt, count + 1]]);
  }
}

/** Text that starts with = + - @ (or a tab/return) is stored as plain text, never a formula. */
function asText_(v) {
  var s = String(v);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

/* ---------------------------------------------------------------
 * INPUT CHECKS
 * ------------------------------------------------------------- */
function str_(v) { return (typeof v === 'string') ? v.trim() : ''; }

/**
 * Returns a lower-case email, or '' if it is not one plain address.
 * Refuses commas, semicolons, spaces, quotes, angle brackets and line breaks,
 * so nobody can sneak in extra recipients.
 */
function cleanEmail_(v) {
  var s = str_(v).toLowerCase();
  if (s.length < 6 || s.length > 254) return '';
  if (/[\s,;:<>()\[\]"'\\\/%!#$&*=?^`{|}~]/.test(s)) return '';
  var m = /^([a-z0-9](?:[a-z0-9._+-]{0,62}[a-z0-9])?)@([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*\.[a-z]{2,24})$/.exec(s);
  if (!m) return '';
  if (s.indexOf('..') >= 0) return '';
  return s;
}

function cleanName_(v) {
  var s = str_(v).replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim();
  if (s.length < 1 || s.length > 80) return '';
  return s;
}

/* ---------------------------------------------------------------
 * CRYPTO HELPERS
 * ------------------------------------------------------------- */
function secret_(name) {
  var s = PropertiesService.getScriptProperties().getProperty(name);
  if (!s) throw new Error('Missing ' + name + '. Run setup() first.');
  return s;
}

function randomSecret_() {
  var parts = [];
  for (var i = 0; i < 4; i++) parts.push(Utilities.getUuid());
  return b64_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, parts.join('')));
}

/** Uniform random 6-digit code from UUID randomness (no Math.random). */
function randomCode_() {
  var limit = Math.floor(4294967296 / 1000000) * 1000000;
  while (true) {
    var b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, Utilities.getUuid() + Utilities.getUuid());
    var n = (((b[0] & 255) * 16777216) + ((b[1] & 255) << 16) + ((b[2] & 255) << 8) + (b[3] & 255));
    if (n < limit) return ('000000' + (n % 1000000)).slice(-6);
  }
}

function hmac_(text, key) {
  return b64_(Utilities.computeHmacSha256Signature(text, key, Utilities.Charset.UTF_8));
}

function b64_(bytes) { return Utilities.base64EncodeWebSafe(bytes).replace(/=+$/, ''); }

function emailKey_(email) { return hmac_('email|' + email, secret_('CODE_SECRET')).slice(0, 40); }

function codeHash_(email, code, salt) { return hmac_('code|' + email + '|' + code + '|' + salt, secret_('CODE_SECRET')); }

function safeEqual_(a, b) {
  a = String(a); b = String(b);
  if (a.length !== b.length) return false;   // both are fixed-length hashes
  var diff = 0;
  for (var i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** Pass = base64url(JSON payload) + "." + HMAC-SHA256 signature. */
function makePass_(email, now) {
  var payload = { v: 1, e: email, iat: now, exp: now + CONFIG.PASS_DAYS * 86400000 };
  var body = b64_(Utilities.newBlob(JSON.stringify(payload)).getBytes());
  return body + '.' + hmac_('pass|' + body, secret_('HMAC_SECRET'));
}

/** Returns the payload if the signature is right and it has not expired, else null. */
function readPass_(pass) {
  if (!pass || pass.length > 1000) return null;
  var parts = pass.split('.');
  if (parts.length !== 2) return null;
  if (!safeEqual_(hmac_('pass|' + parts[0], secret_('HMAC_SECRET')), parts[1])) return null;
  try {
    var json = Utilities.newBlob(Utilities.base64DecodeWebSafe(padB64_(parts[0]))).getDataAsString();
    var p = JSON.parse(json);
    if (p.v !== 1 || typeof p.e !== 'string' || Date.now() > p.exp) return null;
    return p;
  } catch (err) {
    return null;
  }
}

function padB64_(s) { while (s.length % 4) s += '='; return s; }

/* ---------------------------------------------------------------
 * GLOBAL RATE COUNTERS (stored in Script Properties)
 * ------------------------------------------------------------- */
function globalCounts_(props, now) {
  var tz = Session.getScriptTimeZone();
  var day = Utilities.formatDate(new Date(now), tz, 'yyyy-MM-dd');
  var hour = Utilities.formatDate(new Date(now), tz, 'yyyy-MM-dd HH');
  var g = JSON.parse(props.getProperty('GLOBAL_COUNTS') || '{}');
  if (g.day !== day) { g.day = day; g.dayCount = 0; }
  if (g.hour !== hour) { g.hour = hour; g.hourCount = 0; }
  return g;
}
