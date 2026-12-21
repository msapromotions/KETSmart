# Free email sign-up page (Google Sheet + Apps Script)

Files in this folder:

| File | What it is |
|---|---|
| `Code.gs` | The Apps Script. Paste it into your Google Sheet's script editor. |
| `index.html` (signup.html) | The landing page. Put it on your own website. |
| `course-guard.html` | A small snippet for each course page. It checks the access pass. |

## How much email can I send?

Apps Script counts **recipients per day** (a rolling 24 hours):

- **Free Google account (@gmail.com): 100 per day**
- **Google Workspace (paid): 1,500 per day**

These are Google's published figures on the [Apps Script quotas page](https://developers.google.com/apps-script/guides/services/quotas). Google can change them, and new or trial accounts sometimes get less. The script asks Google for the real number left each time (`MailApp.getRemainingDailyQuota()`), so you never have to guess. It stops sending when 10 or fewer are left. That leaves you a few for your own use.

Default limits in `Code.gs`. You can change them at the top of the file:

- 1 code works for 10 minutes and only once. 5 wrong guesses and that code is cancelled.
- Each email can get 3 codes in any 10 minutes.
- Everyone together can get 30 codes an hour and 80 a day. That is below the free 100. On Workspace you can raise `MAX_CODES_PER_DAY` to about 1,400.

## Setup, step by step

**A. Create the sheet**

1. Go to sheets.google.com and create a blank spreadsheet. Name it, for example, "Course sign-ups".
2. You don't need to make the "signups" tab. The script creates it.

**B. Paste the script**

3. In the sheet, click **Extensions > Apps Script**. A new tab opens.
4. Delete everything in `Code.gs` there and paste in the whole of our `Code.gs`.
5. At the top, in the `CONFIG` section, change `COURSE_URL`, `COURSE_NAME` and `FROM_NAME`.
6. Click the **Save** icon (the floppy disk).

**C. Run setup once**

7. In the toolbar, choose **setup** in the function drop-down, then click **Run**.
8. Google asks for permission. Click **Review permissions**, pick your account. You may see "Google hasn't verified this app". That is normal for your own script: click **Advanced**, then **Go to (your project name) (unsafe)**, then **Allow**.
9. When it finishes, the log shows "Setup done". Go back to the sheet: there is now a **signups** tab with the 7 column headings.
   Setup also created two random secrets. You can see them under **Project Settings (gear icon) > Script Properties**. Never copy them into a web page or share them.

**D. Send a test email**

10. Choose **sendTestEmail** in the drop-down and click **Run**. Check your inbox. The log also shows how many emails you have left today.

**E. Deploy as a web app**

11. Click **Deploy > New deployment**.
12. Click the gear next to "Select type" and choose **Web app**.
13. Description: "v1". **Execute as: Me**. **Who has access: Anyone**.
14. Click **Deploy**. Allow permissions again if asked.
15. Copy the **Web app URL**. It ends in `/exec`.

**F. Connect the page**

16. Open `signup.html` in a text editor (Notepad, TextEdit in plain-text mode, or VS Code).
17. Near the bottom, replace `PASTE_YOUR_WEB_APP_URL_HERE` with your URL. Change `PRIVACY_URL` to your privacy notice page.
18. Upload `signup.html` to your website.
19. On each course page, paste the contents of `course-guard.html` near the top of the `<body>`. Put in the same web app URL and the address of your sign-up page.

**G. Test it**

20. Open your sign-up page in a private/incognito window. Fill in your name, an email you can read, tick the privacy box, and click **Email me a code**.
21. Wait at least 3 seconds on the page before clicking. Faster than that is treated as a bot: the page says "sent" but nothing is sent.
22. Type the code. You should land on your course page, and a row should appear in the **signups** tab.
23. Try it again with the same email. The same row should update, and "number of verifications" goes to 2.
24. Try a wrong code. The page should say how many tries are left.

**H. After you change the script (redeploy)**

Saving the script does **not** change the live web app. Each time you edit `Code.gs`:

25. Click **Save**.
26. Click **Deploy > Manage deployments**.
27. Click the **pencil** (Edit) on your deployment.
28. In **Version**, choose **New version**. Click **Deploy**.

