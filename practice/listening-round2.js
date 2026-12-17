// KET Smart – Listening practice, bank 2 (original material, A2 Key 2020 format).
// Bank 2 is used in round 2 (and rounds 4, 6 …). Same format as practice/listening.js.
// Recordings: audio/listening/*.mp3, made from these scripts by tools/make_listening_audio.py.
//   s: the script, one line per turn: ['W', 'text'] – W woman · M man · G girl · B boy
//   img (Part 1): the pictures for the options, pictures/l1-SET-QUESTION-a.svg, -b.svg, -c.svg
//   bank (Part 5): the list A–H; each answer (a) is the number of a word in the bank, counting from 0
// Keys: 'listening-1-6' is set 1 of bank 2 for Listening Part 1, … 'listening-1-10' is set 5.
window.KET_PRACTICE = window.KET_PRACTICE || {};
Object.assign(window.KET_PRACTICE, {

// ───────────── Listening Part 1: five short conversations, choose the picture ─────────────

'listening-1-6': {
  img: 'l1-6', // pictures/l1-6-QUESTION-a|b|c.svg
  inst: "For each question, listen and choose the correct picture: A, B or C. Press Play – you hear each recording twice.",
  items: [
    {q: "What time does the swimming lesson start?", s: [
       ["B", "Mum, is my swimming lesson at a quarter past four today?"],
       ["W", "Not any more. They changed the time. It starts at half past four now."],
       ["B", "So it finishes at five?"],
       ["W", "No, it's an hour long. It finishes at half past five."],
     ], opts: ["🕓 4:15", "🕟 4:30", "🕔 5:00"], a: 1,
     why: "\"It starts at half past four now.\" A quarter past four was the old time."},
    {q: "What was the weather like on the girl's holiday?", s: [
       ["M", "How was your holiday by the sea? Was it sunny?"],
       ["G", "I wanted sun, but it rained almost every day!"],
       ["M", "Oh no. Was it windy too?"],
       ["G", "No, not at all. Just wet."],
     ], opts: ["☀️ sunny", "🌧️ rainy", "💨 windy"], a: 1,
     why: "\"It rained almost every day.\" She wanted sun, and it wasn't windy."},
    {q: "How much did the boy pay for his football?", s: [
       ["G", "Is that a new football? How much was it?"],
       ["B", "It was fifteen pounds in the shop, but I had a voucher for three pounds off."],
       ["G", "So you paid twelve?"],
       ["B", "That's right. My old one was only eight pounds, and it broke after a week."],
     ], opts: ["£8", "£12", "£15"], a: 1,
     why: "£15 minus £3 = £12: \"So you paid twelve?\" \"That's right.\""},
    {q: "What did the girl get for her birthday from her aunt?", s: [
       ["B", "Did you get any nice presents?"],
       ["G", "Yes! My aunt gave me a watch. It's really pretty."],
       ["B", "I thought she always gives you books."],
       ["G", "She usually does. The headphones were from my brother."],
     ], opts: ["⌚ a watch", "📕 a book", "🎧 headphones"], a: 0,
     why: "\"My aunt gave me a watch.\" She USUALLY gives books, and the headphones were from her brother."},
    {q: "Which floor is the dentist on?", s: [
       ["W", "Excuse me, is the dentist on the second floor?"],
       ["M", "No, that's the doctor. The dentist is on the fifth floor."],
       ["W", "Thanks. Is the lift working?"],
       ["M", "Yes, but it only goes to the third floor today, so you'll have to walk after that."],
     ], opts: ["2", "3", "5"], a: 2,
     why: "\"The dentist is on the fifth floor.\" The doctor is on the second, and the lift goes to the third."},
  ]},

'listening-1-7': {
  img: 'l1-7', // pictures/l1-7-QUESTION-a|b|c.svg
  inst: "For each question, listen and choose the correct picture: A, B or C. Press Play – you hear each recording twice.",
  items: [
    {q: "When is Sara's party?", s: [
       ["B", "Is Sara's party on the twelfth of June?"],
       ["G", "That's her birthday, but it's on a Wednesday, so the party is on Saturday, the fourteenth."],
       ["B", "Oh, I thought it was the twenty-first."],
       ["G", "No, that's when she goes on holiday."],
     ], opts: ["📅 12th June", "📅 14th June", "📅 21st June"], a: 1,
     why: "\"The party is on Saturday, the fourteenth.\" The 12th is her birthday; the 21st is her holiday."},
    {q: "What will the boy have for lunch?", s: [
       ["W", "What would you like for lunch? There's some salad in the fridge."],
       ["B", "Can I have pizza?"],
       ["W", "You had pizza yesterday. What about some soup? It's cold today."],
       ["B", "OK, soup's fine."],
     ], opts: ["🍕 pizza", "🥗 salad", "🍲 soup"], a: 2,
     why: "\"What about some soup?\" \"OK, soup's fine.\""},
    {q: "How will the girl get to the cinema?", s: [
       ["G", "Dad, can you drive me to the cinema?"],
       ["M", "Sorry, Mum's got the car today. Why don't you ride your bike?"],
       ["G", "It's got a flat tyre. I'll just get the bus."],
       ["M", "Good idea. There's one every ten minutes."],
     ], opts: ["🚗 by car", "🚲 by bike", "🚌 by bus"], a: 2,
     why: "\"I'll just get the bus.\" Mum has the car, and the bike has a flat tyre."},
    {q: "What time does the shop close today?", s: [
       ["W", "Excuse me, what time do you close?"],
       ["M", "Usually at half past six, but today's a holiday, so we close at half past five."],
       ["W", "Oh, so I've only got twenty minutes."],
       ["M", "That's right. And tomorrow we close at six."],
     ], opts: ["🕠 5:30", "🕕 6:00", "🕡 6:30"], a: 0,
     why: "\"Today … we close at half past five.\" Half past six is the usual time."},
    {q: "Which T-shirt does the boy buy?", s: [
       ["W", "Do you like this T-shirt with the star on it?"],
       ["B", "It's OK. But I prefer the one with stripes."],
       ["W", "Not the plain white one? It's cheaper."],
       ["B", "No, I've got lots of white ones. I'll take the stripes."],
     ], opts: ["⭐ with a star", "〰️ with stripes", "⬜ plain white"], a: 1,
     why: "\"I'll take the stripes.\""},
  ]},

'listening-1-8': {
  img: 'l1-8', // pictures/l1-8-QUESTION-a|b|c.svg
  inst: "For each question, listen and choose the correct picture: A, B or C. Press Play – you hear each recording twice.",
  items: [
    {q: "How many tickets does the woman buy?", s: [
       ["W", "Can I have tickets for the concert on Friday, please?"],
       ["M", "How many?"],
       ["W", "There are four of us, but my son has already got one. So three, please."],
       ["M", "Three tickets. That's forty-five pounds."],
     ], opts: ["2", "3", "4"], a: 1,
     why: "There are four people, but one already has a ticket: \"So three, please.\""},
    {q: "What sport does the girl's brother do?", s: [
       ["B", "Does your brother still play tennis?"],
       ["G", "No, he stopped last year. Now he goes running every morning."],
       ["B", "And you? Do you still go swimming?"],
       ["G", "Yes, twice a week."],
     ], opts: ["🎾 tennis", "🏃 running", "🏊 swimming"], a: 1,
     why: "\"Now he goes running.\" He stopped tennis, and SHE goes swimming."},
    {q: "What has the man forgotten?", s: [
       ["W", "Have you got everything? Your phone?"],
       ["M", "Yes, it's in my pocket. And I've got my glasses."],
       ["W", "Look outside – it's raining."],
       ["M", "Oh no, my umbrella! It's still in the car."],
     ], opts: ["📱 his phone", "👓 his glasses", "☂️ his umbrella"], a: 2,
     why: "\"My umbrella! It's still in the car.\" He has his phone and glasses."},
    {q: "How much is the chocolate cake?", s: [
       ["G", "How much is the chocolate cake?"],
       ["M", "A small one is three pounds fifty."],
       ["G", "And the big one?"],
       ["M", "The big one is five pounds. The lemon cake is four fifty."],
       ["G", "I'll have the big chocolate one, please."],
     ], opts: ["£3.50", "£4.50", "£5.00"], a: 2,
     why: "She buys \"the big chocolate one\", which is five pounds. £4.50 is the lemon cake."},
    {q: "What's the weather like now?", s: [
       ["B", "Is it still snowing?"],
       ["W", "No, it stopped an hour ago. The sun's out now."],
       ["B", "Great! Can I go to the park?"],
       ["W", "Yes, but take your gloves. It's still cold."],
     ], opts: ["❄️ snowy", "🌧️ rainy", "☀️ sunny"], a: 2,
     why: "\"It stopped an hour ago. The sun's out now.\""},
  ]},

'listening-1-9': {
  img: 'l1-9', // pictures/l1-9-QUESTION-a|b|c.svg
  inst: "For each question, listen and choose the correct picture: A, B or C. Press Play – you hear each recording twice.",
  items: [
    {q: "What time does the train to London leave?", s: [
       ["W", "Excuse me, when's the next train to London?"],
       ["M", "There was one at a quarter to eight, but you've missed it. The next one's at a quarter past eight."],
       ["W", "Is that a fast train?"],
       ["M", "No. The fast train is at a quarter to nine, but it's more expensive."],
       ["W", "I'll get the next one, then."],
     ], opts: ["7:45", "8:15", "8:45"], a: 1,
     why: "She gets \"the next one\" – a quarter past eight. 7.45 has gone, and 8.45 is the fast, expensive one."},
    {q: "What does the girl buy at the shop?", s: [
       ["W", "Did you get the bread?"],
       ["G", "They didn't have any, sorry. But I got the eggs."],
       ["W", "And milk?"],
       ["G", "You said we have milk at home."],
     ], opts: ["🥚 eggs", "🥛 milk", "🍞 bread"], a: 0,
     why: "\"I got the eggs.\" There was no bread, and they have milk at home."},
    {q: "Which hat does the man buy?", s: [
       ["W", "This warm woolly hat is nice for winter."],
       ["M", "I'm going to Spain in August. I need something for the sun."],
       ["W", "Then what about this cap?"],
       ["M", "Hmm, I want something bigger. I'll take this sun hat."],
     ], opts: ["🧢 a cap", "🧶 a woolly hat", "👒 a sun hat"], a: 2,
     why: "\"I'll take this sun hat.\" The cap isn't big enough."},
    {q: "How much is a bus ticket for a child?", s: [
       ["G", "A ticket to the city centre, please."],
       ["M", "For an adult it's two pounds fifty. How old are you?"],
       ["G", "I'm twelve."],
       ["M", "Then it's one pound twenty."],
     ], opts: ["£1.20", "£2.10", "£2.50"], a: 0,
     why: "\"Then it's one pound twenty.\" £2.50 is for an adult."},
    {q: "Which room is the English class in today?", s: [
       ["B", "Is our English class in room twelve?"],
       ["G", "Not today. They're painting room twelve. We're in room twenty-one."],
       ["B", "Twenty or twenty-one?"],
       ["G", "Twenty-one. Room twenty is the music room."],
     ], opts: ["12", "20", "21"], a: 2,
     why: "\"We're in room twenty-one.\""},
  ]},

'listening-1-10': {
  img: 'l1-10', // pictures/l1-10-QUESTION-a|b|c.svg
  inst: "For each question, listen and choose the correct picture: A, B or C. Press Play – you hear each recording twice.",
  items: [
    {q: "When does the school holiday start?", s: [
       ["G", "When do we finish school? Is it the third of July?"],
       ["M", "That's the sports day. The holiday starts on the seventeenth."],
       ["G", "My friend said the tenth."],
       ["M", "No, the tenth is the school trip. The seventeenth is the last day."],
     ], opts: ["📅 3rd July", "📅 10th July", "📅 17th July"], a: 2,
     why: "\"The holiday starts on the seventeenth.\""},
    {q: "What does the girl want to drink?", s: [
       ["W", "Would you like some orange juice?"],
       ["G", "No, thanks. It's too sweet for me."],
       ["W", "A cup of tea, then?"],
       ["G", "Just a glass of water, please. I'm really thirsty."],
     ], opts: ["🍵 tea", "🧃 orange juice", "💧 water"], a: 2,
     why: "\"Just a glass of water, please.\""},
    {q: "What time will the friends meet?", s: [
       ["B", "Shall we meet at two o'clock?"],
       ["G", "I have a piano lesson until two. Can we say three?"],
       ["B", "That's a bit late. What about half past two?"],
       ["G", "OK, half past two is fine."],
     ], opts: ["🕑 2:00", "🕝 2:30", "🕒 3:00"], a: 1,
     why: "\"OK, half past two is fine.\""},
    {q: "Which instrument does the boy play?", s: [
       ["G", "Do you play the guitar? I saw one in your room."],
       ["B", "That's my sister's. I play the drums."],
       ["G", "Really? I thought you played the piano."],
       ["B", "I stopped when I was eight. It was too difficult."],
     ], opts: ["🎸 the guitar", "🎹 the piano", "🥁 the drums"], a: 2,
     why: "\"I play the drums.\" The guitar is his sister's, and he stopped the piano."},
    {q: "How long is the walk?", s: [
       ["M", "Is this the walk to the lake? It says fifteen kilometres."],
       ["W", "That's the long way. There's a shorter path – it's only eight kilometres."],
       ["M", "And the one to the village?"],
       ["W", "That's five. But we want to see the lake, so let's do the short path."],
     ], opts: ["5 km", "8 km", "15 km"], a: 1,
     why: "They take the shorter path to the lake: \"it's only eight kilometres\"."},
  ]},

// ───────────── Listening Part 2: a monologue, complete the notes ─────────────

'listening-2-6': {
  inst: "For each question, listen and write the missing information. Write ONE word, or a number, or a date or a time. You hear the recording twice.",
  texts: [
    {h: "Riverside Art Club", b: "Meets on: [1]\nPlace: Room [2], Riverside Centre\nCost for each class: £[3]\nThis month, students will draw: [4]\nTeacher's name: Anna [5]"},
  ],
  s: [
    ["W", "Hi everyone, and welcome to Riverside Art Club. We meet every Thursday after school. On Tuesdays the room is used by the chess club."],
    ["W", "We're in room fourteen, on the first floor of the Riverside Centre. Room forty is the big hall – that's not us!"],
    ["W", "Each class costs six pounds. That includes paper and paints, so you don't need to bring anything."],
    ["W", "Last month we painted the sea. This month we're going to draw animals. We'll visit the city farm to see them."],
    ["W", "I'm your teacher, Anna Blake. That's B, L, A, K, E. If you have any questions, you can find me in the office."],
  ],
  items: [
    {q: "Gap 1", a: ["Thursday", "Thursdays"],
     why: "\"We meet every Thursday.\" Tuesday is the chess club."},
    {q: "Gap 2", a: ["14", "fourteen"],
     why: "\"Room fourteen.\" Room forty is the big hall."},
    {q: "Gap 3", a: ["6", "six", "6.00", "6.00 pounds"],
     why: "\"Each class costs six pounds.\""},
    {q: "Gap 4", a: ["animals", "animal"],
     why: "\"This month we're going to draw animals.\" The sea was LAST month."},
    {q: "Gap 5", a: ["Blake"],
     why: "The name is spelled: B-L-A-K-E."},
  ]},

'listening-2-7': {
  inst: "For each question, listen and write the missing information. Write ONE word, or a number, or a date or a time. You hear the recording twice.",
  texts: [
    {h: "Green Hill Farm: open day", b: "Date: Saturday [1] May\nOpen from 10 am to [2] pm\nChildren can ride a: [3]\nCafé sells: home-made [4]\nCar park is next to the: [5]"},
  ],
  s: [
    ["M", "Hello, and thanks for calling Green Hill Farm. Our open day this year is on Saturday the twenty-second of May. It was going to be the fifteenth, but we had to change it."],
    ["M", "We're open from ten in the morning until four in the afternoon."],
    ["M", "You can feed the sheep and see the baby goats. Children can also ride a pony – but please book this when you arrive, because it's very popular."],
    ["M", "Our café sells sandwiches and home-made ice cream. It's made with milk from our own cows!"],
    ["M", "Please don't park on the road. Our car park is next to the river, about two hundred metres from the farm."],
  ],
  items: [
    {q: "Gap 1", a: ["22", "22nd", "twenty-second", "twenty second"],
     why: "\"The twenty-second of May.\" The 15th was the old date."},
    {q: "Gap 2", a: ["4", "four", "4.00", "4:00"],
     why: "\"Until four in the afternoon.\""},
    {q: "Gap 3", a: ["pony", "horse"],
     why: "\"Children can also ride a pony.\""},
    {q: "Gap 4", a: ["ice cream", "ice-cream", "icecream"],
     why: "\"Home-made ice cream.\" The sandwiches are not called home-made."},
    {q: "Gap 5", a: ["river"],
     why: "\"Our car park is next to the river.\""},
  ]},

'listening-2-8': {
  inst: "For each question, listen and write the missing information. Write ONE word, or a number, or a date or a time. You hear the recording twice.",
  texts: [
    {h: "School camping trip", b: "Leave school at: [1] am\nNumber of nights: [2]\nSleep in: [3]\nMust bring: a [4]\nPhone the teacher, Mr [5], with questions"},
  ],
  s: [
    ["M", "Right, everyone, listen carefully. Here's the information about the camping trip. On Monday, the coach leaves school at a quarter to eight in the morning, so please arrive by half past seven."],
    ["M", "We'll stay for three nights and come back on Thursday afternoon."],
    ["M", "Last year we slept in tents, but this year we'll sleep in wooden cabins, so you don't need to bring a tent."],
    ["M", "You must bring a torch, because there are no lights on the paths at night. Food is provided."],
    ["M", "If your parents have any questions, they can call me, Mr Price. That's P, R, I, C, E."],
  ],
  items: [
    {q: "Gap 1", a: ["7.45", "7:45", "745", "quarter to eight", "a quarter to eight"],
     why: "\"Leaves school at a quarter to eight\" = 7.45. Arrive by 7.30, but the coach leaves at 7.45."},
    {q: "Gap 2", a: ["3", "three"],
     why: "\"We'll stay for three nights.\""},
    {q: "Gap 3", a: ["cabins", "cabin", "wooden cabins"],
     why: "\"This year we'll sleep in wooden cabins.\" Tents were LAST year."},
    {q: "Gap 4", a: ["torch", "flashlight"],
     why: "\"You must bring a torch.\""},
    {q: "Gap 5", a: ["Price"],
     why: "The name is spelled: P-R-I-C-E."},
  ]},

'listening-2-9': {
  inst: "For each question, listen and write the missing information. Write ONE word, or a number, or a date or a time. You hear the recording twice.",
  texts: [
    {h: "City Museum: dinosaur exhibition", b: "Opens on: [1] March\nTicket for children: £[2]\nMost popular thing to see: a dinosaur [3]\nOn Sundays: free [4] for children\nThe museum is closed on: [5]"},
  ],
  s: [
    ["W", "Welcome to City Museum. Our new dinosaur exhibition opens on the eighth of March and will be here until the end of June."],
    ["W", "Tickets cost ten pounds for adults and four pounds for children. Children under five come in free."],
    ["W", "The most popular part of the exhibition is a dinosaur egg that is seventy million years old. You can also see a dinosaur tooth as big as your hand."],
    ["W", "Every Sunday there are free drawing classes for children in the café."],
    ["W", "The museum is open every day except Mondays, from nine until five."],
  ],
  items: [
    {q: "Gap 1", a: ["8", "8th", "eighth"],
     why: "\"Opens on the eighth of March.\""},
    {q: "Gap 2", a: ["4", "four", "4.00"],
     why: "\"Four pounds for children.\" £10 is for adults."},
    {q: "Gap 3", a: ["egg", "an egg"],
     why: "\"The most popular part … is a dinosaur egg.\" The tooth is there too, but it is not the most popular."},
    {q: "Gap 4", a: ["drawing", "drawing classes", "classes"],
     why: "\"Free drawing classes for children.\""},
    {q: "Gap 5", a: ["Monday", "Mondays"],
     why: "\"Open every day except Mondays.\""},
  ]},

'listening-2-10': {
  inst: "For each question, listen and write the missing information. Write ONE word, or a number, or a date or a time. You hear the recording twice.",
  texts: [
    {h: "Summer job at Sunny Beach Café", b: "Job: helping in the [1]\nDays: Friday, Saturday and [2]\nPay: £[3] an hour\nYou need: a white [4]\nEmail the manager, Lucy [5]"},
  ],
  s: [
    ["W", "Hi, I'm Lucy, the manager of Sunny Beach Café. We're looking for a young person to help us this summer. The job is helping in the kitchen – you'll wash plates and prepare salads. You won't serve customers."],
    ["W", "You'll work on Fridays, Saturdays and Sundays, from ten until three."],
    ["W", "We pay nine pounds an hour, and you can have a free lunch every day."],
    ["W", "You'll need a white shirt. We'll give you an apron."],
    ["W", "If you're interested, email me. My name is Lucy Hamid. That's H, A, M, I, D."],
  ],
  items: [
    {q: "Gap 1", a: ["kitchen"],
     why: "\"The job is helping in the kitchen.\""},
    {q: "Gap 2", a: ["Sunday", "Sundays"],
     why: "\"Fridays, Saturdays and Sundays.\""},
    {q: "Gap 3", a: ["9", "nine", "9.00"],
     why: "\"We pay nine pounds an hour.\""},
    {q: "Gap 4", a: ["shirt"],
     why: "\"You'll need a white shirt.\" They give you the apron."},
    {q: "Gap 5", a: ["Hamid"],
     why: "The name is spelled: H-A-M-I-D."},
  ]},

// ───────────── Listening Part 3: a longer conversation, choose A, B or C ─────────────

'listening-3-6': {
  inst: "For each question, listen and choose the correct answer: A, B or C. You hear the conversation twice.",
  s: [
    ["G", "Hi Max. Did you go to the new climbing centre at the weekend?"],
    ["B", "Yes, on Saturday. I went with my cousin. My friend Leo wanted to come, but he was ill."],
    ["G", "Was it difficult?"],
    ["B", "The first wall was easy, but the second one was really high. I was scared at the top, but I didn't stop."],
    ["G", "Is it expensive?"],
    ["B", "It's twelve pounds for two hours. But students pay eight pounds on weekdays."],
    ["G", "That's good. Did you need special shoes?"],
    ["B", "Yes, but you can borrow them there. You just need to bring comfortable clothes."],
    ["G", "I'd love to try it. When are you going again?"],
    ["B", "Next Wednesday after school. Why don't you come?"],
    ["G", "I've got a guitar lesson on Wednesday. What about Friday?"],
    ["B", "OK, Friday's fine."],
  ],
  items: [
    {q: "Who did Max go climbing with?", opts: ["his friend", "his cousin", "his brother"], a: 1,
     why: "\"I went with my cousin.\" Leo was ill."},
    {q: "How did Max feel on the second wall?", opts: ["bored", "frightened", "tired"], a: 1,
     why: "\"I was scared at the top\" – scared = frightened."},
    {q: "How much does it cost for a student on a weekday?", opts: ["£8", "£10", "£12"], a: 0,
     why: "\"Students pay eight pounds on weekdays.\" £12 is the normal price."},
    {q: "What do you need to take?", opts: ["climbing shoes", "comfortable clothes", "a helmet"], a: 1,
     why: "\"You can borrow [shoes] there. You just need to bring comfortable clothes.\""},
    {q: "When will they go climbing together?", opts: ["on Wednesday", "on Friday", "on Saturday"], a: 1,
     why: "She has a lesson on Wednesday: \"What about Friday?\" \"OK.\""},
  ]},

'listening-3-7': {
  inst: "For each question, listen and choose the correct answer: A, B or C. You hear the conversation twice.",
  s: [
    ["W", "Hi Ollie. How was your first week at your new school?"],
    ["B", "Good, thanks, Mrs Grant. It's much bigger than my old school. There are nearly a thousand students!"],
    ["W", "Have you made any friends?"],
    ["B", "Yes, a boy called Sam. He sits next to me in maths. He showed me where everything is."],
    ["W", "That's nice. What's your favourite lesson?"],
    ["B", "I thought it would be sport, but it's actually history. The teacher tells us really interesting stories."],
    ["W", "And how do you get there?"],
    ["B", "Dad drives me in the morning, but I walk home with Sam in the afternoon. He lives in my street."],
    ["W", "Is there anything you don't like?"],
    ["B", "The lunch! The food in the canteen isn't very nice. I'm going to take sandwiches from next week."],
  ],
  items: [
    {q: "What does Ollie say about his new school?", opts: ["It's very big.", "It's very old.", "It's very far away."], a: 0,
     why: "\"It's much bigger than my old school.\""},
    {q: "How did Sam help Ollie?", opts: ["He helped him with maths.", "He showed him around the school.", "He gave him his lunch."], a: 1,
     why: "\"He showed me where everything is.\""},
    {q: "What is Ollie's favourite subject?", opts: ["sport", "maths", "history"], a: 2,
     why: "\"I thought it would be sport, but it's actually history.\""},
    {q: "How does Ollie get home after school?", opts: ["His dad drives him.", "He walks.", "He goes by bus."], a: 1,
     why: "\"I walk home with Sam in the afternoon.\" Dad drives him in the MORNING."},
    {q: "What is Ollie going to change?", opts: ["He's going to bring his own lunch.", "He's going to eat in the canteen.", "He's going to sit next to Sam."], a: 0,
     why: "\"I'm going to take sandwiches from next week.\""},
  ]},

'listening-3-8': {
  inst: "For each question, listen and choose the correct answer: A, B or C. You hear the conversation twice.",
  s: [
    ["M", "Hi Emma. Are you ready for your trip to Scotland?"],
    ["G", "Almost! We're leaving on Friday. We were going to fly, but it was too expensive, so we're going by train."],
    ["M", "How long does that take?"],
    ["G", "About seven hours. I'm going to read and watch films on my tablet."],
    ["M", "Where are you staying?"],
    ["G", "In a small house by a lake. My aunt found it on the internet."],
    ["M", "What are you going to do there?"],
    ["G", "Mum wants to visit castles, but I really want to go kayaking on the lake. Dad says we can do both."],
    ["M", "What's the weather going to be like?"],
    ["G", "It's going to be cool and cloudy, but no rain, I hope! I'm taking a warm jumper anyway."],
    ["M", "Have a great time. Send me a photo!"],
  ],
  items: [
    {q: "How is Emma's family travelling to Scotland?", opts: ["by plane", "by train", "by car"], a: 1,
     why: "\"It was too expensive, so we're going by train.\""},
    {q: "What will Emma do on the journey?", opts: ["sleep", "read and watch films", "play games with her dad"], a: 1,
     why: "\"I'm going to read and watch films on my tablet.\""},
    {q: "Who found the house?", opts: ["Emma's mum", "Emma's dad", "Emma's aunt"], a: 2,
     why: "\"My aunt found it on the internet.\""},
    {q: "What does Emma want to do most?", opts: ["visit castles", "go kayaking", "go walking"], a: 1,
     why: "\"I really want to go kayaking on the lake.\" Castles are what MUM wants."},
    {q: "What will the weather be like?", opts: ["cool", "rainy", "hot"], a: 0,
     why: "\"Cool and cloudy, but no rain, I hope!\""},
  ]},

'listening-3-9': {
  inst: "For each question, listen and choose the correct answer: A, B or C. You hear the conversation twice.",
  s: [
    ["G", "Dad, can we get a dog? Please?"],
    ["M", "We've talked about this, Lily. Who's going to walk it every day?"],
    ["G", "Me! I'll take it out before school and after school."],
    ["M", "What about when you're at school all day? Mum and I are at work."],
    ["G", "Grandma said she can look after it. She's at home all day, and she loves dogs."],
    ["M", "Hmm. And what kind of dog do you want? Not a big one – our flat is too small."],
    ["G", "A small one. There's a little brown dog at the animal centre. She's two years old and very friendly."],
    ["M", "And how will we pay for food and the vet?"],
    ["G", "I can use my pocket money. I've saved sixty pounds."],
    ["M", "OK. Let's go and see the dog on Saturday. But I'm not promising anything!"],
  ],
  items: [
    {q: "What does Lily say she will do?", opts: ["walk the dog twice a day", "feed the dog at night", "wash the dog every week"], a: 0,
     why: "\"I'll take it out before school and after school\" – two walks."},
    {q: "Who will look after the dog during the day?", opts: ["Lily's dad", "Lily's mum", "Lily's grandma"], a: 2,
     why: "\"Grandma said she can look after it.\" Mum and Dad are at work."},
    {q: "Why does Dad not want a big dog?", opts: ["Big dogs are expensive.", "Their home isn't big enough.", "He's afraid of big dogs."], a: 1,
     why: "\"Our flat is too small.\""},
    {q: "Where is the dog Lily likes?", opts: ["at a pet shop", "at a friend's house", "at an animal centre"], a: 2,
     why: "\"There's a little brown dog at the animal centre.\""},
    {q: "What will they do on Saturday?", opts: ["buy a dog", "go to see a dog", "buy dog food"], a: 1,
     why: "\"Let's go and see the dog on Saturday. But I'm not promising anything!\""},
  ]},

'listening-3-10': {
  inst: "For each question, listen and choose the correct answer: A, B or C. You hear the conversation twice.",
  s: [
    ["B", "Hi Nina. What are you doing for the school charity day?"],
    ["G", "I'm going to sell cakes with my friend Rosa. We're making them on Thursday evening."],
    ["B", "What kind of cakes?"],
    ["G", "Chocolate cakes and banana bread. Last year we made lemon cakes, but nobody bought them!"],
    ["B", "How much will they cost?"],
    ["G", "One pound each. Or three for two pounds fifty."],
    ["B", "Where's your table?"],
    ["G", "We wanted to be in the hall, but there wasn't space. So we're outside, next to the front door."],
    ["B", "What's the money for?"],
    ["G", "It's for the hospital in our town. They want to buy toys and books for the children's ward."],
    ["B", "Great. I'll come and buy some."],
  ],
  items: [
    {q: "When will Nina make the cakes?", opts: ["on Wednesday", "on Thursday", "on Friday"], a: 1,
     why: "\"We're making them on Thursday evening.\""},
    {q: "What kind of cake will Nina NOT sell this year?", opts: ["chocolate cake", "banana bread", "lemon cake"], a: 2,
     why: "They made lemon cakes LAST year, \"but nobody bought them\"."},
    {q: "How much are three cakes?", opts: ["£1", "£2.50", "£3"], a: 1,
     why: "\"Three for two pounds fifty.\""},
    {q: "Where will Nina's table be?", opts: ["in the hall", "near the entrance", "in the playground"], a: 1,
     why: "\"Outside, next to the front door\" – the entrance."},
    {q: "What will the money buy?", opts: ["things for sick children", "new books for the school", "a new hospital"], a: 0,
     why: "\"Toys and books for the children's ward\" at the hospital."},
  ]},

// ───────────── Listening Part 4: five short recordings, choose A, B or C ─────────────

'listening-4-6': {
  inst: "For each question, listen and choose the correct answer: A, B or C. You hear each recording twice.",
  items: [
    {q: "You will hear a girl talking about a school trip. What did she enjoy most?", s: [
       ["G", "We went to the science museum. The rocket was amazing, and the café was good too. But the best part was the robot show. A robot played football with us!"],
     ], opts: ["the rocket", "the robot show", "the café"], a: 1,
     why: "\"The best part was the robot show.\""},
    {q: "You will hear a man talking to a shop assistant. What is the problem?", s: [
       ["M", "Hi. I bought this jacket here last week. It's the right size and I love the colour, but look – this pocket has a hole in it already. Can I change it for a new one?"],
     ], opts: ["The jacket is too small.", "The jacket is damaged.", "He doesn't like the colour."], a: 1,
     why: "\"This pocket has a hole in it\" – it's damaged. The size and colour are fine."},
    {q: "You will hear a woman talking about her new hobby. What is it?", s: [
       ["W", "I wanted to do something outside, away from my computer. So every Sunday I go to the community garden. I'm growing tomatoes and beans, and I'm learning a lot about plants."],
     ], opts: ["gardening", "cooking", "computer games"], a: 0,
     why: "Garden, tomatoes, beans, plants – the hobby is gardening."},
    {q: "You will hear a boy talking about his weekend. How did he feel?", s: [
       ["B", "My football team lost the final, five–nil. I played really badly, and I missed an easy goal. I didn't want to talk to anyone on the way home."],
     ], opts: ["excited", "disappointed", "angry with his friends"], a: 1,
     why: "They lost, he played badly, he didn't want to talk – he was disappointed."},
    {q: "You will hear an announcement at an airport. What should passengers for Rome do?", s: [
       ["W", "Passengers on flight two-three-one to Rome, your flight is now ready. Please go to gate fourteen immediately. Gate fourteen, please. The gate will close in ten minutes."],
     ], opts: ["wait for ten minutes", "go to the gate now", "go to the information desk"], a: 1,
     why: "\"Please go to gate fourteen immediately\" = now."},
  ]},

'listening-4-7': {
  inst: "For each question, listen and choose the correct answer: A, B or C. You hear each recording twice.",
  items: [
    {q: "You will hear a girl talking to her friend. Why can't she go to the cinema?", s: [
       ["G", "I'd love to come, and I've finished my homework. But my grandparents are visiting tonight, and Mum says I have to stay at home for dinner. Sorry!"],
     ], opts: ["She has homework.", "She has a family dinner.", "She has no money."], a: 1,
     why: "\"My grandparents are visiting … I have to stay at home for dinner.\" Her homework is finished."},
    {q: "You will hear a man talking about a restaurant. What does he say about it?", s: [
       ["M", "The food at Luigi's is fantastic, and the waiters are friendly. But it's so popular that you always have to wait at least half an hour for a table."],
     ], opts: ["The food isn't very good.", "The waiters are unfriendly.", "It's often very busy."], a: 2,
     why: "\"It's so popular that you always have to wait\" – it is busy."},
    {q: "You will hear a teacher talking to students. What does she want them to do?", s: [
       ["W", "OK, everyone. Before you go, please put your chairs on the tables. The cleaners are coming early today. And don't forget your homework is due on Monday."],
     ], opts: ["clean the classroom", "put their chairs up", "do their homework today"], a: 1,
     why: "\"Please put your chairs on the tables.\""},
    {q: "You will hear a boy leaving a message. Why is he calling?", s: [
       ["B", "Hi Ben, it's Jack. I think I left my jacket at your house yesterday. It's blue with a red pocket. Can you bring it to school tomorrow? Thanks!"],
     ], opts: ["to ask for something he forgot", "to invite Ben to his house", "to say thank you for a present"], a: 0,
     why: "\"I think I left my jacket at your house … Can you bring it?\""},
    {q: "You will hear a woman talking about her job. Where does she work?", s: [
       ["W", "I start work at six in the morning. First I check all the animals and give them their breakfast. Then visitors arrive, and I tell them about the lions and the giraffes."],
     ], opts: ["at a farm", "at a zoo", "at a pet shop"], a: 1,
     why: "Lions, giraffes and visitors – she works at a zoo."},
  ]},

'listening-4-8': {
  inst: "For each question, listen and choose the correct answer: A, B or C. You hear each recording twice.",
  items: [
    {q: "You will hear a girl talking about a film. What did she think of it?", s: [
       ["G", "Everyone said it was really funny, but I didn't laugh once. The story was quite slow, and it was too long. I nearly fell asleep!"],
     ], opts: ["It was funny.", "It was boring.", "It was scary."], a: 1,
     why: "Slow, too long, nearly fell asleep – it was boring."},
    {q: "You will hear two friends talking. Where are they?", s: [
       ["B", "Which platform is it?"],
       ["G", "Platform three. And it leaves in five minutes."],
       ["B", "Quick, let's buy something to eat before we get on."],
     ], opts: ["at a train station", "at a bus stop", "at an airport"], a: 0,
     why: "\"Platform\" – they are at a train station."},
    {q: "You will hear a man talking about his holiday. What was the problem?", s: [
       ["M", "The hotel was lovely and the weather was perfect. But on the second day I lost my wallet on the beach, so I had to borrow money from my brother for the whole week."],
     ], opts: ["The hotel was bad.", "The weather was bad.", "He lost something."], a: 2,
     why: "\"I lost my wallet on the beach.\""},
    {q: "You will hear a boy talking about his new phone. Why did he choose it?", s: [
       ["B", "There were lots of phones that looked nicer. But this one has a really good camera, and that's what I wanted, because I love taking photos."],
     ], opts: ["because of its colour", "because of its camera", "because it was cheap"], a: 1,
     why: "\"This one has a really good camera, and that's what I wanted.\""},
    {q: "You will hear a woman talking on the radio. What is she talking about?", s: [
       ["W", "And now the news for drivers. The main road into the city is closed because of an accident. Please use the road by the river instead. There are long queues near the bridge."],
     ], opts: ["the weather", "traffic", "a sports event"], a: 1,
     why: "\"The news for drivers … the main road is closed\" – traffic."},
  ]},

'listening-4-9': {
  inst: "For each question, listen and choose the correct answer: A, B or C. You hear each recording twice.",
  items: [
    {q: "You will hear a girl talking about her bedroom. What has she changed?", s: [
       ["G", "I've still got the same bed and desk. But last weekend I painted the walls green. Before, they were pink, and I was bored of them."],
     ], opts: ["her bed", "her desk", "the colour of the walls"], a: 2,
     why: "\"I painted the walls green.\" The bed and desk are the same."},
    {q: "You will hear a man phoning a sports centre. What does he want?", s: [
       ["M", "Hello. My son wants to join the basketball team. Can you tell me what time they train, and how much it costs?"],
     ], opts: ["information about a team", "to book a tennis court", "to cancel a lesson"], a: 0,
     why: "He asks what time they train and how much it costs – information."},
    {q: "You will hear a boy talking about his grandfather. What does he say about him?", s: [
       ["B", "My grandfather is seventy-five, but he's really active. He goes swimming three times a week, and he still rides his bike to the shops every day."],
     ], opts: ["He is often ill.", "He does a lot of exercise.", "He lives with the boy."], a: 1,
     why: "Swimming three times a week and cycling every day – lots of exercise."},
    {q: "You will hear two friends talking. What are they going to buy?", s: [
       ["G", "It's Mum's birthday on Sunday. Shall we get her some flowers?"],
       ["B", "We always get flowers. What about a book? She loves reading."],
       ["G", "Good idea. Let's go to the bookshop after school."],
     ], opts: ["flowers", "a book", "a cake"], a: 1,
     why: "\"What about a book?\" \"Good idea.\""},
    {q: "You will hear a woman talking about a town. Why is it famous?", s: [
       ["W", "It's a very small town, with only one hotel and two restaurants. But people come from all over the world to see its beautiful old bridge. It's more than eight hundred years old."],
     ], opts: ["its hotel", "its restaurants", "its bridge"], a: 2,
     why: "\"People come from all over the world to see its beautiful old bridge.\""},
  ]},

'listening-4-10': {
  inst: "For each question, listen and choose the correct answer: A, B or C. You hear each recording twice.",
  items: [
    {q: "You will hear a boy talking about a test. How does he feel?", s: [
       ["B", "I studied really hard for the maths test, and I knew all the answers. I can't wait to get my result on Friday!"],
     ], opts: ["worried", "confident", "bored"], a: 1,
     why: "\"I knew all the answers. I can't wait to get my result\" – he feels confident."},
    {q: "You will hear a woman in a café. What does she order?", s: [
       ["W", "I'd like a coffee, please. Oh, and do you have any cheese sandwiches? No? Then I'll have the chicken one. No cake for me, thanks."],
     ], opts: ["a coffee and a cheese sandwich", "a coffee and a chicken sandwich", "a coffee and a piece of cake"], a: 1,
     why: "There are no cheese sandwiches, \"Then I'll have the chicken one.\""},
    {q: "You will hear a girl talking to her teacher. Why is she late?", s: [
       ["G", "I'm sorry I'm late, Mr Hill. I didn't miss the bus, but it broke down on the way, and we had to wait for another one."],
     ], opts: ["She got up late.", "She missed the bus.", "There was a problem with the bus."], a: 2,
     why: "\"It broke down on the way\" – a problem with the bus. She didn't miss it."},
    {q: "You will hear a man talking about a book. What is it about?", s: [
       ["M", "It's about a family who sail around the world in a small boat. They visit lots of islands and meet interesting people. The photos are wonderful too."],
     ], opts: ["a journey", "an island", "a photographer"], a: 0,
     why: "A family sailing around the world – a journey."},
    {q: "You will hear an announcement in a supermarket. What is it about?", s: [
       ["W", "Good afternoon, shoppers. Today only, all fruit and vegetables are half price. You'll find them at the front of the store. The supermarket will close at eight tonight."],
     ], opts: ["a special offer", "a new shop", "a lost child"], a: 0,
     why: "\"All fruit and vegetables are half price\" – a special offer."},
  ]},

// ───────────── Listening Part 5: a conversation, match from the list A–H ─────────────

'listening-5-6': {
  inst: "For each question, choose the correct answer from the list A–H. You hear the conversation twice. You will not use three of the letters. What job does each person in Emma's family do?",
  bank: ["chef", "doctor", "farmer", "nurse", "pilot", "police officer", "teacher", "writer"],
  s: [
    ["B", "Emma, what do the people in your family do?"],
    ["G", "Well, my mum works in a hospital, but she isn't a doctor. She's a nurse."],
    ["B", "And your dad?"],
    ["G", "He's a pilot. He flies to lots of different countries."],
    ["B", "Cool! What about your sister?"],
    ["G", "She wanted to be a teacher, but now she's a chef in a big restaurant. She makes amazing desserts."],
    ["B", "Does your grandfather work?"],
    ["G", "Not any more. He was a police officer for forty years."],
    ["B", "And your aunt?"],
    ["G", "She writes books for children. Her last one was about a farmer and his cow."],
  ],
  items: [
    {q: "Emma's mum", a: 3,
     why: "\"She isn't a doctor. She's a nurse.\""},
    {q: "Emma's dad", a: 4,
     why: "\"He's a pilot.\""},
    {q: "Emma's sister", a: 0,
     why: "She wanted to be a teacher, \"but now she's a chef\"."},
    {q: "Emma's grandfather", a: 5,
     why: "\"He was a police officer for forty years.\""},
    {q: "Emma's aunt", a: 7,
     why: "\"She writes books for children\" – a writer. The farmer is in her book."},
  ]},

'listening-5-7': {
  inst: "For each question, choose the correct answer from the list A–H. You hear the conversation twice. You will not use three of the letters. What will each person bring to the class party?",
  bank: ["balloons", "biscuits", "crisps", "drinks", "fruit", "music", "pizza", "sandwiches"],
  s: [
    ["G", "OK, let's check the list for the class party. Tom, what are you bringing?"],
    ["B", "I said pizza, but my mum says it's too difficult to carry. So I'll bring crisps."],
    ["G", "Fine. And Ana?"],
    ["B", "Ana's bringing drinks – orange juice and water."],
    ["G", "What about Leo?"],
    ["B", "Leo has a great speaker, so he'll bring the music."],
    ["G", "Perfect. And Maya?"],
    ["B", "She's making sandwiches – cheese and tomato."],
    ["G", "And what about Sam?"],
    ["B", "He wanted to bring biscuits, but Maya's sister is already bringing some. So Sam's bringing fruit."],
  ],
  items: [
    {q: "Tom", a: 2,
     why: "Pizza is too difficult to carry, \"So I'll bring crisps.\""},
    {q: "Ana", a: 3,
     why: "\"Ana's bringing drinks.\""},
    {q: "Leo", a: 5,
     why: "\"He'll bring the music.\""},
    {q: "Maya", a: 7,
     why: "\"She's making sandwiches.\""},
    {q: "Sam", a: 4,
     why: "Someone else is bringing biscuits, \"So Sam's bringing fruit.\""},
  ]},

'listening-5-8': {
  inst: "For each question, choose the correct answer from the list A–H. You hear the conversation twice. You will not use three of the letters. What is each person's favourite sport?",
  bank: ["basketball", "cycling", "football", "golf", "running", "skiing", "swimming", "tennis"],
  s: [
    ["G", "Dad, I'm doing a project about sport. Can you tell me everyone's favourite sport in our family?"],
    ["M", "Sure. Well, my favourite is cycling. I ride my bike to work every day."],
    ["G", "OK. And Mum?"],
    ["M", "Mum used to love tennis, but now her favourite is swimming. She goes to the pool before work."],
    ["G", "What about Grandpa?"],
    ["M", "Grandpa plays golf every Sunday with his friends."],
    ["G", "And my brother, Jack? Football, right?"],
    ["M", "He plays football at school, but he says basketball is his favourite. He's really tall!"],
    ["G", "And Aunt Kate?"],
    ["M", "She's crazy about running. She's doing a marathon next month."],
  ],
  items: [
    {q: "Dad", a: 1,
     why: "\"My favourite is cycling.\""},
    {q: "Mum", a: 6,
     why: "She used to love tennis, \"but now her favourite is swimming\"."},
    {q: "Grandpa", a: 3,
     why: "\"Grandpa plays golf every Sunday.\""},
    {q: "Jack", a: 0,
     why: "He plays football at school, \"but he says basketball is his favourite\"."},
    {q: "Aunt Kate", a: 4,
     why: "\"She's crazy about running.\""},
  ]},

'listening-5-9': {
  inst: "For each question, choose the correct answer from the list A–H. You hear the conversation twice. You will not use three of the letters. What did each person buy at the market?",
  bank: ["a bag", "a book", "a cake", "cheese", "earrings", "flowers", "a plant", "a scarf"],
  s: [
    ["B", "Did everyone buy something at the market on Saturday?"],
    ["G", "Yes! Mum bought some flowers for the kitchen table."],
    ["B", "And your dad?"],
    ["G", "He wanted some cheese, but it was too expensive. He bought a plant for the garden instead."],
    ["B", "What about Lucy?"],
    ["G", "Lucy found a lovely scarf – it's red and very warm."],
    ["B", "Did Grandma come too?"],
    ["G", "Yes, she bought an old book about the history of our town."],
    ["B", "And you?"],
    ["G", "I bought some earrings. Look – they're shaped like little moons."],
  ],
  items: [
    {q: "Mum", a: 5,
     why: "\"Mum bought some flowers.\""},
    {q: "Dad", a: 6,
     why: "Cheese was too expensive: \"He bought a plant … instead.\""},
    {q: "Lucy", a: 7,
     why: "\"Lucy found a lovely scarf.\""},
    {q: "Grandma", a: 1,
     why: "\"She bought an old book.\""},
    {q: "the girl", a: 4,
     why: "\"I bought some earrings.\""},
  ]},

'listening-5-10': {
  inst: "For each question, choose the correct answer from the list A–H. You hear the conversation twice. You will not use three of the letters. On which day will each friend help at the animal centre?",
  bank: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday", "every day"],
  s: [
    ["W", "Thanks for helping at the animal centre this week. Let's decide the days. Ali, when can you come?"],
    ["B", "I can't come on Monday because I have football. But Tuesday is fine."],
    ["W", "Great. And Chloe?"],
    ["G", "I can come on Thursday after school."],
    ["W", "OK. What about Ben?"],
    ["B", "Ben said he can come on Friday. No, sorry – he changed it to Saturday, because he has a guitar lesson on Friday."],
    ["W", "Fine. And Rosa?"],
    ["G", "Rosa can only come on Sunday. She's busy all week."],
    ["W", "And Daniel?"],
    ["B", "Daniel will come on Monday, so we have someone every day except Wednesday and Friday."],
  ],
  items: [
    {q: "Ali", a: 1,
     why: "He has football on Monday, \"But Tuesday is fine.\""},
    {q: "Chloe", a: 3,
     why: "\"I can come on Thursday.\""},
    {q: "Ben", a: 5,
     why: "He changed from Friday \"to Saturday\"."},
    {q: "Rosa", a: 6,
     why: "\"Rosa can only come on Sunday.\""},
    {q: "Daniel", a: 0,
     why: "\"Daniel will come on Monday.\""},
  ]},

});
