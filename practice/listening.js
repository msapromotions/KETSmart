// KET Smart – Listening practice sets (original material, A2 Key 2020 format).
// Recordings: audio/listening/*.mp3, made from these scripts with natural voices by tools/make_listening_audio.py.
// If you change a script, that question falls back to the browser's own voices until you run the tool again.
// To edit a question: change the script (s), the question (q), the options (opts), the answer (a) or the explanation (why).
//   s: the script, one line per turn: ['W', 'text'] – W woman · M man · G girl · B boy
//      Parts 1 and 4 have a script for each question; Parts 2, 3 and 5 have one script for the whole set.
//   a: for multiple choice, the number of the right option, counting from 0 (A = 0, B = 1, C = 2)
//   a: for typed answers (Part 2), a list of accepted answers
//   img (Part 1): the pictures for the options, pictures/l1-SET-QUESTION-a.svg, -b.svg, -c.svg
//   bank (Part 5): the list A–H; each answer (a) is the number of a word in the bank, counting from 0
// Keys: 'listening-1' is set 1 for Listening Part 1, 'listening-1-2' is set 2, … 'listening-1-5' is set 5.
window.KET_PRACTICE = window.KET_PRACTICE || {};
Object.assign(window.KET_PRACTICE, {

'listening-1': {
  img: 'l1-1', // pictures/l1-1-QUESTION-a|b|c.svg
  inst: "For each question, listen and choose the correct picture: A, B or C. Press Play – you hear each recording twice.",
  items: [
    {q: "What time does the film start?", s: [
       ["W", "The new space film is on tonight. Do you want to come?"],
       ["M", "Sure. What time does it start? Seven?"],
       ["W", "The cinema opens at seven, but the film starts at half past."],
       ["M", "And it finishes at nine?"],
       ["W", "Yes, at about nine."],
     ], opts: ["🕖 7:00", "🕢 7:30", "🕘 9:00"], a: 1,
     why: "\"The film starts at half past\" (seven). Seven is when the cinema opens, and nine is when the film finishes."},
    {q: "What did the boy buy for his sister's birthday?", s: [
       ["G", "Did you get a present for your sister?"],
       ["B", "Yes. I wanted to get her some headphones, but they were too expensive."],
       ["G", "What about a book? She loves reading."],
       ["B", "My mum's already bought her one. So I got her a warm scarf. It's blue, her favourite colour."],
     ], opts: ["📚 a book", "🎧 headphones", "🧣 a scarf"], a: 2,
     why: "\"I got her a warm scarf.\" The headphones were too expensive, and Mum bought the book."},
    {q: "Where are the girl's keys?", s: [
       ["G", "Mum, have you seen my keys? They're not in my bag."],
       ["W", "Did you leave them on the kitchen table?"],
       ["G", "No, I've looked there."],
       ["W", "What's that under the sofa? Something's shining."],
       ["G", "Oh, yes! There they are. Thanks, Mum!"],
     ], opts: ["👜 in her bag", "🍽️ on the kitchen table", "🛋️ under the sofa"], a: 2,
     why: "Something is shining under the sofa: \"There they are.\""},
    {q: "How will the man travel to the airport?", s: [
       ["M", "I need to get to the airport tomorrow morning. Is the bus quick?"],
       ["W", "No, the bus takes over an hour. A taxi is fast, but it's very expensive."],
       ["M", "What about the train?"],
       ["W", "It only takes twenty minutes, and it's cheap."],
       ["M", "Great. I'll do that, then."],
     ], opts: ["🚕 by taxi", "🚆 by train", "🚌 by bus"], a: 1,
     why: "\"What about the train?\" … \"I'll do that.\" The bus is slow and the taxi is expensive."},
    {q: "What will the weather be like on Saturday?", s: [
       ["B", "Mum, are we still going to the beach on Saturday?"],
       ["W", "I'm not sure. It's sunny today, but the radio said it'll be very windy at the weekend."],
       ["B", "Will it rain?"],
       ["W", "No, it won't rain. But it's too windy for the beach. Let's go to the museum instead."],
     ], opts: ["☀️ sunny", "🌧️ rainy", "💨 windy"], a: 2,
     why: "\"It'll be very windy at the weekend.\" It is sunny TODAY, and \"it won't rain\"."},
  ]},

'listening-1-2': {
  img: 'l1-2', // pictures/l1-2-QUESTION-a|b|c.svg
  inst: "For each question, listen and choose the correct picture: A, B or C. Press Play – you hear each recording twice.",
  items: [
    {q: "How much does the T-shirt cost?", s: [
       ["W", "Excuse me, how much is this white T-shirt? The label says fifteen pounds."],
       ["M", "That was the old price. It's in the sale now, so it's twelve pounds."],
       ["W", "And the black one?"],
       ["M", "That's eight, but we only have small sizes."],
       ["W", "Then I'll take the white one, please."],
     ], opts: ["£8", "£12", "£15"], a: 1,
     why: "The white T-shirt is \"twelve pounds\" in the sale. £15 was the old price; £8 is the black one."},
    {q: "What is the boy going to do this afternoon?", s: [
       ["G", "Do you want to play football in the park this afternoon?"],
       ["B", "I'd love to, but I've hurt my foot."],
       ["G", "Oh no! So are you going to play video games at home?"],
       ["B", "No. The doctor says swimming is good for it, so I'm going to the pool with my dad."],
     ], opts: ["⚽ play football", "🏊 go swimming", "🎮 play video games"], a: 1,
     why: "\"I'm going to the pool with my dad.\" He can't play football because of his foot."},
    {q: "Which boy is the girl's brother?", s: [
       ["B", "Is your brother here at the party?"],
       ["G", "Yes, he's over there."],
       ["B", "The boy with long hair?"],
       ["G", "No, that's his friend Sam. My brother's the one wearing a cap."],
       ["B", "Oh. I thought he wore glasses."],
       ["G", "He does, but only for reading."],
     ], opts: ["👓 the boy with glasses", "🧢 the boy in a cap", "💇 the boy with long hair"], a: 1,
     why: "\"My brother's the one wearing a cap.\" He only wears glasses for reading."},
    {q: "Where will the friends meet?", s: [
       ["G", "Shall we meet outside the school, and then walk to the library?"],
       ["B", "It's going to be cold. Why don't we meet in the café next to the library?"],
       ["G", "Good idea. We can have a hot chocolate first."],
       ["B", "See you there at four."],
     ], opts: ["🏫 outside the school", "📚 in the library", "☕ in the café"], a: 2,
     why: "\"Why don't we meet in the café?\" … \"Good idea.\""},
    {q: "What does the woman decide to eat?", s: [
       ["M", "What would you like? The pasta here is very good."],
       ["W", "I had pasta for lunch. I usually have a salad, but I'm really hungry today."],
       ["M", "The pizza's great too."],
       ["W", "OK, I'll have that."],
     ], opts: ["🍕 pizza", "🥗 salad", "🍝 pasta"], a: 0,
     why: "\"The pizza's great too.\" \"OK, I'll have that.\" She had pasta for lunch."},
  ]},

'listening-1-3': {
  img: 'l1-3', // pictures/l1-3-QUESTION-a|b|c.svg
  inst: "For each question, listen and choose the correct picture: A, B or C. Press Play – you hear each recording twice.",
  items: [
    {q: "Which pet has the girl got?", s: [
       ["B", "I heard you've got a new pet. Is it a cat?"],
       ["G", "No, my dad's allergic to cats."],
       ["B", "So what is it?"],
       ["G", "A rabbit. I wanted a tortoise, but they live for a hundred years!"],
       ["B", "Ha! A rabbit sounds nice."],
     ], opts: ["🐱 a cat", "🐰 a rabbit", "🐢 a tortoise"], a: 1,
     why: "\"A rabbit.\" She only WANTED a tortoise."},
    {q: "What time is the boy's appointment at the dentist?", s: [
       ["W", "Hello. I'm calling about my son's appointment on Monday. It's at ten fifteen, isn't it?"],
       ["M", "Let me check. It was at ten fifteen, but the dentist is busy then. Can he come at eleven?"],
       ["W", "Not at half past ten?"],
       ["M", "Sorry, no. Eleven is the only time."],
       ["W", "That's fine. Eleven o'clock, then."],
     ], opts: ["🕙 10:15", "🕥 10:30", "🕚 11:00"], a: 2,
     why: "The time changed from ten fifteen to eleven. Half past ten isn't possible."},
    {q: "Which sport does the man do at the weekend?", s: [
       ["W", "You look really fit! Do you still play tennis?"],
       ["M", "Not really. My tennis partner moved away."],
       ["W", "So what do you do?"],
       ["M", "I go running sometimes in the week. But at weekends I go cycling in the hills. It's great."],
     ], opts: ["🎾 tennis", "🚴 cycling", "🏃 running"], a: 1,
     why: "\"At weekends I go cycling.\" He runs in the week."},
    {q: "What did the girl lose?", s: [
       ["G", "I had a terrible day yesterday. I left something on the bus."],
       ["M", "Not your phone again?"],
       ["G", "No, I had that in my pocket. And my purse was in my bag."],
       ["M", "So what was it?"],
       ["G", "My new jacket. I took it off because the bus was so hot."],
     ], opts: ["📱 her phone", "👛 her purse", "🧥 her jacket"], a: 2,
     why: "\"My new jacket.\" Her phone was in her pocket and her purse was in her bag."},
    {q: "What is the boy's favourite subject?", s: [
       ["W", "How's your new school? What's your favourite subject?"],
       ["B", "Well, everyone says the science teacher is great, and I'm good at maths."],
       ["W", "So it's maths?"],
       ["B", "No, I like art best. I love painting."],
     ], opts: ["🔬 science", "🎨 art", "📐 maths"], a: 1,
     why: "\"I like art best.\" Being good at maths doesn't mean it's his favourite."},
  ]},

'listening-1-4': {
  img: 'l1-4', // pictures/l1-4-QUESTION-a|b|c.svg
  inst: "For each question, listen and choose the correct picture: A, B or C. Press Play – you hear each recording twice.",
  items: [
    {q: "Where is the bank?", s: [
       ["M", "Excuse me, is there a bank near here? Is it near the station?"],
       ["W", "No, the station's the other way. Go along this street. Can you see the post office?"],
       ["M", "Yes."],
       ["W", "The bank isn't next to it. That's a bookshop. The bank is opposite the park, on the left."],
     ], opts: ["🏤 next to the post office", "🌳 opposite the park", "🚉 behind the station"], a: 1,
     why: "\"The bank is opposite the park.\" Next to the post office is a bookshop."},
    {q: "How many people are coming to dinner?", s: [
       ["W", "How many plates do we need for dinner tonight?"],
       ["M", "Well, there are four of us, and Granny and Grandpa are coming."],
       ["W", "So six. What about your brother and his wife?"],
       ["M", "They can't come. They're on holiday."],
       ["W", "OK, six, then."],
     ], opts: ["4️⃣ four", "6️⃣ six", "8️⃣ eight"], a: 1,
     why: "Four + Granny and Grandpa = six. The brother and his wife can't come, so not eight."},
    {q: "What will the girl wear to the party?", s: [
       ["B", "What are you wearing to Ella's party?"],
       ["G", "I was going to wear my red dress, but the party's outside, in the park."],
       ["B", "Shorts, then?"],
       ["G", "It's too cold for shorts! I'll wear jeans and my new shirt."],
     ], opts: ["👗 a dress", "👖 jeans and a shirt", "🩳 shorts"], a: 1,
     why: "\"I'll wear jeans and my new shirt.\" She changed her mind about the dress."},
    {q: "What does the woman do on Wednesday evenings?", s: [
       ["M", "Are you free on Wednesday evening?"],
       ["W", "Sorry, I've got yoga then."],
       ["M", "I thought your yoga class was on Mondays."],
       ["W", "It was, but they moved it. I have my guitar lesson on Mondays now. And book club is on Fridays."],
     ], opts: ["🧘 yoga", "🎸 a guitar lesson", "📖 book club"], a: 0,
     why: "\"I've got yoga then.\" Guitar is on Mondays and book club is on Fridays."},
    {q: "What is broken?", s: [
       ["B", "Dad, I need to print my homework, but nothing's happening."],
       ["M", "Is the laptop on?"],
       ["B", "Yes, the laptop's working fine."],
       ["M", "Hmm. The printer's making a strange noise. I think it's broken. First the TV last month, and now this!"],
     ], opts: ["💻 the laptop", "🖨️ the printer", "📺 the TV"], a: 1,
     why: "\"The printer's … broken.\" The laptop is fine, and the TV was LAST MONTH."},
  ]},

'listening-1-5': {
  img: 'l1-5', // pictures/l1-5-QUESTION-a|b|c.svg
  inst: "For each question, listen and choose the correct picture: A, B or C. Press Play – you hear each recording twice.",
  items: [
    {q: "When is the school concert?", s: [
       ["G", "Mum, when's the school concert? Is it on the third of May?"],
       ["W", "No, that's sports day. The concert's on the thirteenth."],
       ["G", "I thought it was at the end of the month."],
       ["W", "No, the thirtieth is the school trip."],
     ], opts: ["📅 3rd May", "📅 13th May", "📅 30th May"], a: 1,
     why: "\"The concert's on the thirteenth.\" The 3rd is sports day and the 30th is the school trip."},
    {q: "What does the boy want to be?", s: [
       ["W", "What do you want to be when you're older?"],
       ["B", "My dad's a chef, and everyone thinks I'll be one too. But I want to be a pilot."],
       ["W", "Really? Your mum said you wanted to be a doctor."],
       ["B", "That was when I was little!"],
     ], opts: ["👨‍🍳 a chef", "👨‍✈️ a pilot", "👨‍⚕️ a doctor"], a: 1,
     why: "\"I want to be a pilot.\" A doctor was when he was little."},
    {q: "Which bag does the woman buy?", s: [
       ["W", "I need a bag for work."],
       ["M", "This big black one is very popular. Or what about a backpack?"],
       ["W", "No, a backpack isn't right for work, and the black one's too heavy. Can I see that small brown one?"],
       ["M", "Here you are. It's sixty pounds."],
       ["W", "Perfect. I'll take it."],
     ], opts: ["👜 the big black bag", "👝 the small brown bag", "🎒 the backpack"], a: 1,
     why: "\"That small brown one\" … \"I'll take it.\""},
    {q: "How did the girl get to school today?", s: [
       ["B", "You're late! Did you miss the bus?"],
       ["G", "No, I usually walk. But it was raining, so my mum drove me."],
       ["B", "So why are you late?"],
       ["G", "There was so much traffic!"],
     ], opts: ["🚶 She walked.", "🚗 by car", "🚌 by bus"], a: 1,
     why: "\"My mum drove me.\" She USUALLY walks, but not today."},
    {q: "What will the boy buy at the supermarket?", s: [
       ["W", "Can you go to the supermarket for me? We need milk."],
       ["B", "There's some in the fridge. I saw it this morning."],
       ["W", "Oh, good. What about bread?"],
       ["B", "I bought some yesterday."],
       ["W", "Then just get some eggs. I want to make a cake."],
     ], opts: ["🥚 eggs", "🥛 milk", "🍞 bread"], a: 0,
     why: "\"Just get some eggs.\" There is milk in the fridge and bread from yesterday."},
  ]},

'listening-2': {
  inst: "For each question, listen and write the missing information. Write ONE word, or a number, or a date or a time. You hear the recording twice.",
  texts: [
    {h: "School trip to City Zoo", b: "Day: next Friday\nCoach leaves school at: [1]\nBring: a packed lunch and a [2]\nCost: £[3]\nTeacher organising the trip: Mrs [4]\nGive your form to the school [5] by Wednesday"},
  ],
  s: [
    ["W", "Hello, everyone. I want to tell you about our class trip to City Zoo next Friday."],
    ["W", "The coach will leave school at eight forty-five, so please arrive at school at eight thirty. That's half an hour earlier than usual."],
    ["W", "Bring a packed lunch, because the zoo café is very expensive. And please bring a raincoat. Most of the zoo is outside, and the weather may change."],
    ["W", "The trip costs twelve pounds. That's for the coach and the tickets. Last year it was fifteen, so it's cheaper this year."],
    ["W", "If you have any questions, please speak to Mrs Hollis. That's H, O, double L, I, S. She's organising the trip."],
    ["W", "Finally, please give your form to the school office, not to me, before Wednesday."],
  ],
  items: [
    {q: "Gap 1", a: ["8.45", "8:45", "845", "8.45 am", "8:45 am", "quarter to nine"],
     why: "The coach leaves at \"eight forty-five\". 8.30 is when you arrive at school."},
    {q: "Gap 2", a: ["raincoat", "rain coat", "raincoats"],
     why: "\"Please bring a raincoat.\""},
    {q: "Gap 3", a: ["12", "twelve"],
     why: "\"The trip costs twelve pounds.\" Fifteen was LAST year."},
    {q: "Gap 4", a: ["Hollis"],
     why: "The name is spelled: H-O-L-L-I-S. \"Double L\" means two Ls."},
    {q: "Gap 5", a: ["office"],
     why: "\"Give your form to the school office, not to me.\""},
  ]},

'listening-2-2': {
  inst: "For each question, listen and write the missing information. Write ONE word, or a number, or a date or a time. You hear the recording twice.",
  texts: [
    {h: "Summer swimming course", b: "Place: Park Leisure Centre\nFirst day: Monday [1] July\nLessons finish at: [2]\nBring: a swimming costume, a towel and a [3]\nPrice of the course: £[4]\nTeacher: Kate [5]"},
  ],
  s: [
    ["M", "Hi there. Here is some information about the summer swimming course for teenagers at Park Leisure Centre."],
    ["M", "The course starts on Monday the fourteenth of July and lasts two weeks. We wanted to start on the seventh, but the pool is closed that week."],
    ["M", "Lessons begin at ten o'clock and finish at half past eleven. Please don't be late."],
    ["M", "You'll need your swimming costume and a towel, of course. Please also bring a lock for your locker. We don't sell them here."],
    ["M", "The whole course costs forty pounds, or thirty-five if you're a member of the leisure centre."],
    ["M", "Your teacher will be Kate Dawson. That's D, A, W, S, O, N. She's a champion swimmer, so you'll learn a lot!"],
  ],
  items: [
    {q: "Gap 1", a: ["14", "14th", "fourteenth", "the 14th"],
     why: "\"Monday the fourteenth of July.\" The seventh was the first plan, but the pool is closed."},
    {q: "Gap 2", a: ["11.30", "11:30", "1130", "half past eleven", "11.30 am", "11:30 am"],
     why: "Lessons \"finish at half past eleven\" = 11.30. They BEGIN at ten."},
    {q: "Gap 3", a: ["lock", "padlock"],
     why: "\"Please also bring a lock for your locker.\""},
    {q: "Gap 4", a: ["40", "forty"],
     why: "The course costs forty pounds. Thirty-five is only for members."},
    {q: "Gap 5", a: ["Dawson"],
     why: "The name is spelled: D-A-W-S-O-N."},
  ]},

'listening-2-3': {
  inst: "For each question, listen and write the missing information. Write ONE word, or a number, or a date or a time. You hear the recording twice.",
  texts: [
    {h: "Greenway Library: teen book club", b: "Day: every [1] after school\nRoom: the Reading Room, on the [2] floor\nFirst book: The [3] Island\nEvery new member gets: a free [4]\nBring to the first meeting: your library [5]"},
  ],
  s: [
    ["W", "Welcome to Greenway Library. I'd like to tell you about our new book club for teenagers."],
    ["W", "The club meets every Thursday after school. We tried Tuesdays last year, but lots of students had sports practice then."],
    ["W", "We meet in the Reading Room, which is on the second floor, not on the first floor, where the children's books are."],
    ["W", "Our first book is called The Silver Island. It's an adventure story, and we have twenty copies for you to borrow."],
    ["W", "Every new member gets a free bag with the library's name on it. It's perfect for carrying your books!"],
    ["W", "The club is free, but please bring your library card to the first meeting. If you haven't got one, you can get one at the front desk."],
  ],
  items: [
    {q: "Gap 1", a: ["Thursday", "Thursdays"],
     why: "\"Every Thursday after school.\" Tuesday was LAST year."},
    {q: "Gap 2", a: ["second", "2nd", "2"],
     why: "\"On the second floor, not on the first floor.\""},
    {q: "Gap 3", a: ["Silver"],
     why: "The book is called \"The Silver Island\"."},
    {q: "Gap 4", a: ["bag"],
     why: "\"Every new member gets a free bag.\""},
    {q: "Gap 5", a: ["card"],
     why: "\"Bring your library card to the first meeting.\""},
  ]},

'listening-2-4': {
  inst: "For each question, listen and write the missing information. Write ONE word, or a number, or a date or a time. You hear the recording twice.",
  texts: [
    {h: "Fun Bike Ride", b: "Date: Sunday [1] June\nThe ride starts outside the: [2]\nChildren's route: [3] kilometres\nPrice to take part: £[4]\nPrize for the youngest rider: a new [5]"},
  ],
  s: [
    ["M", "And now some local news. This year's Fun Bike Ride will be on Sunday the twenty-second of June. Everyone is welcome: families, children and serious cyclists."],
    ["M", "The ride starts outside the town hall at nine o'clock. Last year it started at the sports stadium, but there wasn't enough parking there."],
    ["M", "There are two routes. Adults can ride twenty kilometres along the river, and there's a shorter route of five kilometres for children."],
    ["M", "It costs three pounds to take part, and all the money goes to the children's hospital."],
    ["M", "Everyone who finishes gets a medal, and the youngest rider wins a new helmet. So get your bikes ready!"],
  ],
  items: [
    {q: "Gap 1", a: ["22", "22nd", "twenty-second", "twenty second", "the 22nd"],
     why: "\"Sunday the twenty-second of June.\""},
    {q: "Gap 2", a: ["town hall", "townhall", "the town hall"],
     why: "\"Outside the town hall.\" The stadium was LAST year. (Two words are OK here because it is one place name.)"},
    {q: "Gap 3", a: ["5", "five"],
     why: "\"A shorter route of five kilometres for children.\" Twenty is for adults."},
    {q: "Gap 4", a: ["3", "three"],
     why: "\"It costs three pounds to take part.\""},
    {q: "Gap 5", a: ["helmet"],
     why: "\"The youngest rider wins a new helmet.\" Everyone gets a medal."},
  ]},

'listening-2-5': {
  inst: "For each question, listen and write the missing information. Write ONE word, or a number, or a date or a time. You hear the recording twice.",
  texts: [
    {h: "Hilltop Cooking School: class for young people", b: "Day: [1] afternoons\nTime: 2 pm to [2]\nThis week, students will make: [3]\nPlease bring: an [4]\nTeacher: Chef Marco [5]"},
  ],
  s: [
    ["W", "Hello, and thanks for calling the Hilltop Cooking School. Our cooking class for young people is on Saturday afternoons. The Sunday class is for adults."],
    ["W", "The class starts at two o'clock and finishes at half past four."],
    ["W", "This week, students will learn to make pancakes. Next week it's pizza, which is always very popular!"],
    ["W", "We give you all the food, but please bring an apron to keep your clothes clean."],
    ["W", "Your teacher is Chef Marco Rossi. That's R, O, double S, I. He has cooked in restaurants in Italy and France."],
    ["W", "To book a place, please leave your name and phone number after the beep."],
  ],
  items: [
    {q: "Gap 1", a: ["Saturday", "Saturdays"],
     why: "\"On Saturday afternoons.\" Sunday is the class for adults."},
    {q: "Gap 2", a: ["4.30", "4:30", "430", "half past four", "4.30 pm", "4:30 pm", "16:30", "16.30"],
     why: "\"Finishes at half past four\" = 4.30."},
    {q: "Gap 3", a: ["pancakes", "pancake"],
     why: "\"This week … pancakes.\" Pizza is NEXT week."},
    {q: "Gap 4", a: ["apron"],
     why: "\"Please bring an apron.\""},
    {q: "Gap 5", a: ["Rossi"],
     why: "The name is spelled: R-O-S-S-I. \"Double S\" means two Ss."},
  ]},

'listening-3': {
  inst: "For each question, listen and choose the correct answer: A, B or C. You hear the conversation twice.",
  s: [
    ["G", "Hi, Tom. Are you ready for sports day on Friday?"],
    ["B", "Not really. I wanted to do the long race, but Mr Shaw put me in the high jump."],
    ["G", "Why?"],
    ["B", "He says I'm tall, so I'll be good at it. But I've never tried it before."],
    ["G", "You'll be fine. I'm doing the hundred metres again. I came second last year."],
    ["B", "Who beat you?"],
    ["G", "Amy from Class Nine. She's really fast, but she's hurt her leg this year, so maybe I can win."],
    ["B", "We have to wear our team colours, don't we?"],
    ["G", "Yes. I'm in the blue team, so I've got a blue T-shirt. You're in the yellow team, aren't you?"],
    ["B", "Not any more. I changed to green, because my best friend is in green."],
    ["G", "Is your family coming to watch?"],
    ["B", "My dad has to work, and my mum's taking my little brother to the doctor. But my grandma's coming. She was a runner when she was young!"],
    ["G", "That's great. Let's meet after school tomorrow and practise."],
    ["B", "I can't tomorrow. I've got a piano lesson. What about Thursday?"],
    ["G", "OK, Thursday."],
  ],
  items: [
    {q: "Which event will Tom do on sports day?", opts: ["the long race", "the high jump", "the 100 metres"], a: 1,
     why: "Mr Shaw \"put me in the high jump\". Tom only WANTED the long race."},
    {q: "Why might the girl win her race this year?", opts: ["She has practised a lot.", "The fastest runner is hurt.", "Amy is in a different race."], a: 1,
     why: "Amy is \"really fast, but she's hurt her leg this year\"."},
    {q: "What colour is Tom's team?", opts: ["blue", "yellow", "green"], a: 2,
     why: "\"I changed to green.\" The girl is in blue, and yellow was Tom's old team."},
    {q: "Who will watch Tom on sports day?", opts: ["his dad", "his mum", "his grandmother"], a: 2,
     why: "\"My grandma's coming.\" His dad has to work and his mum is going to the doctor."},
    {q: "When will they practise together?", opts: ["tomorrow after school", "on Thursday", "on Friday morning"], a: 1,
     why: "Tom can't go tomorrow (piano lesson). \"What about Thursday?\" \"OK, Thursday.\""},
  ]},

'listening-3-2': {
  inst: "For each question, listen and choose the correct answer: A, B or C. You hear the conversation twice.",
  s: [
    ["W", "Hi, Paul. Are we still going to the seaside on Saturday?"],
    ["M", "Yes! I've looked at the trains. There's one at eight and one at ten."],
    ["W", "Eight is too early for me on a Saturday. Let's get the ten o'clock one."],
    ["M", "OK. The tickets are twenty pounds each, but if we buy them online today, they're only fifteen."],
    ["W", "Great, let's do that. What shall we do there? I'd like to go to the aquarium."],
    ["M", "It's closed for repairs this month. But we could take a boat trip round the bay."],
    ["W", "That sounds lovely. And we can have lunch at that fish restaurant."],
    ["M", "Actually, I'd prefer to take a picnic. The restaurant is so expensive."],
    ["W", "Fine. I'll make some sandwiches."],
    ["M", "And bring a jacket. It's going to be cloudy and quite cold."],
    ["W", "OK. I can't wait!"],
  ],
  items: [
    {q: "Which train will they take?", opts: ["the 8 o'clock train", "the 10 o'clock train", "the 12 o'clock train"], a: 1,
     why: "\"Let's get the ten o'clock one.\" Eight is too early."},
    {q: "How much will each ticket cost?", opts: ["£10", "£15", "£20"], a: 1,
     why: "If they buy online today, \"they're only fifteen\" – and she says \"let's do that\"."},
    {q: "What will they do at the seaside?", opts: ["visit the aquarium", "go on a boat", "go swimming"], a: 1,
     why: "\"We could take a boat trip\" – \"That sounds lovely.\" The aquarium is closed."},
    {q: "Where will they have lunch?", opts: ["in a fish restaurant", "in a café", "outside, with food they bring"], a: 2,
     why: "Paul prefers a picnic and she will make sandwiches. The restaurant is too expensive."},
    {q: "What will the weather be like?", opts: ["sunny and hot", "rainy", "cloudy and cool"], a: 2,
     why: "\"It's going to be cloudy and quite cold.\""},
  ]},

'listening-3-3': {
  inst: "For each question, listen and choose the correct answer: A, B or C. You hear the conversation twice.",
  s: [
    ["G", "Dad, can I join the photography club at the community centre?"],
    ["M", "I thought you wanted to join the drama club."],
    ["G", "I did, but it's full. Anyway, I love taking pictures, and my teacher says I'm good at it."],
    ["M", "How much does it cost?"],
    ["G", "It's fifty pounds for ten lessons. I can pay half with my birthday money."],
    ["M", "That's kind of you. OK, I'll pay the other half. When is it?"],
    ["G", "On Wednesday evenings, from six to eight."],
    ["M", "Hmm, I work late on Wednesdays. How will you get there?"],
    ["G", "Lily's mum can take us. Lily's joining too."],
    ["M", "Great. Will you need a new camera?"],
    ["G", "No. They say you can use your phone at first. Later, maybe I can borrow Uncle Sam's old camera."],
    ["M", "Good idea. He hardly ever uses it."],
  ],
  items: [
    {q: "Why isn't the girl joining the drama club?", opts: ["She doesn't like acting.", "There are no places left.", "It's too expensive."], a: 1,
     why: "\"It's full\" = there are no places left."},
    {q: "How much will the girl pay?", opts: ["£25", "£50", "nothing"], a: 0,
     why: "The club is £50, and she will pay half: £25."},
    {q: "When are the lessons?", opts: ["on Wednesday afternoons", "on Wednesday evenings", "on Saturday mornings"], a: 1,
     why: "\"On Wednesday evenings, from six to eight.\""},
    {q: "Who will take the girl to the club?", opts: ["her dad", "her uncle", "her friend's mother"], a: 2,
     why: "\"Lily's mum can take us.\" Her dad works late on Wednesdays."},
    {q: "What will the girl use to take photos at first?", opts: ["her phone", "her uncle's camera", "a new camera"], a: 0,
     why: "\"You can use your phone at first.\" Her uncle's camera is for LATER."},
  ]},

'listening-3-4': {
  inst: "For each question, listen and choose the correct answer: A, B or C. You hear the conversation twice.",
  s: [
    ["G", "How was the concert last night, Leo?"],
    ["B", "Amazing! The band played for nearly three hours."],
    ["G", "Three hours? Weren't you tired?"],
    ["B", "A bit. We had to stand the whole time because there weren't any seats. But the music was brilliant."],
    ["G", "Who did you go with? Your brother?"],
    ["B", "He wanted to come, but he had exams. I went with my cousin, Mia."],
    ["G", "Did you buy anything?"],
    ["B", "I wanted a T-shirt, but they were thirty pounds! So I just bought a poster. It's on my bedroom wall now."],
    ["G", "How did you get home? It finished really late."],
    ["B", "Mia's dad picked us up in his car. There were no buses after eleven."],
    ["G", "I'm so jealous. I'd love to see them."],
    ["B", "They're playing here again in March. Let's go together!"],
  ],
  items: [
    {q: "What was the problem at the concert?", opts: ["It was very short.", "There was nowhere to sit.", "The music was too loud."], a: 1,
     why: "\"We had to stand the whole time because there weren't any seats.\""},
    {q: "Who did Leo go to the concert with?", opts: ["his cousin", "his brother", "a friend from school"], a: 0,
     why: "\"I went with my cousin, Mia.\" His brother had exams."},
    {q: "What did Leo buy?", opts: ["a T-shirt", "a poster", "a CD"], a: 1,
     why: "\"I just bought a poster.\" The T-shirts were too expensive."},
    {q: "How did Leo get home?", opts: ["by bus", "on foot", "by car"], a: 2,
     why: "\"Mia's dad picked us up in his car.\" There were no buses."},
    {q: "When is the band playing again?", opts: ["in March", "next week", "in the summer"], a: 0,
     why: "\"They're playing here again in March.\""},
  ]},

'listening-3-5': {
  inst: "For each question, listen and choose the correct answer: A, B or C. You hear the conversation twice.",
  s: [
    ["B", "I heard you moved house, Sara. Do you like your new flat?"],
    ["G", "Yes, I love it. It's much bigger than our old one. I've got my own bedroom now. I don't have to share with my sister."],
    ["B", "That's great! Where is it?"],
    ["G", "It's near the river, next to the new sports centre."],
    ["B", "Is it far from school?"],
    ["G", "It's further than before. I used to walk, but now I take the bus. It takes twenty minutes."],
    ["B", "What's the best thing about it?"],
    ["G", "The view! From my window I can see the whole city. At night it's beautiful."],
    ["B", "Is there anything you don't like?"],
    ["G", "Well, the neighbours have a dog that barks every morning. It wakes me up at six!"],
    ["B", "Oh no. Are you having a party there?"],
    ["G", "Yes, next Saturday. Can you come?"],
    ["B", "Sure. I'll bring some music."],
  ],
  items: [
    {q: "What is better about Sara's new flat?", opts: ["She has a room of her own.", "It has a garden.", "It is near her school."], a: 0,
     why: "\"I've got my own bedroom now.\" It is FURTHER from school (not C)."},
    {q: "Where is the flat?", opts: ["next to her school", "near a sports centre", "in the city centre"], a: 1,
     why: "\"Next to the new sports centre.\""},
    {q: "How does Sara get to school now?", opts: ["on foot", "by bike", "by bus"], a: 2,
     why: "\"I used to walk, but now I take the bus.\""},
    {q: "What does Sara like most about her flat?", opts: ["her bedroom", "the neighbours", "the view"], a: 2,
     why: "\"What's the best thing?\" \"The view!\""},
    {q: "What problem does Sara have?", opts: ["Her neighbours are noisy at night.", "A dog wakes her up early.", "Her sister is angry with her."], a: 1,
     why: "\"A dog that barks every morning. It wakes me up at six!\""},
  ]},

'listening-4': {
  inst: "For each question, listen and choose the correct answer: A, B or C. You hear each recording twice.",
  items: [
    {q: "You will hear a woman talking about a restaurant. What does she like most about it?", s: [
       ["W", "My favourite restaurant is a little Italian place near my office. The food is good, but you can find good pasta anywhere, and it isn't cheap. What I really love are the waiters. They remember my name and they always make me laugh. It feels like home."],
     ], opts: ["the food", "the staff", "the prices"], a: 1,
     why: "Waiters are the staff: \"What I really love are the waiters.\" It \"isn't cheap\" (not C)."},
    {q: "You will hear a boy talking to a friend. Why is he unhappy?", s: [
       ["B", "I can't believe it. I passed my maths test, my best mark ever, and I was so excited about the school trip to London. But Mum says I have to stay at home, because Grandma's visiting that weekend."],
       ["G", "Oh no, that's a shame."],
     ], opts: ["He failed a test.", "He lost his phone.", "He can't go on a trip."], a: 2,
     why: "\"I have to stay at home\" – he can't go on the trip. He PASSED his test."},
    {q: "You will hear an announcement at a train station. What should passengers do?", s: [
       ["M", "Attention, please. The ten fifteen train to Manchester will now leave from platform six, not platform two. Your tickets are still valid. Please go to platform six now. The train is on time."],
     ], opts: ["wait for the next train", "go to a different platform", "buy a new ticket"], a: 1,
     why: "\"Please go to platform six now.\" The train is on time and tickets are still OK."},
    {q: "You will hear a girl talking about her weekend. What did she do?", s: [
       ["G", "My friends went to a birthday party on Saturday, and on Sunday they went shopping in town. I really wanted to go, but I had a terrible cold, so I spent the whole weekend in bed watching films."],
     ], opts: ["She went to a party.", "She went shopping.", "She stayed at home."], a: 2,
     why: "She \"spent the whole weekend in bed\". Her FRIENDS went to the party and shopping."},
    {q: "You will hear a man leaving a message. Why is he calling?", s: [
       ["M", "Hi, Jane, it's Pete. About our meeting tomorrow. I can still come, but I've got a doctor's appointment at ten. Could we meet at twelve instead? I know where your office is. Call me back. Thanks."],
     ], opts: ["to change the time of a meeting", "to cancel a meeting", "to ask for directions"], a: 0,
     why: "\"Could we meet at twelve instead?\" He \"can still come\" (not B) and knows where the office is (not C)."},
  ]},

'listening-4-2': {
  inst: "For each question, listen and choose the correct answer: A, B or C. You hear each recording twice.",
  items: [
    {q: "You will hear a girl talking about a book. What does she think of it?", s: [
       ["G", "Everyone said this book was really sad, but I didn't cry once! It's quite long, but I didn't notice, because I couldn't stop reading. Every chapter ends with something surprising. I read it in two days."],
     ], opts: ["It's too long.", "It's exciting.", "It's sad."], a: 1,
     why: "\"I couldn't stop reading. Every chapter ends with something surprising.\" – it's exciting."},
    {q: "You will hear two friends talking. What are they going to do?", s: [
       ["B", "It's raining, so we can't play tennis."],
       ["G", "Shall we go to the cinema, then?"],
       ["B", "I haven't got any money. Let's go to my house and watch something there."],
       ["G", "OK, good idea."],
     ], opts: ["watch a film at home", "play tennis", "go to the cinema"], a: 0,
     why: "\"Let's go to my house and watch something there.\" \"OK.\""},
    {q: "You will hear a teacher talking to her class. What is she talking about?", s: [
       ["W", "OK, everyone, listen. Next Tuesday, bring two pencils, a rubber and a ruler. You'll have one hour, and you can't use dictionaries. Don't worry. It's only on the things we've studied this term, so revise chapters three to six."],
     ], opts: ["homework", "a school trip", "an exam"], a: 2,
     why: "One hour, no dictionaries, revise chapters – it's an exam."},
    {q: "You will hear a man talking about his job. What is his job?", s: [
       ["M", "I start work very early, at five o'clock. First I collect the eggs and look after the cows. Then I drive the vegetables to the market in town. Restaurants buy them from me. It's hard work, but I love being outside."],
     ], opts: ["a cook", "a waiter", "a farmer"], a: 2,
     why: "Eggs, cows and vegetables – he is a farmer. Restaurants BUY from him."},
    {q: "You will hear a woman in a shop. What does she want?", s: [
       ["W", "Hello. I bought this jumper here last week as a present for my son, but it's too small. Do you have it in a large? He really likes the colour, so I don't want my money back."],
     ], opts: ["her money back", "a present for her son", "a different size"], a: 2,
     why: "\"It's too small. Do you have it in a large?\" She doesn't want her money back."},
  ]},

'listening-4-3': {
  inst: "For each question, listen and choose the correct answer: A, B or C. You hear each recording twice.",
  items: [
    {q: "You will hear a boy talking about his holiday. How did he feel?", s: [
       ["B", "We spent two weeks at my uncle's farm. There was no internet, no TV, nothing to do. My sister loved feeding the animals, but I just sat around waiting to go home."],
     ], opts: ["bored", "excited", "tired"], a: 0,
     why: "\"Nothing to do … I just sat around waiting to go home.\" – he was bored."},
    {q: "You will hear a woman on the radio. What is she talking about?", s: [
       ["W", "And if you're driving into the city this morning, be careful. There's been an accident on North Road, so it's very slow. The bridge is clear, and the buses are running on time."],
     ], opts: ["the weather", "traffic", "sport"], a: 1,
     why: "Driving, an accident, slow roads, buses – she is talking about traffic."},
    {q: "You will hear a girl talking to her mother. What does she want?", s: [
       ["G", "Mum, can I stay at Jess's house until ten tonight? We're making a video for our school project. Her dad will drive me home, so you don't need to come and get me."],
     ], opts: ["some money", "a lift home", "to stay out late"], a: 2,
     why: "\"Can I stay at Jess's house until ten tonight?\" Jess's dad will drive her (not B)."},
    {q: "You will hear a man talking about a café. Why does he go there?", s: [
       ["M", "The coffee there is nothing special, and it's more expensive than other places. But I go every morning because there's no music and nobody talks loudly. I can read my newspaper in peace."],
     ], opts: ["It's quiet.", "It's cheap.", "The coffee is good."], a: 0,
     why: "\"No music … nobody talks loudly … in peace.\" – it's quiet."},
    {q: "You will hear two friends talking about a party. What was the problem?", s: [
       ["G", "How was Sam's party?"],
       ["B", "The food was great and the DJ was brilliant. But the party was in his garden, and it was so small that people had to stand in the kitchen."],
     ], opts: ["the food", "the music", "the place"], a: 2,
     why: "The garden was too small – the problem was the place. The food and DJ were great."},
  ]},

'listening-4-4': {
  inst: "For each question, listen and choose the correct answer: A, B or C. You hear each recording twice.",
  items: [
    {q: "You will hear a girl talking about her new teacher. What does she say about him?", s: [
       ["G", "Our new English teacher, Mr Hart, isn't young. He's nearly sixty. He's not strict at all, but we all listen, because he tells the best jokes. Everyone laughs in his lessons."],
     ], opts: ["He's strict.", "He's funny.", "He's young."], a: 1,
     why: "\"He tells the best jokes. Everyone laughs.\" He is NOT strict and NOT young."},
    {q: "You will hear an announcement in a shopping centre. Why has it been made?", s: [
       ["W", "Attention, shoppers. We have a little boy called Max at the information desk. He's four years old and he's wearing a red coat. If you are Max's parents, please come to the information desk on the ground floor."],
     ], opts: ["A child is lost.", "The shops are closing.", "There is a sale."], a: 0,
     why: "A little boy is at the desk and they are looking for his parents – he is lost."},
    {q: "You will hear a man talking on the phone. Where is he?", s: [
       ["M", "Hi, it's me. I'm standing in front of the fruit. They haven't got any green apples. Shall I get red ones? And do we need milk? I'm going to the checkout now."],
     ], opts: ["at home", "at work", "in a shop"], a: 2,
     why: "Fruit, apples, milk, the checkout – he is in a shop."},
    {q: "You will hear a boy talking about a sport. Why does he like it?", s: [
       ["B", "I'm not very good at basketball. I usually miss the basket! And I do lots of other things to stay fit. But I love it, because all my best friends play in the same team, and we always have fun."],
     ], opts: ["He's good at it.", "He plays it with friends.", "It keeps him fit."], a: 1,
     why: "\"All my best friends play in the same team.\" He is \"not very good\" (not A)."},
    {q: "You will hear a woman talking about a film. What kind of film is it?", s: [
       ["W", "I watched it with my hands over my eyes! There's an old house in the woods, strange noises at night, and something hiding in the basement. I didn't sleep well afterwards!"],
     ], opts: ["a comedy", "a horror film", "a love story"], a: 1,
     why: "Hands over her eyes, strange noises, she couldn't sleep – it's a horror film."},
  ]},

'listening-4-5': {
  inst: "For each question, listen and choose the correct answer: A, B or C. You hear each recording twice.",
  items: [
    {q: "You will hear a girl talking about her birthday. What was her best present?", s: [
       ["G", "I got lots of nice things: a book from my aunt and a new bike from my parents. But the best present was from my grandparents. Tickets to go to Paris with them in the spring!"],
     ], opts: ["a bike", "a trip", "a book"], a: 1,
     why: "\"The best present … tickets to go to Paris\" – a trip."},
    {q: "You will hear a man phoning a hotel. What does he want to do?", s: [
       ["M", "Hello. I've booked a room for this weekend. The name is Taylor. I'm afraid I'm ill and I can't travel, so I won't need the room. I'm sorry. Do I need to pay anything?"],
     ], opts: ["book a room", "cancel a room", "complain about a room"], a: 1,
     why: "\"I won't need the room\" – he wants to cancel it."},
    {q: "You will hear a boy talking about his science project. What is it about?", s: [
       ["B", "Every day I measure how much rain falls in my garden, and I check the temperature in the morning and in the evening. At the end of the month, I'm going to make a chart to show the changes."],
     ], opts: ["plants", "the weather", "animals"], a: 1,
     why: "Rain and temperature – the project is about the weather. The garden is only the place."},
    {q: "You will hear two friends talking. What are they doing?", s: [
       ["G", "Pass me the flour, please."],
       ["B", "Here you are. How many eggs?"],
       ["G", "Two. Then mix it all together and put it in the oven for half an hour."],
     ], opts: ["cooking", "cleaning", "shopping"], a: 0,
     why: "Flour, eggs, mix, oven – they are cooking (baking)."},
    {q: "You will hear a woman talking about her town. What does she say about it?", s: [
       ["W", "When I was a child, there was only one shop and a small school. Now there's a big shopping centre, three schools and even a cinema. I hardly recognise it!"],
     ], opts: ["It has changed a lot.", "It is very busy.", "It is very boring."], a: 0,
     why: "Then: one shop. Now: a shopping centre, three schools, a cinema. \"I hardly recognise it\" – it has changed a lot."},
  ]},

'listening-5': {
  inst: "For each question, choose the correct answer from the list A–H. You hear the conversation twice. You will not use three of the letters. What did each person do at the school fair?",
  bank: ["cakes", "games", "music", "tickets", "photos", "drinks", "books", "face painting"],
  s: [
    ["B", "The school fair was great yesterday. You organised it all!"],
    ["G", "Thanks! Everyone helped. Anna was going to sell cakes, but she forgot her apron, so she did the face painting instead. She was brilliant."],
    ["B", "Who sold the cakes, then?"],
    ["G", "Ben. I think he ate half of them!"],
    ["B", "And Chris? I saw him near the music."],
    ["G", "He wanted to be the DJ, but the teachers did that. So he took photos of everything for the school website."],
    ["B", "What about Dina?"],
    ["G", "She was at the door, selling tickets. She's very good with money."],
    ["B", "And Eric? Was he running the games?"],
    ["G", "He helped to set up the games in the morning, but in the afternoon he sold drinks. It was so hot that we needed more people there."],
  ],
  items: [
    {q: "Anna", a: 7,
     why: "Anna was going to sell cakes, \"so she did the face painting instead\"."},
    {q: "Ben", a: 0,
     why: "\"Who sold the cakes?\" \"Ben.\""},
    {q: "Chris", a: 4,
     why: "He wanted to be the DJ, \"so he took photos of everything\"."},
    {q: "Dina", a: 3,
     why: "\"She was at the door, selling tickets.\""},
    {q: "Eric", a: 5,
     why: "He set up the games in the morning, but \"in the afternoon he sold drinks\"."},
  ]},

'listening-5-2': {
  inst: "For each question, choose the correct answer from the list A–H. You hear the conversation twice. You will not use three of the letters. What is each person's favourite sport?",
  bank: ["basketball", "cycling", "dancing", "football", "golf", "running", "swimming", "tennis"],
  s: [
    ["B", "You're making the class sports poster, aren't you? What does everyone like?"],
    ["G", "Well, Grace used to love swimming, but now she's in the basketball team. That's all she talks about."],
    ["B", "Harry likes football, doesn't he?"],
    ["G", "He watches it on TV, but he isn't very good at playing it. He goes running every morning. He's training for a race."],
    ["B", "And Isla?"],
    ["G", "Dancing! She has lessons three times a week."],
    ["B", "What about Jack? I've seen him with a tennis racket."],
    ["G", "That's his brother's. Jack prefers cycling. He cycles to school every day."],
    ["B", "And Kemal?"],
    ["G", "Kemal's dad taught him golf. He's really good. He's better than his dad now!"],
  ],
  items: [
    {q: "Grace", a: 0,
     why: "She USED TO love swimming, \"but now she's in the basketball team\"."},
    {q: "Harry", a: 5,
     why: "He watches football, but \"he goes running every morning\"."},
    {q: "Isla", a: 2,
     why: "\"Dancing! She has lessons three times a week.\""},
    {q: "Jack", a: 1,
     why: "The racket is his brother's. \"Jack prefers cycling.\""},
    {q: "Kemal", a: 4,
     why: "\"Kemal's dad taught him golf.\""},
  ]},

'listening-5-3': {
  inst: "For each question, choose the correct answer from the list A–H. You hear the conversation twice. You will not use three of the letters. What will Lucy's family do on each day of the holiday?",
  bank: ["the beach", "the cinema", "a museum", "shopping", "the zoo", "the swimming pool", "a picnic", "bowling"],
  s: [
    ["W", "Lucy, let's plan the holiday week. Your cousins are coming on Monday."],
    ["G", "Can we take them to the zoo on Monday?"],
    ["W", "The zoo is closed on Mondays. Let's go to the museum. They love dinosaurs."],
    ["G", "OK. And on Tuesday?"],
    ["W", "It's going to be hot on Tuesday, so let's go to the beach."],
    ["G", "Great! Can we go shopping on Wednesday? I need new trainers."],
    ["W", "I'm working on Wednesday, so Dad will take you all to the swimming pool. We can go shopping on Thursday."],
    ["G", "Fine. And on Friday? Can we have a picnic?"],
    ["W", "Your cousins want to go bowling on Friday. We can have a picnic next week."],
  ],
  items: [
    {q: "Monday", a: 2,
     why: "The zoo is closed on Mondays, so: \"Let's go to the museum.\""},
    {q: "Tuesday", a: 0,
     why: "\"It's going to be hot on Tuesday, so let's go to the beach.\""},
    {q: "Wednesday", a: 5,
     why: "\"Dad will take you all to the swimming pool.\""},
    {q: "Thursday", a: 3,
     why: "\"We can go shopping on Thursday.\""},
    {q: "Friday", a: 7,
     why: "\"Your cousins want to go bowling on Friday.\" The picnic is NEXT week."},
  ]},

'listening-5-4': {
  inst: "For each question, choose the correct answer from the list A–H. You hear the conversation twice. You will not use three of the letters. What present did the boy buy for each person?",
  bank: ["a book", "a camera", "a computer game", "headphones", "a jacket", "a plant", "a watch", "a wallet"],
  s: [
    ["G", "Have you bought all your presents yet?"],
    ["B", "Almost. I got Mum a plant for the kitchen. She wanted a book, but she's got so many already."],
    ["G", "And your dad?"],
    ["B", "He needs a new wallet. His old one is falling apart, so I found him a nice leather one."],
    ["G", "What about your grandpa?"],
    ["B", "I wanted to buy him a camera, but it was too expensive. So I got him a watch with big numbers. His eyes aren't very good."],
    ["G", "That's kind. And Aunt Rosa?"],
    ["B", "She loves music, so I bought her some headphones."],
    ["G", "And your sister, Lily?"],
    ["B", "She asked for a jacket, but Mum's buying that. So I got her a computer game."],
  ],
  items: [
    {q: "Mum", a: 5,
     why: "\"I got Mum a plant.\" She wanted a book, but she has too many."},
    {q: "Dad", a: 7,
     why: "\"He needs a new wallet … I found him a nice leather one.\""},
    {q: "Grandpa", a: 6,
     why: "The camera was too expensive, \"so I got him a watch\"."},
    {q: "Aunt Rosa", a: 3,
     why: "\"I bought her some headphones.\""},
    {q: "Lily", a: 2,
     why: "Mum is buying the jacket. \"So I got her a computer game.\""},
  ]},

'listening-5-5': {
  inst: "For each question, choose the correct answer from the list A–H. You hear the conversation twice. You will not use three of the letters. Where did each person go in the summer holidays?",
  bank: ["Australia", "Canada", "Egypt", "France", "Greece", "Japan", "Mexico", "Spain"],
  s: [
    ["B", "So where did everyone go in the summer holidays?"],
    ["G", "Max went to Spain again. His grandparents live there."],
    ["B", "I thought he went to France."],
    ["G", "That was last year. Nora went somewhere really hot: Egypt. She saw the pyramids!"],
    ["B", "Lucky her! What about Oscar?"],
    ["G", "He wanted to go to Japan, but the flights were too expensive, so his family went to Greece. They stayed on an island."],
    ["B", "And Pia?"],
    ["G", "Pia went to Canada to visit her aunt. They went walking in the mountains."],
    ["B", "And Rami?"],
    ["G", "He was the luckiest. He went all the way to Australia and saw kangaroos."],
  ],
  items: [
    {q: "Max", a: 7,
     why: "\"Max went to Spain again.\" France was LAST year."},
    {q: "Nora", a: 2,
     why: "\"Nora went somewhere really hot: Egypt.\""},
    {q: "Oscar", a: 4,
     why: "Japan was too expensive, \"so his family went to Greece\"."},
    {q: "Pia", a: 1,
     why: "\"Pia went to Canada to visit her aunt.\""},
    {q: "Rami", a: 0,
     why: "\"He went all the way to Australia.\""},
  ]},

});