The URL stays the same, so you don't need to change your pages. Don't use "New deployment" for updates: that makes a **new** URL.

## Useful extras

- **Throw everyone out:** run `revokeAllPasses` in the editor. Every pass stops working, and everyone has to verify again.
- **Remove one person:** delete their row in the sheet. Their pass stops working the next time a course page checks it, within an hour.
- **Check a pass from another place:** `GET <your /exec URL>?action=check_pass&pass=...` gives back `{"ok":true,"valid":true,"email":...,"expires":...}`. POST also works, with the JSON `{"action":"check_pass","pass":"..."}`.

## What is protected, and how

- **One row per email:** the email is changed to lower case. The script finds the existing row and updates it. A lock stops two requests from writing at the same time.
- **Email format:** the script accepts only one plain address. It refuses commas, semicolons, spaces, angle brackets, quotes and line breaks, so nobody can add extra recipients. Your name is never put in the email, so nobody can use the form to send their own text to someone else.
- **Codes:** the script makes the code from Google's random IDs, not `Math.random`. Only a salted HMAC hash of the code is stored, for 10 minutes. The code is deleted as soon as it is used, and after 5 wrong guesses.
- **Formulas:** a name like `=HYPERLINK(...)` or `+1`, or anything starting with `-` or `@`, is saved with a leading apostrophe, so the sheet shows it as plain text and never runs it.
- **Bots:** a hidden "website" field (the honeypot) and a 3-second minimum. Bots that fall for them get a fake "sent" reply, so they learn nothing.
- **Access pass:** this is a signed token (HMAC-SHA256) holding the email and an expiry date (30 days). Without the secret in Script Properties, nobody can forge one or change it.

## Honest list of weaknesses

1. **The course content is not really protected.** `course-guard.html` only hides the page in the browser. Anyone who views the page source, turns off JavaScript or knows a video's direct link can see the content. To truly protect it, the content itself must come from a server that checks the pass before sending anything. Options: a members-only platform (Teachable, Thinkific, Podia), a hosted site with real logins (WordPress with a membership plugin, Firebase Auth with security rules), Google Classroom or Drive sharing per student, or unlisted/private video with domain restriction (Vimeo).
2. **Passes can be shared.** Anyone who copies a pass, or the course link with `#pass=...`, can use it until it expires or you delete that row. Shorter `PASS_DAYS` reduces this. Nothing here can tell two devices apart.
3. **No per-visitor (IP) limits.** Apps Script doesn't tell the script who is calling, so the overall hourly and daily caps are the only defence against a bot that uses many emails. A determined bot can use up those caps, and then real students get "busy, try later" for the rest of the hour or day. Your Gmail quota is still safe.
4. **Anyone can make you email anyone.** A stranger can type someone else's address and send them up to 3 codes in 10 minutes. The email is short and harmless. Still, enough complaints could hurt how Gmail treats your account.
5. **The honeypot and timer stop only simple bots.** A bot written for your page can get past both. A real CAPTCHA (for example Cloudflare Turnstile, free) would need its secret check done in the script, which is possible as a later addition.
6. **Codes live in Apps Script's cache.** Google may clear it early. If that happens, the person's code just stops working and they ask for a new one. Nothing unsafe happens, but it can annoy people. The per-email "3 codes" counter is also in the cache, so it could reset early.
7. **Email delivery.** Codes are sent from your Gmail address. They can land in spam, and your address shows as the sender. You can't use a custom "from" domain on a free account.
8. **Quotas and speed.** 100 emails a day on a free account is small for a launch. Apps Script also limits running time and how many people it can serve at once (about 30 at the same moment). Each request takes 1 to 3 seconds.
9. **The sheet is your database.** Anyone you share the sheet with sees every email. It slows down after many thousands of rows. Keep sharing tight, and remember that under privacy law (GDPR / UK GDPR), people can ask you to show or delete their data. You do that by hand in the sheet.
10. **Script owner = single point of failure.** If your Google account is compromised, so is everything here. Turn on 2-step verification.
11. **The script records consent, but the wording is yours.** It saves "yes/no" and the date, but not which version of your privacy notice they agreed to. If you change the notice, add a version column, or keep dated copies of the notice.
