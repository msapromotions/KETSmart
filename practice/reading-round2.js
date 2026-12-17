// KET Smart – Reading practice, bank 2 (original material, A2 Key 2020 format).
// Bank 2 is used in round 2 (and rounds 4, 6 …), so a learner who finishes every part gets new questions.
// Same format as practice/reading.js. Keys: 'reading-1-6' is set 1 of bank 2 for Reading Part 1, … 'reading-1-10' is set 5.
//   a: for multiple choice, the number of the right option, counting from 0 (A = 0, B = 1, C = 2)
//   a: for typed answers (Part 5), a list of accepted words
// In a text, [1] … [6] mark the gaps. A blank line starts a new paragraph.
window.KET_PRACTICE = window.KET_PRACTICE || {};
Object.assign(window.KET_PRACTICE, {

// ───────────── Reading Part 1: short notices and messages ─────────────

'reading-1-6': {
  inst: "For each question, read the text and choose the correct answer: A, B or C.",
  items: [
    {text: {h: "Notice at a sports centre", b: "Tennis courts must be booked online. You cannot book at reception."}, opts: ["You can only book a tennis court on the internet.", "Reception will give you a tennis court.", "You do not need to book a tennis court."], a: 0,
     why: "\"Must be booked online\" = on the internet. \"You cannot book at reception\" rules out B."},
    {text: {h: "Text message", b: "Lily – I've left my keys at home again! Are you back before 5? If not, I'll wait at Grandma's. Mum"}, opts: ["Mum wants Lily to bring her keys to Grandma's.", "Mum can't get into the house without Lily.", "Mum is going to visit Grandma after 5."], a: 1,
     why: "Mum left her keys at home, so she needs Lily to open the door. She only goes to Grandma's if Lily is late (not C)."},
    {text: {h: "Sign in a café", b: "Free glass of water with every meal. Please ask at the counter."}, opts: ["You must buy a drink with your meal.", "You can get water at no cost if you eat here.", "Water is only for people at the counter."], a: 1,
     why: "\"Free\" = at no cost, and it comes \"with every meal\". You ASK at the counter, but you can drink it anywhere (not C)."},
    {text: {h: "Email", b: "Hi Jake, the school trip on Friday is now leaving at 8.00, not 8.30. Please tell the others in your group. Ms Wood"}, opts: ["Jake must tell his group about a new time.", "The school trip is now on a different day.", "Jake's group will leave later than the others."], a: 0,
     why: "\"Please tell the others in your group\" – the time has changed. The day is still Friday (not B), and it is EARLIER, not later (not C)."},
    {text: {h: "Notice in a park", b: "Dogs welcome. Keep them on a lead near the children's playground."}, opts: ["Dogs cannot go into the park.", "Dogs must not play with children.", "Near the playground, dogs cannot run freely."], a: 2,
     why: "\"Keep them on a lead\" = they cannot run where they want. Dogs are \"welcome\" in the park (not A)."},
    {text: {h: "Note on a bedroom door", b: "Studying for my exam – please knock before you come in! Thanks, Sam"}, opts: ["Sam does not want anyone to come in.", "Sam wants people to knock first.", "Sam has finished his exam."], a: 1,
     why: "\"Please knock before you come in\" – people CAN come in, but they must knock first (not A)."},
  ]},

'reading-1-7': {
  inst: "For each question, read the text and choose the correct answer: A, B or C.",
  items: [
    {text: {h: "Notice at a cinema", b: "Children under 12 must watch this film with an adult."}, opts: ["Adults cannot see this film.", "An 11-year-old cannot see the film alone.", "Children under 12 pay less for this film."], a: 1,
     why: "An 11-year-old is under 12, so they need an adult with them. Nothing is said about prices (not C)."},
    {text: {h: "Text message", b: "Ravi – practice is cancelled today because the pitch is too wet. Same time next week. Coach"}, opts: ["There is no practice today because of the weather.", "Practice will be on a different pitch today.", "Practice will start later today."], a: 0,
     why: "\"Cancelled … because the pitch is too wet\" – the rain is the reason. There is no practice at all today (not B or C)."},
    {text: {h: "Label on a jacket", b: "Wash by hand only. Do not put in the dryer."}, opts: ["You should not wash this jacket.", "You must dry this jacket in a machine.", "You must not wash this jacket in a machine."], a: 2,
     why: "\"Wash by hand only\" = not in a washing machine. You CAN wash it (not A), and you must not use the dryer (not B)."},
    {text: {h: "Email", b: "Dear Mr Patel, your new glasses are ready. You can collect them from Monday. We are open until 6 pm. Vision Opticians"}, opts: ["Mr Patel needs to make an appointment.", "Mr Patel can get his glasses from Monday.", "The shop is closed on Monday."], a: 1,
     why: "\"You can collect them from Monday\" – collect = go and get."},
    {text: {h: "Notice on a train", b: "Quiet coach. Please do not use mobile phones or play music."}, opts: ["You can talk on the phone in this coach.", "Trains do not allow music.", "In this part of the train, people should be quiet."], a: 2,
     why: "A \"quiet coach\" is one part of the train where you don't make noise. The rule is only for this coach, not all trains (not B)."},
    {text: {h: "Message on a noticeboard", b: "FOUND: a small black umbrella in Room 4. Ask Mrs Hill in the school office."}, opts: ["Mrs Hill has lost her umbrella.", "Someone can get their umbrella from the office.", "You can buy an umbrella in the office."], a: 1,
     why: "Someone FOUND an umbrella – the owner can ask Mrs Hill for it. Mrs Hill didn't lose it (not A)."},
  ]},

'reading-1-8': {
  inst: "For each question, read the text and choose the correct answer: A, B or C.",
  items: [
    {text: {h: "Notice at a pool", b: "The pool is closed for cleaning on Monday morning. It will open again at 2 pm."}, opts: ["You cannot swim on Monday.", "You can swim on Monday afternoon.", "The pool needs cleaning every Monday."], a: 1,
     why: "It is closed in the morning but \"will open again at 2 pm\" – in the afternoon. It's only closed for part of the day (not A)."},
    {text: {h: "Text message", b: "Hi Dan! Can you buy some milk on your way home? I forgot to get it this morning. Thanks, Ella"}, opts: ["Ella has already bought some milk.", "Ella wants Dan to get some milk.", "Dan forgot to buy the milk."], a: 1,
     why: "\"Can you buy some milk?\" Ella forgot it, not Dan (not C)."},
    {text: {h: "Sign in a shop", b: "Back to school sale! 20% off all bags and pencil cases this week."}, opts: ["Bags and pencil cases are cheaper this week.", "School starts this week.", "The shop only sells bags and pencil cases."], a: 0,
     why: "\"20% off\" = 20% cheaper. The sale is for school, but it doesn't say school starts this week (not B)."},
    {text: {h: "Email", b: "Hi Mona, thanks for the invitation! I'd love to come to your party, but can I bring my brother? He's staying with us this week. Kate"}, opts: ["Kate can't come to the party.", "Kate's brother is having a party.", "Kate is asking if someone else can come."], a: 2,
     why: "\"Can I bring my brother?\" – she asks if he can come too. She says \"I'd love to come\" (not A)."},
    {text: {h: "Notice in a library", b: "You may borrow up to five books for three weeks."}, opts: ["You can take home five books or fewer.", "You must bring the books back after five weeks.", "You must borrow five books."], a: 0,
     why: "\"Up to five\" = five or fewer. The time is three weeks, not five (not B)."},
    {text: {h: "Note on a desk", b: "Mr Brown – a man from the bank phoned. Please call him back before 4. His number is on your phone. Sue"}, opts: ["Mr Brown must go to the bank before 4.", "Sue will phone the man later.", "Mr Brown should phone the man this afternoon."], a: 2,
     why: "\"Please call him back before 4\" – Mr Brown should phone. Sue isn't going to call (not B)."},
  ]},

'reading-1-9': {
  inst: "For each question, read the text and choose the correct answer: A, B or C.",
  items: [
    {text: {h: "Notice in a school", b: "Students may not use the lift unless they have a broken leg or a teacher's note."}, opts: ["All students can use the lift.", "Some students can use the lift.", "Teachers cannot use the lift."], a: 1,
     why: "Only students with a broken leg or a note can use it – that's SOME students. Nothing says teachers can't (not C)."},
    {text: {h: "Text message", b: "Omar – the restaurant is full tonight. I've booked a table for tomorrow at 8 instead. OK? Leila"}, opts: ["Leila has changed the day they eat out.", "Leila wants to eat at a different restaurant.", "Leila has cancelled the dinner."], a: 0,
     why: "\"A table for tomorrow … instead\" – a new day, same restaurant (not B)."},
    {text: {h: "Sign at a car park", b: "Parking free for the first hour. After that, £2 an hour."}, opts: ["You never have to pay to park here.", "You must pay for every hour you park here.", "If you park for less than an hour, you pay nothing."], a: 2,
     why: "\"Free for the first hour\" – less than an hour costs nothing. After that you pay (not A)."},
    {text: {h: "Email", b: "Hi everyone, art club is in Room 12 this week because Room 8 is being painted. Bring old clothes! Miss Ray"}, opts: ["Art club students will paint Room 8.", "Art club is meeting in a different room.", "Art club is cancelled this week."], a: 1,
     why: "Art club is in Room 12 \"this week\" – a different room. Workers are painting Room 8, not the students (not A)."},
    {text: {h: "Notice at a museum shop", b: "Please leave large bags at the front desk before you enter the shop."}, opts: ["You cannot bring a big bag into the shop.", "The shop sells large bags.", "You must pay at the front desk."], a: 0,
     why: "\"Leave large bags at the front desk\" = don't take them into the shop."},
    {text: {h: "Message on a phone", b: "Your parcel will arrive tomorrow between 10 am and 1 pm. Someone must be at home to sign for it."}, opts: ["The parcel will arrive in the evening.", "Someone has to be there when the parcel comes.", "You can collect the parcel tomorrow."], a: 1,
     why: "It arrives between 10 am and 1 pm, and someone \"must be at home to sign\". You don't collect it (not C)."},
  ]},

'reading-1-10': {
  inst: "For each question, read the text and choose the correct answer: A, B or C.",
  items: [
    {text: {h: "Notice at a zoo", b: "Please do not feed the animals. They have a special diet."}, opts: ["You must not give food to the animals.", "You can buy special food for the animals.", "The animals are fed at special times."], a: 0,
     why: "\"Do not feed the animals\" = do not give them food."},
    {text: {h: "Text message", b: "Hi Zara – I can't find my maths book. Did I leave it at your house yesterday? I need it for tomorrow! Tom"}, opts: ["Tom wants to borrow Zara's maths book.", "Tom thinks his book may be at Zara's house.", "Tom left his maths book at school."], a: 1,
     why: "\"Did I leave it at your house?\" – he thinks it may be there. He wants HIS book, not hers (not A)."},
    {text: {h: "Sign at a beach", b: "Swimming only between the red and yellow flags. Lifeguard on duty 9 am – 6 pm."}, opts: ["You can swim anywhere on this beach.", "There is someone to help swimmers during the day.", "The beach closes at 6 pm."], a: 1,
     why: "A lifeguard helps swimmers, and is there from 9 to 6 – during the day. Swimming is only between the flags (not A)."},
    {text: {h: "Email", b: "Dear parents, the school photographer is coming on Thursday. Students should wear their school uniform that day. Mr Grant"}, opts: ["Students can wear their own clothes on Thursday.", "Parents must come to school on Thursday.", "Students need to wear school clothes on Thursday."], a: 2,
     why: "\"Should wear their school uniform\" = school clothes. Parents don't need to come (not B)."},
    {text: {h: "Notice in a hotel room", b: "Breakfast is served in the restaurant from 7 to 10. Room service is extra."}, opts: ["You pay more if you eat breakfast in your room.", "Breakfast is not included in the price.", "The restaurant is only open at breakfast time."], a: 0,
     why: "\"Room service is extra\" = it costs more to eat in your room."},
    {text: {h: "Note on a fridge", b: "Kids – pizza for dinner is in the oven. Just turn it on for 15 minutes. Back at 9! Dad"}, opts: ["Dad has already cooked the pizza.", "The children need to heat the pizza.", "Dad will make dinner at 9."], a: 1,
     why: "\"Turn it on for 15 minutes\" – the children have to heat it. Dad comes back at 9, after dinner (not C)."},
  ]},

// ───────────── Reading Part 2: three short texts, match the people ─────────────

'reading-2-6': {
  inst: "For each question, choose the correct answer: A, B or C. Read the three texts first. You can use each letter more than once.",
  texts: [
    {h: "A  Jonas", b: "I've played the guitar since I was nine. My uncle taught me my first songs on his guitar, and then I saved my birthday money to buy my own. Now I have lessons every Saturday morning. I practise for an hour every evening, but my sister says I'm too loud! Next month my band is playing at a café in town – our first real concert."},
    {h: "B  Amira", b: "I started playing the violin at school two years ago. The school lends us the instruments, so I didn't have to buy one. I'm in the school orchestra and we practise on Wednesdays after lessons. I find it quite difficult, but I love the music. My grandmother always comes to watch our concerts."},
    {h: "C  Felix", b: "I play the drums. My parents weren't very happy at first because of the noise, so now I practise in my friend's garage. I learned from videos on the internet – I've never had a teacher. I'd like to make my own music one day, and maybe record a song with my friends."},
  ],
  items: [
    {q: "Who learned without a teacher?", opts: ["Jonas", "Amira", "Felix"], a: 2,
     why: "Felix: \"I learned from videos on the internet – I've never had a teacher.\""},
    {q: "Who did not have to pay for their instrument?", opts: ["Jonas", "Amira", "Felix"], a: 1,
     why: "Amira: \"The school lends us the instruments, so I didn't have to buy one.\" Jonas bought his guitar with his birthday money."},
    {q: "Who practises away from home?", opts: ["Jonas", "Amira", "Felix"], a: 2,
     why: "Felix: \"now I practise in my friend's garage\"."},
    {q: "Who says their playing annoys someone in the family?", opts: ["Jonas", "Amira", "Felix"], a: 0,
     why: "Jonas: \"my sister says I'm too loud!\""},
    {q: "Who has a family member who watches them play?", opts: ["Jonas", "Amira", "Felix"], a: 1,
     why: "Amira: \"My grandmother always comes to watch our concerts.\""},
    {q: "Who is going to perform for the first time soon?", opts: ["Jonas", "Amira", "Felix"], a: 0,
     why: "Jonas: \"Next month my band is playing at a café … our first real concert.\""},
    {q: "Who thinks their instrument is hard to play?", opts: ["Jonas", "Amira", "Felix"], a: 1,
     why: "Amira: \"I find it quite difficult.\""},
  ]},

'reading-2-7': {
  inst: "For each question, choose the correct answer: A, B or C. Read the three texts first. You can use each letter more than once.",
  texts: [
    {h: "A  Rosa's holiday", b: "Every summer my family goes to the same campsite by a lake. We sleep in a big tent and cook our food on a fire. There's no internet, which I hated at first, but now I enjoy it. I swim every day, and I go fishing with my dad. My cousins come too, so I'm never bored."},
    {h: "B  Kai's holiday", b: "This year we went to the city for a week and stayed in a hotel near the river. We visited three museums – my dad loves them, but I got a bit tired of them. The best thing was the food. We tried a different restaurant every night. On the last day it rained, so we went to the cinema."},
    {h: "C  Nadia's holiday", b: "We went to the mountains in winter. It was my first time on skis, so I had lessons with a group of beginners. I fell over a lot, but by the end of the week I could ski down the easy slopes. We stayed in a small wooden house. In the evenings we played cards and drank hot chocolate."},
  ],
  items: [
    {q: "Who tried a sport for the first time?", opts: ["Rosa", "Kai", "Nadia"], a: 2,
     why: "Nadia: \"It was my first time on skis.\""},
    {q: "Who changed their opinion about something?", opts: ["Rosa", "Kai", "Nadia"], a: 0,
     why: "Rosa: no internet, \"which I hated at first, but now I enjoy it\"."},
    {q: "Who had bad weather on one day?", opts: ["Rosa", "Kai", "Nadia"], a: 1,
     why: "Kai: \"On the last day it rained.\""},
    {q: "Who goes to the same place every year?", opts: ["Rosa", "Kai", "Nadia"], a: 0,
     why: "Rosa: \"Every summer my family goes to the same campsite.\""},
    {q: "Who did not enjoy one of the activities very much?", opts: ["Rosa", "Kai", "Nadia"], a: 1,
     why: "Kai: museums – \"I got a bit tired of them\"."},
    {q: "Who spent time with other members of the family?", opts: ["Rosa", "Kai", "Nadia"], a: 0,
     why: "Rosa: \"My cousins come too.\""},
    {q: "Who liked the meals best?", opts: ["Rosa", "Kai", "Nadia"], a: 1,
     why: "Kai: \"The best thing was the food.\""},
  ]},

'reading-2-8': {
  inst: "For each question, choose the correct answer: A, B or C. Read the three texts first. You can use each letter more than once.",
  texts: [
    {h: "A  Ben's Saturday job", b: "I work in a bakery on Saturday mornings. I start at six, so I have to get up really early – that's the worst part. I put the bread and cakes in the window and serve customers. The owner, Mrs Kay, is very kind, and she lets me take home any cakes that we don't sell. I'm saving my money for a new phone."},
    {h: "B  Lucy's Saturday job", b: "I help at a riding school near my village. I clean the horses and give them food and water. I don't get any money, but I get a free riding lesson every week, which is great because lessons are expensive. It's hard work and I'm always dirty at the end of the day, but I love being with the animals."},
    {h: "C  Sam's Saturday job", b: "I wash cars at my uncle's garage. I work from ten until four, and he pays me twenty pounds. In summer it's fun, but in winter the water is freezing! Sometimes customers give me a little extra money if the car looks really clean. I want to use my money to go on holiday with my friends."},
  ],
  items: [
    {q: "Who doesn't get paid?", opts: ["Ben", "Lucy", "Sam"], a: 1,
     why: "Lucy: \"I don't get any money, but I get a free riding lesson.\""},
    {q: "Who works for a relative?", opts: ["Ben", "Lucy", "Sam"], a: 2,
     why: "Sam: \"at my uncle's garage\"."},
    {q: "Who doesn't like starting work so early?", opts: ["Ben", "Lucy", "Sam"], a: 0,
     why: "Ben: \"I have to get up really early – that's the worst part.\""},
    {q: "Who sometimes gets extra money?", opts: ["Ben", "Lucy", "Sam"], a: 2,
     why: "Sam: \"Sometimes customers give me a little extra money.\""},
    {q: "Who gets free food?", opts: ["Ben", "Lucy", "Sam"], a: 0,
     why: "Ben: Mrs Kay \"lets me take home any cakes that we don't sell\"."},
    {q: "Who says the job is less pleasant at one time of the year?", opts: ["Ben", "Lucy", "Sam"], a: 2,
     why: "Sam: \"In summer it's fun, but in winter the water is freezing!\""},
    {q: "Who is saving to buy something?", opts: ["Ben", "Lucy", "Sam"], a: 0,
     why: "Ben: \"I'm saving my money for a new phone.\" Sam wants to go on a holiday, not buy a thing."},
  ]},

'reading-2-9': {
  inst: "For each question, choose the correct answer: A, B or C. Read the three texts first. You can use each letter more than once.",
  texts: [
    {h: "A  The Green Bowl", b: "This small café sells only vegetarian food. The salads are fresh and the soups are home-made. It's popular with students because the prices are low. There are only six tables, so you often have to wait. It's open from breakfast time until 5 pm, but it's closed on Sundays."},
    {h: "B  Bella Pizza", b: "Bella Pizza is a big, noisy restaurant – great for groups and birthday parties. You can watch the chefs make your pizza in a huge oven. Children can draw on the paper tablecloths. It's open every evening until midnight. On Tuesdays, all pizzas are half price."},
    {h: "C  The Harbour Kitchen", b: "This restaurant is next to the sea, and from the tables outside you can watch the boats. The fish is caught the same morning. It's quite expensive, so it's a good place for a special meal. You need to book a table, especially at the weekend."},
  ],
  items: [
    {q: "Which place has a good view?", opts: ["The Green Bowl", "Bella Pizza", "The Harbour Kitchen"], a: 2,
     why: "The Harbour Kitchen: \"from the tables outside you can watch the boats\"."},
    {q: "Which place doesn't serve meat or fish?", opts: ["The Green Bowl", "Bella Pizza", "The Harbour Kitchen"], a: 0,
     why: "The Green Bowl \"sells only vegetarian food\"."},
    {q: "Which place has something for children to do?", opts: ["The Green Bowl", "Bella Pizza", "The Harbour Kitchen"], a: 1,
     why: "Bella Pizza: \"Children can draw on the paper tablecloths.\""},
    {q: "Which place is cheaper on one day of the week?", opts: ["The Green Bowl", "Bella Pizza", "The Harbour Kitchen"], a: 1,
     why: "Bella Pizza: \"On Tuesdays, all pizzas are half price.\""},
    {q: "Where should you reserve a table before you go?", opts: ["The Green Bowl", "Bella Pizza", "The Harbour Kitchen"], a: 2,
     why: "The Harbour Kitchen: \"You need to book a table.\""},
    {q: "Which place is not open in the evening?", opts: ["The Green Bowl", "Bella Pizza", "The Harbour Kitchen"], a: 0,
     why: "The Green Bowl is open \"until 5 pm\"."},
    {q: "Which place is good for a big group of people?", opts: ["The Green Bowl", "Bella Pizza", "The Harbour Kitchen"], a: 1,
     why: "Bella Pizza is \"great for groups and birthday parties\". The Green Bowl has only six tables."},
  ]},

'reading-2-10': {
  inst: "For each question, choose the correct answer: A, B or C. Read the three texts first. You can use each letter more than once.",
  texts: [
    {h: "A  Hugo's pet", b: "I've got a rabbit called Snow. She's white with grey ears. She lives in a big cage in the garden, but in winter we bring her into the kitchen because it's too cold outside. She eats carrots and fresh grass. I clean her cage every Saturday – it's not my favourite job!"},
    {h: "B  Priya's pet", b: "My parrot, Kiwi, is twenty years old – older than me! He belonged to my grandfather. Kiwi can say about thirty words, and he copies the sound of our doorbell, so we never know if someone is really at the door. He's very clever, but he sometimes bites people he doesn't know."},
    {h: "C  Leo's pet", b: "I got my dog, Biscuit, from an animal centre last year. Nobody wanted him because he was old, but he's perfect for our family. I take him for a walk before school and after dinner. He's very friendly and loves meeting other dogs in the park. He sleeps on my bed, but my mum doesn't know!"},
  ],
  items: [
    {q: "Whose pet came from another family member?", opts: ["Hugo", "Priya", "Leo"], a: 1,
     why: "Priya: Kiwi \"belonged to my grandfather\"."},
    {q: "Whose pet lives in a different place in cold weather?", opts: ["Hugo", "Priya", "Leo"], a: 0,
     why: "Hugo: \"in winter we bring her into the kitchen\"."},
    {q: "Whose pet is not always kind to visitors?", opts: ["Hugo", "Priya", "Leo"], a: 1,
     why: "Priya: Kiwi \"sometimes bites people he doesn't know\"."},
    {q: "Who has a secret?", opts: ["Hugo", "Priya", "Leo"], a: 2,
     why: "Leo: Biscuit sleeps on his bed, \"but my mum doesn't know!\""},
    {q: "Who doesn't enjoy one thing they do for their pet?", opts: ["Hugo", "Priya", "Leo"], a: 0,
     why: "Hugo: cleaning the cage – \"it's not my favourite job!\""},
    {q: "Whose pet makes them think there is a visitor?", opts: ["Hugo", "Priya", "Leo"], a: 1,
     why: "Priya: Kiwi copies the doorbell, \"so we never know if someone is really at the door\"."},
    {q: "Whose pet did other people not want?", opts: ["Hugo", "Priya", "Leo"], a: 2,
     why: "Leo: \"Nobody wanted him because he was old.\""},
  ]},

// ───────────── Reading Part 3: one longer text ─────────────

'reading-3-6': {
  inst: "For each question, choose the correct answer: A, B or C.",
  texts: [
    {h: "The girl who grows vegetables", b: "Fourteen-year-old Ana Costa has turned the roof of her block of flats into a garden.\n\n\"Two years ago, the roof was just grey and empty,\" says Ana. \"I asked the neighbours if I could grow some tomatoes there. Some people thought it was a strange idea, but the man who looks after the building said yes.\"\n\nAna started with ten pots. Now there are more than sixty, with beans, lettuces, strawberries and herbs. \"The hardest thing is water. In summer I have to carry it up in big bottles, because there's no tap on the roof. My arms get really tired!\"\n\nNow other people in the building help her. \"An old lady on the second floor knows everything about plants. She teaches me a lot. And the children from the first floor love picking the strawberries.\"\n\nAna gives most of the vegetables to her neighbours. \"Last month we had a dinner on the roof, and everyone brought something they cooked with our vegetables. It was the best evening ever.\""},
  ],
  items: [
    {q: "What happened when Ana first had the idea?", opts: ["Everyone in the building liked it.", "She got permission to use the roof.", "The neighbours gave her some tomato plants."], a: 1,
     why: "\"The man who looks after the building said yes.\" Some people thought it was strange (not A)."},
    {q: "What is difficult for Ana?", opts: ["getting water to the plants", "finding enough pots", "growing strawberries"], a: 0,
     why: "\"The hardest thing is water … there's no tap on the roof.\""},
    {q: "How does the old lady help?", opts: ["She carries water.", "She gives Ana advice.", "She picks the fruit."], a: 1,
     why: "She \"knows everything about plants. She teaches me a lot.\" The CHILDREN pick strawberries (not C)."},
    {q: "What does Ana do with most of the vegetables?", opts: ["She sells them.", "She cooks them for her family.", "She gives them away."], a: 2,
     why: "\"Ana gives most of the vegetables to her neighbours.\""},
    {q: "Why was last month special?", opts: ["The neighbours ate together on the roof.", "Ana won a prize for her garden.", "Ana cooked a meal for the neighbours."], a: 0,
     why: "\"We had a dinner on the roof, and everyone brought something.\" Everyone cooked, not only Ana (not C)."},
  ]},

'reading-3-7': {
  inst: "For each question, choose the correct answer: A, B or C.",
  texts: [
    {h: "My year in Japan", b: "Last year, sixteen-year-old Tom Parker lived with a family in Japan for a year and went to a Japanese school.\n\n\"Before I went, I studied Japanese for six months with an online teacher,\" says Tom. \"But when I arrived, I could only understand about half of what people said. They spoke so fast!\"\n\nThe Takeda family had two children: a boy of fifteen and a girl of ten. \"My host brother, Ren, took me everywhere. He introduced me to his friends and showed me how to use the trains. Without him, I think I'd still be lost in Tokyo!\"\n\nSchool was very different from home. \"Students clean the classrooms themselves at the end of the day – there are no cleaners. I thought that was strange at first, but now I think it's a good idea.\"\n\nThe thing Tom misses most is the food. \"My host mother cooked amazing meals every day. I've tried to make some of them at home, but they never taste the same.\""},
  ],
  items: [
    {q: "How did Tom prepare for his year in Japan?", opts: ["He visited Japan for six months.", "He had Japanese lessons on the internet.", "He studied at a Japanese school in England."], a: 1,
     why: "\"I studied Japanese for six months with an online teacher\" – online = on the internet."},
    {q: "What was the problem when Tom arrived?", opts: ["People talked too quickly for him.", "Nobody spoke to him.", "He forgot all his Japanese."], a: 0,
     why: "\"They spoke so fast!\""},
    {q: "How did Ren help Tom?", opts: ["He taught Tom Japanese.", "He helped Tom find his way around.", "He cleaned Tom's classroom."], a: 1,
     why: "Ren \"showed me how to use the trains. Without him … I'd still be lost.\""},
    {q: "What does Tom think about cleaning at school now?", opts: ["It is a strange idea.", "Students should not have to do it.", "It is a good thing."], a: 2,
     why: "\"I thought that was strange at first, but now I think it's a good idea.\""},
    {q: "What does Tom say about the food?", opts: ["He can cook it as well as his host mother.", "He didn't like some of the meals.", "He can't make it taste like it did in Japan."], a: 2,
     why: "\"They never taste the same.\""},
  ]},

'reading-3-8': {
  inst: "For each question, choose the correct answer: A, B or C.",
  texts: [
    {h: "The bus driver who sings", b: "Every morning, the passengers on the number 42 bus in Bristol get a surprise: their driver, Joe Kelly, sings to them.\n\n\"I started three years ago,\" Joe says. \"It was a rainy Monday, and everyone on the bus looked so sad. So I sang a song about the sun. People laughed, and one woman clapped. After that, I sang every day.\"\n\nJoe doesn't sing while he's driving. \"I only sing when the bus stops at the traffic lights or at a bus stop. Safety first!\"\n\nSome passengers now take the 42 bus only to hear Joe. \"One man told me he leaves home twenty minutes earlier so he can get my bus,\" Joe laughs.\n\nLast month, a passenger filmed Joe and put the video online. Over a million people have watched it. \"A music company phoned and asked me to record a song,\" says Joe. \"But I said no. I love my job, and I'm not going to stop driving my bus.\""},
  ],
  items: [
    {q: "Why did Joe first sing on the bus?", opts: ["He wanted to cheer up the passengers.", "A passenger asked him to sing.", "It was his birthday."], a: 0,
     why: "\"Everyone on the bus looked so sad. So I sang a song about the sun.\" – to make them happier."},
    {q: "When does Joe sing?", opts: ["all the time", "only when the bus is not moving", "only on Mondays"], a: 1,
     why: "\"I only sing when the bus stops at the traffic lights or at a bus stop.\""},
    {q: "What does one man do?", opts: ["He sings with Joe.", "He changes his plans so he can be on Joe's bus.", "He drives the bus when Joe is ill."], a: 1,
     why: "\"He leaves home twenty minutes earlier so he can get my bus.\""},
    {q: "How did Joe become famous?", opts: ["He sang on the radio.", "Someone put a film of him on the internet.", "He made a song with a music company."], a: 1,
     why: "\"A passenger filmed Joe and put the video online.\""},
    {q: "What did Joe decide?", opts: ["to keep his job as a driver", "to record a song", "to stop singing on the bus"], a: 0,
     why: "\"I said no … I'm not going to stop driving my bus.\""},
  ]},

'reading-3-9': {
  inst: "For each question, choose the correct answer: A, B or C.",
  texts: [
    {h: "Running across the desert", b: "Last spring, Maya Singh, a teacher from Leeds, ran 250 kilometres across the Sahara Desert in six days.\n\n\"I've always enjoyed running, but I only started doing long races five years ago,\" Maya says. \"A friend asked me to run a marathon with her. I finished it, and I wanted something harder!\"\n\nShe trained for a whole year. \"I ran before work every morning and for four hours every Sunday. In the summer, I trained in the middle of the day, when it was hottest.\"\n\nThe race was very difficult. \"Runners carry everything on their backs: food, clothes and a sleeping bag. Only water is given to you. On the third day, I hurt my foot and nearly stopped. But the other runners were so kind – they shared their food and told me I could do it.\"\n\nMaya raised £8,000 for a children's hospital. \"My students were very proud of me. Now some of them want to start running too!\""},
  ],
  items: [
    {q: "How did Maya start doing long races?", opts: ["Her friend invited her to do one.", "She joined a running club at work.", "She ran a race in the desert."], a: 0,
     why: "\"A friend asked me to run a marathon with her.\""},
    {q: "Why did Maya sometimes train in the middle of the day?", opts: ["She had no time in the morning.", "She wanted to practise in hot weather.", "Her friend could only run then."], a: 1,
     why: "\"I trained in the middle of the day, when it was hottest\" – the desert is hot."},
    {q: "What did the race organisers give the runners?", opts: ["food", "water", "sleeping bags"], a: 1,
     why: "\"Only water is given to you.\" Runners carry food and sleeping bags themselves."},
    {q: "What happened on the third day?", opts: ["Maya stopped running.", "Maya lost her food.", "Other runners helped Maya."], a: 2,
     why: "\"They shared their food and told me I could do it.\" She NEARLY stopped, but didn't (not A)."},
    {q: "How did Maya's students react?", opts: ["They gave money to a hospital.", "They felt proud of their teacher.", "They ran with her."], a: 1,
     why: "\"My students were very proud of me.\""},
  ]},

'reading-3-10': {
  inst: "For each question, choose the correct answer: A, B or C.",
  texts: [
    {h: "A museum in my bedroom", b: "Twelve-year-old Oscar Lind has more than 400 old keys, and he keeps them all in his bedroom.\n\n\"It started when I was seven,\" Oscar says. \"I found an old key in my grandparents' garden. Nobody knew which door it was for. I thought it was really mysterious, so I kept it.\"\n\nNow people send him keys from all over the world. \"After a newspaper wrote about me, I got letters from Canada, Brazil and even Australia. My oldest key is about 200 years old. It came from a castle in Scotland.\"\n\nOscar puts his keys on wooden boards on his bedroom walls. \"Each key has a small card next to it. The card says where it's from and how old it is. My friends call my room 'the museum'.\"\n\nHis parents are happy about his hobby – most of the time. \"My mum says there's no space left on the walls. So next year I want to show some of the keys at the town library.\""},
  ],
  items: [
    {q: "Why did Oscar keep the first key?", opts: ["It opened his grandparents' door.", "He thought it was interesting because it was a mystery.", "His grandparents gave it to him."], a: 1,
     why: "\"Nobody knew which door it was for. I thought it was really mysterious.\""},
    {q: "What happened after the newspaper story?", opts: ["Oscar travelled to other countries.", "People in other countries sent him keys.", "Oscar visited a castle in Scotland."], a: 1,
     why: "\"I got letters from Canada, Brazil and even Australia.\""},
    {q: "What is on the cards next to the keys?", opts: ["information about each key", "the price of each key", "the name of the person who sent it"], a: 0,
     why: "\"The card says where it's from and how old it is\" – information."},
    {q: "What do Oscar's friends think?", opts: ["His hobby is boring.", "His bedroom is like a museum.", "He should sell the keys."], a: 1,
     why: "\"My friends call my room 'the museum'.\""},
    {q: "Why does Oscar want to show keys at the library?", opts: ["There isn't enough room in his bedroom.", "The library asked him to.", "He wants to sell some keys."], a: 0,
     why: "\"There's no space left on the walls. So …\" the library."},
  ]},

// ───────────── Reading Part 4: gapped text, choose the word ─────────────

'reading-4-6': {
  inst: "For each question, choose the correct answer: A, B or C.",
  texts: [
    {h: "Penguins", b: "Penguins are birds, but they cannot [1]. Instead, they are excellent swimmers. Some penguins can swim [2] than 30 kilometres an hour.\n\nMost penguins live in the south of the world, and many live in very cold places. They have thick feathers that [3] them warm.\n\nPenguins usually live in big groups. When it is very cold, they stand close [4] each other. Mother and father penguins [5] turns to look after their eggs. Baby penguins are grey and fluffy, and they [6] their parents by their voices."},
  ],
  items: [
    {q: "Gap 1", opts: ["fly", "go", "jump"], a: 0,
     why: "Birds usually FLY, but penguins can't."},
    {q: "Gap 2", opts: ["fast", "faster", "fastest"], a: 1,
     why: "\"… than\" needs the comparative: faster than."},
    {q: "Gap 3", opts: ["hold", "keep", "stay"], a: 1,
     why: "KEEP something warm = make it stay warm. \"Stay\" doesn't take an object."},
    {q: "Gap 4", opts: ["by", "with", "to"], a: 2,
     why: "\"Close TO\" is the fixed phrase."},
    {q: "Gap 5", opts: ["take", "do", "have"], a: 0,
     why: "\"Take turns\" = do something one after the other."},
    {q: "Gap 6", opts: ["notice", "recognise", "remember"], a: 1,
     why: "RECOGNISE = know who someone is when you see or hear them."},
  ]},

'reading-4-7': {
  inst: "For each question, choose the correct answer: A, B or C.",
  texts: [
    {h: "The story of jeans", b: "Jeans are one of the most popular kinds of clothes in the world. But they were first [1] for workers, not for fashion.\n\nIn 1873, two men in the USA started making trousers from a strong blue material. They were perfect for people who did hard work outside, [2] miners and farmers.\n\nIn the 1950s, young people began to wear jeans because film stars wore them. At first, some schools didn't [3] students to wear jeans in class.\n\nToday, people of all ages wear jeans. You can [4] them in lots of colours and styles. Most people in the USA have [5] than five pairs! But blue is still the most popular colour, [6] it was 150 years ago."},
  ],
  items: [
    {q: "Gap 1", opts: ["done", "made", "built"], a: 1,
     why: "Clothes are MADE."},
    {q: "Gap 2", opts: ["like", "as", "so"], a: 0,
     why: "LIKE + examples: like miners and farmers."},
    {q: "Gap 3", opts: ["let", "allow", "agree"], a: 1,
     why: "ALLOW someone TO do something. \"Let\" has no \"to\" (let students wear)."},
    {q: "Gap 4", opts: ["find", "look", "search"], a: 0,
     why: "You can FIND them = they are in the shops. \"Look\" and \"search\" need \"for\"."},
    {q: "Gap 5", opts: ["more", "most", "many"], a: 0,
     why: "\"More than five\" – comparative with \"than\"."},
    {q: "Gap 6", opts: ["like", "as", "when"], a: 1,
     why: "AS + a clause (subject + verb): as it was 150 years ago."},
  ]},

'reading-4-8': {
  inst: "For each question, choose the correct answer: A, B or C.",
  texts: [
    {h: "A town with no cars", b: "Zermatt is a small town in the mountains of Switzerland. It is famous for two things: the Matterhorn mountain, and the fact that petrol cars are not [1] in the town.\n\nVisitors leave their cars in a town five kilometres away and [2] the train to Zermatt. In the town, people walk or use small electric taxis.\n\nThe air is very clean, and it is very quiet. Many tourists come in winter to go skiing, but summer is [3] popular. People come to walk in the mountains and [4] the beautiful views.\n\nAbout 6,000 people live in Zermatt all year. Most of them [5] in hotels, shops or restaurants. If you visit, don't [6] to take your camera!"},
  ],
  items: [
    {q: "Gap 1", opts: ["allowed", "let", "agreed"], a: 0,
     why: "\"Not allowed\" = not permitted. \"Let\" is not used in the passive like this."},
    {q: "Gap 2", opts: ["catch", "travel", "go"], a: 0,
     why: "CATCH the train. We say \"travel BY train\" and \"go BY train\"."},
    {q: "Gap 3", opts: ["both", "also", "too"], a: 1,
     why: "\"Summer is ALSO popular\" = popular as well as winter. \"Too popular\" means more popular than is good."},
    {q: "Gap 4", opts: ["look", "watch", "enjoy"], a: 2,
     why: "ENJOY the views. \"Look\" needs \"at\"; we watch things that move."},
    {q: "Gap 5", opts: ["work", "job", "do"], a: 0,
     why: "People WORK in hotels. \"Job\" is a noun."},
    {q: "Gap 6", opts: ["remember", "forget", "miss"], a: 1,
     why: "\"Don't FORGET to …\" = remember to."},
  ]},

'reading-4-9': {
  inst: "For each question, choose the correct answer: A, B or C.",
  texts: [
    {h: "Football", b: "Football is the most popular sport in the world. Millions of people play it, and even [1] people watch it on TV.\n\nPeople have played games with a ball and their feet for thousands of years. But the rules of modern football were [2] in England in 1863.\n\nA football team has eleven players. Only one player, the goalkeeper, is allowed to [3] the ball with his or her hands. A game is ninety minutes long, and there is a fifteen-minute [4] in the middle.\n\nThe biggest football competition is the World Cup. It happens every four years, and [5] 2030 it will be 100 years old. Brazil has won it more times [6] any other country."},
  ],
  items: [
    {q: "Gap 1", opts: ["more", "most", "much"], a: 0,
     why: "\"Even MORE people\" – a comparison with \"millions\"."},
    {q: "Gap 2", opts: ["written", "spoken", "told"], a: 0,
     why: "Rules are WRITTEN (down)."},
    {q: "Gap 3", opts: ["hit", "touch", "kick"], a: 1,
     why: "TOUCH the ball with your hands. You kick with your feet."},
    {q: "Gap 4", opts: ["holiday", "end", "break"], a: 2,
     why: "A BREAK = a short time when you stop. \"Half-time\" is a break."},
    {q: "Gap 5", opts: ["in", "on", "at"], a: 0,
     why: "IN + a year: in 2030."},
    {q: "Gap 6", opts: ["that", "than", "then"], a: 1,
     why: "\"More times THAN\" – comparative."},
  ]},

'reading-4-10': {
  inst: "For each question, choose the correct answer: A, B or C.",
  texts: [
    {h: "Libraries of things", b: "Most people know that you can borrow books from a library. But in some cities, you can now borrow tools, games and even tents from a 'library of things'.\n\nThe idea is simple. Many people buy things that they only use once or [1] a year, like a drill or a sewing machine. It is cheaper to borrow them.\n\nTo use a library of things, you [2] become a member. Then you can choose something on the website and [3] it up from the library.\n\nThe libraries are good for the environment, [4] people buy fewer new things. They also help people [5] money. And sometimes, people [6] new friends there too!"},
  ],
  items: [
    {q: "Gap 1", opts: ["twice", "two", "second"], a: 0,
     why: "\"Once or TWICE a year\" – once, twice, three times."},
    {q: "Gap 2", opts: ["must", "need", "have"], a: 0,
     why: "MUST + verb: you must become a member. \"Need\" and \"have\" would need \"to\"."},
    {q: "Gap 3", opts: ["take", "bring", "pick"], a: 2,
     why: "PICK something UP = collect it."},
    {q: "Gap 4", opts: ["so", "because", "but"], a: 1,
     why: "The second part gives the reason: BECAUSE people buy fewer things."},
    {q: "Gap 5", opts: ["spend", "save", "keep"], a: 1,
     why: "SAVE money = not spend it."},
    {q: "Gap 6", opts: ["do", "meet", "make"], a: 2,
     why: "\"MAKE friends\" is the fixed phrase."},
  ]},

// ───────────── Reading Part 5: open cloze, one word per gap ─────────────

'reading-5-6': {
  inst: "For each question, write the correct answer. Write ONE word for each gap.",
  texts: [
    {h: "Email from Jamal", b: "Hi Ollie,\n\nGuess what? My family is moving [1] a new house next month! It's in Park Road, near the sports centre. It's got a big garden, so we can play football there.\n\nThe only problem is that I'll have to change schools. I'm a bit nervous [2] it. Do you think I'll make new friends?\n\nJamal"},
    {h: "Reply from Ollie", b: "Hi Jamal,\n\nThat's great news! Park Road isn't far [3] my house – only ten minutes by bike. We [4] see each other at the weekends.\n\nDon't worry about the new school. You're really friendly, so I'm sure you'll make friends quickly. My cousin goes there and he says it's [5] best school in town!\n\nCan I help you move? I'm free [6] Saturday.\n\nOllie"},
  ],
  items: [
    {q: "Gap 1", a: ["to", "into"],
     why: "Move TO / INTO a new house."},
    {q: "Gap 2", a: ["about"],
     why: "Nervous ABOUT something."},
    {q: "Gap 3", a: ["from"],
     why: "Far FROM a place."},
    {q: "Gap 4", a: ["can", "could", "will"],
     why: "A modal verb + see: we CAN see each other."},
    {q: "Gap 5", a: ["the"],
     why: "Superlatives need THE: the best school."},
    {q: "Gap 6", a: ["on", "this", "next"],
     why: "ON + a day: on Saturday. (THIS or NEXT Saturday is also fine.)"},
  ]},

'reading-5-7': {
  inst: "For each question, write the correct answer. Write ONE word for each gap.",
  texts: [
    {h: "Email from Chloe", b: "Hi Grace,\n\nI'm writing to tell you about my new hobby. I've started rock climbing! There's a climbing wall at the sports centre, and I go [1] Tuesday and Thursday evening.\n\nIt's really hard, but it's great fun. Last week I climbed [2] the top of the wall for the first time!\n\nWould you like to come with me one day? You don't need any special clothes. They give you shoes [3] you get there.\n\nChloe"},
    {h: "Reply from Grace", b: "Hi Chloe,\n\nThat sounds amazing! I've never [4] climbing before, but I'd love to try. I'm a bit scared of high places, though!\n\nCould we go next Thursday? My mum [5] drive us there, because she goes to the gym at the same time.\n\nHow much does it cost? I've got some money from my birthday, so I can pay for [6].\n\nGrace"},
  ],
  items: [
    {q: "Gap 1", a: ["every", "on"],
     why: "EVERY Tuesday = each week. (\"on Tuesday and Thursday evening\" is also fine.)"},
    {q: "Gap 2", a: ["to"],
     why: "Climb TO the top."},
    {q: "Gap 3", a: ["when", "after", "once"],
     why: "WHEN you get there – a time word joins the two parts."},
    {q: "Gap 4", a: ["been", "gone", "tried", "done"],
     why: "Present perfect: I've never BEEN climbing."},
    {q: "Gap 5", a: ["can", "could", "will"],
     why: "A modal verb before \"drive\": my mum CAN drive us."},
    {q: "Gap 6", a: ["myself", "it"],
     why: "Pay for MYSELF / pay for IT."},
  ]},

'reading-5-8': {
  inst: "For each question, write the correct answer. Write ONE word for each gap.",
  texts: [
    {h: "Email from Mr Evans", b: "Dear students,\n\nOur class trip to the science museum is next Friday. We will meet [1] the school gate at 8.30 am. Please don't be late, because the bus won't wait!\n\nThe trip is free, but please bring some money if you want to buy something [2] the museum shop. Don't forget to bring a packed lunch and a drink.\n\nIf you have [3] questions, please ask me.\n\nMr Evans"},
    {h: "Reply from Hana", b: "Dear Mr Evans,\n\nThank you for the information. I'm really looking forward [4] the trip!\n\nI have a question. I have a doctor's appointment on Friday morning. My dad [5] bring me to the museum at about 11 am. Is that OK?\n\nAlso, what time will we get back to school? My mum wants to know [6] she has to collect me.\n\nHana"},
  ],
  items: [
    {q: "Gap 1", a: ["at", "by", "outside"],
     why: "AT the school gate – a meeting point."},
    {q: "Gap 2", a: ["in", "from", "at"],
     why: "Buy something IN / FROM the shop."},
    {q: "Gap 3", a: ["any"],
     why: "If you have ANY questions – \"any\" in questions and if-sentences."},
    {q: "Gap 4", a: ["to"],
     why: "Look forward TO something."},
    {q: "Gap 5", a: ["can", "could", "will"],
     why: "A modal verb: my dad CAN bring me."},
    {q: "Gap 6", a: ["when", "if"],
     why: "Know WHEN = know what time."},
  ]},

'reading-5-9': {
  inst: "For each question, write the correct answer. Write ONE word for each gap.",
  texts: [
    {h: "Email from Ruby", b: "Hi Aunt Clara,\n\nThank you for the lovely photo album you sent me. I've already put lots of photos [1] it, from our holiday in Wales.\n\nSchool is going well. I'm in the school play this year! I play a princess [2] lives in a castle. We've got our first show next month. Would you [3] to come and watch?\n\nLove,\nRuby"},
    {h: "Reply from Aunt Clara", b: "Dear Ruby,\n\nI'm so happy you like the album. I'd love to come and see your play! [4] day is it?\n\nI [5] in a play when I was at school too. I was a tree, and I had to stand still for an hour! It was very boring.\n\nI'll bring flowers for you. I'm so proud [6] you!\n\nLove,\nAunt Clara"},
  ],
  items: [
    {q: "Gap 1", a: ["in", "into"],
     why: "Put photos IN / INTO an album."},
    {q: "Gap 2", a: ["who", "that"],
     why: "Relative pronoun for a person: a princess WHO lives …"},
    {q: "Gap 3", a: ["like"],
     why: "Would you LIKE to … = a polite invitation."},
    {q: "Gap 4", a: ["which", "what"],
     why: "WHICH / WHAT day is it?"},
    {q: "Gap 5", a: ["was"],
     why: "Past simple of be: I WAS in a play when I was at school."},
    {q: "Gap 6", a: ["of"],
     why: "Proud OF someone."},
  ]},

'reading-5-10': {
  inst: "For each question, write the correct answer. Write ONE word for each gap.",
  texts: [
    {h: "Email from Daniel", b: "Hi Max,\n\nAre you doing anything on Sunday? I'm going to the new water park with my brother. [1] you want to come with us?\n\nIt opened last month and everyone says it's brilliant. It has ten water slides, and one of them is 30 metres high! I'm [2] excited.\n\nWe're going to get the 10 o'clock bus. It takes about half [3] hour.\n\nDaniel"},
    {h: "Reply from Max", b: "Hi Daniel,\n\nThanks for inviting me! I'd love to come. I'll ask my parents, but I'm sure they'll say yes.\n\nI've never been to a water park before. Is it expensive? I've only [4] fifteen pounds.\n\nShall I meet you [5] the bus stop? I'll bring some sandwiches for lunch, so we don't [6] to buy food there.\n\nMax"},
  ],
  items: [
    {q: "Gap 1", a: ["do"],
     why: "Question in the present simple: DO you want …?"},
    {q: "Gap 2", a: ["so", "really", "very"],
     why: "SO / REALLY / VERY excited."},
    {q: "Gap 3", a: ["an"],
     why: "Half AN hour – \"an\" before a vowel sound (h is silent in hour)."},
    {q: "Gap 4", a: ["got"],
     why: "\"I've only GOT fifteen pounds\" – have got = have."},
    {q: "Gap 5", a: ["at"],
     why: "Meet AT the bus stop."},
    {q: "Gap 6", a: ["have", "need"],
     why: "Don't HAVE to / don't NEED to = it is not necessary."},
  ]},

});
