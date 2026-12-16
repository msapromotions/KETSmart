// KET Smart – Reading practice sets (original material, A2 Key 2020 format).
// To edit a question: change the text, the options, the answer (a) or the explanation (why).
//   a: for multiple choice, the number of the right option, counting from 0 (A = 0, B = 1, C = 2)
//   a: for typed answers (Part 5), a list of accepted words
// In a text, [1] … [6] mark the gaps. A blank line starts a new paragraph.
// Each part has five sets: 'reading-1' is set 1 for Reading Part 1, 'reading-1-2' is set 2, … 'reading-1-5' is set 5.
// Sets 3–5 put text in double quotes ("…"), so an apostrophe needs no backslash there, but a double quote does (\").
window.KET_PRACTICE = {

'reading-1': {
  inst: 'For each question, read the text and choose the correct answer: A, B or C.',
  items: [
    {text: {h: 'Notice at a swimming pool', b: 'Children under 8 must have an adult with them in the water.'},
     opts: ['Adults cannot swim with children under 8.', 'Young children must swim with a grown-up.', 'Children under 8 cannot use the pool.'], a: 1,
     why: '"Must have an adult with them" means a grown-up has to be there. C is a trap: young children CAN use the pool, but not alone.'},
    {text: {h: 'Text message', b: 'Mia – my bus is late, so I\'ll miss the start of the film. Go in and I\'ll find you inside. Keep my ticket safe! Jo'},
     opts: ['Jo wants Mia to wait outside the cinema.', 'Jo has Mia\'s ticket.', 'Jo will arrive after the film begins.'], a: 2,
     why: '"I\'ll miss the start of the film" means Jo will get there after it begins. Jo tells Mia to go in (not A), and Mia has Jo\'s ticket (not B).'},
    {text: {h: 'Sign in a shop window', b: 'SALE ENDS SATURDAY. All winter coats half price. No refunds on sale items.'},
     opts: ['You cannot get your money back if you buy a coat in the sale.', 'The sale starts on Saturday.', 'Some winter coats are half price.'], a: 0,
     why: '"No refunds" means you cannot get your money back. The sale ENDS on Saturday (not B), and ALL coats are half price, not some (not C).'},
    {text: {h: 'Email', b: 'Hi Tom, Thursday\'s football practice is moving from the park to the school sports hall, because the park is closed for repairs. Same time as usual. Coach Ali'},
     opts: ['Football practice will be at a different time on Thursday.', 'Football practice will be in a different place on Thursday.', 'Thursday\'s football practice is cancelled.'], a: 1,
     why: 'The practice is "moving from the park to the school sports hall" – a new place. "Same time as usual" means the time does not change (not A).'},
    {text: {h: 'Note on a library desk', b: 'Back in 10 minutes. Please put returned books in the box by the door – don\'t leave them on the desk.'},
     opts: ['You should leave your books on the desk.', 'The librarian will come back soon.', 'The library closes in 10 minutes.'], a: 1,
     why: '"Back in 10 minutes" means the person will return soon. The note says DON\'T leave books on the desk (not A). Nothing says the library closes (not C).'},
    {text: {h: 'Notice at a museum', b: 'Free entry for students on Wednesdays. Show your student card at the ticket desk.'},
     opts: ['Students pay nothing on one day of the week.', 'Students can buy a student card at the ticket desk.', 'Only students can visit the museum on Wednesdays.'], a: 0,
     why: '"Free entry" means you pay nothing, and it is only on Wednesdays. You SHOW your card at the desk – you don\'t buy it (not B).'},
  ]},

'reading-2': {
  inst: 'For each question, choose the correct answer: A, B or C. Read the three texts first. You can use each letter more than once.',
  texts: [
    {h: 'A  Lucas', b: 'Every Saturday morning I go climbing at an indoor climbing wall near my house. I started two years ago with my older brother, but now I usually go with friends from school. It\'s quite expensive, so I saved money from my part-time job to buy my own climbing shoes. The best thing is that you never climb the same route twice – they change them every month. I\'d like to try climbing outside in the mountains one day.'},
    {h: 'B  Hana', b: 'On Sundays I help at an animal centre outside town. My mum drives me there because there\'s no bus. I feed the dogs and take them for walks, and sometimes I clean the cages, which isn\'t much fun! I don\'t get paid, but I love it. I\'ve learned a lot about looking after animals, and I want to be a vet when I\'m older. Last month one of the dogs came home to live with us.'},
    {h: 'C  Omar', b: 'I play the guitar in a band with three friends. We practise in my friend\'s garage every Saturday afternoon. At first I learned by watching videos online, which was free, but now I have lessons with a teacher. We write most of our own songs. Next month we\'re playing at a café in the town centre – it\'s our first time in front of an audience, and I\'m really nervous about it.'},
  ],
  items: [
    {q: 'Who needs someone to take them to their activity?', opts: ['Lucas', 'Hana', 'Omar'], a: 1,
     why: 'Hana: "My mum drives me there because there\'s no bus."'},
    {q: 'Who first did their activity with a family member?', opts: ['Lucas', 'Hana', 'Omar'], a: 0,
     why: 'Lucas: "I started two years ago with my older brother." Hana\'s mum drives her, but she doesn\'t do the activity with her.'},
    {q: 'Who taught themselves at the beginning?', opts: ['Lucas', 'Hana', 'Omar'], a: 2,
     why: 'Omar: "At first I learned by watching videos online." Later he got a teacher.'},
    {q: 'Who says there is part of their activity that they don\'t enjoy?', opts: ['Lucas', 'Hana', 'Omar'], a: 1,
     why: 'Hana: "sometimes I clean the cages, which isn\'t much fun!"'},
    {q: 'Who paid for something with money they earned?', opts: ['Lucas', 'Hana', 'Omar'], a: 0,
     why: 'Lucas: "I saved money from my part-time job to buy my own climbing shoes." Hana doesn\'t get paid.'},
    {q: 'Who is going to do something new soon?', opts: ['Lucas', 'Hana', 'Omar'], a: 2,
     why: 'Omar: "Next month we\'re playing at a café … it\'s our first time." Lucas only says he\'d LIKE to climb outside "one day" – that is not a plan.'},
    {q: 'Whose family got a new pet because of their activity?', opts: ['Lucas', 'Hana', 'Omar'], a: 1,
     why: 'Hana: "Last month one of the dogs came home to live with us."'},
  ]},

'reading-3': {
  inst: 'For each question, choose the correct answer: A, B or C.',
  texts: [
    {h: 'My first job', b: 'Zara Khan is seventeen and lives in a small town by the sea. Last summer she got her first job, at a bakery in the main street.\n\n"I saw a notice in the window and went in to ask about it the same day," says Zara. "I didn\'t have any experience, but the owner, Mr Patel, said that wasn\'t a problem. He wanted someone who was friendly and could start early."\n\nAnd it really is early. Zara starts work at six o\'clock on Saturday and Sunday mornings. "The first week was hard. I was tired all the time, and I went to bed at nine on Friday nights – my friends thought that was really funny! But now I\'m used to it."\n\nAt first, Zara only worked at the counter, selling bread and cakes. "I was worried about making mistakes with the money, but the customers were very kind to me." After a month, Mr Patel started teaching her to bake. "Now I make the cinnamon rolls myself. They\'re the most popular thing we sell!"\n\nNext year Zara plans to study business at college. "One day I\'d like to have my own café," she says. "This job has shown me that it\'s hard work, but I\'m sure it\'s the right thing for me."'},
  ],
  items: [
    {q: 'How did Zara find out about the job?', opts: ['A friend told her about it.', 'She saw it advertised at the bakery.', 'Mr Patel asked her to work there.'], a: 1,
     why: '"I saw a notice in the window" – the notice was an advert in the bakery window.'},
    {q: 'Why did Mr Patel give Zara the job?', opts: ['She had worked in a bakery before.', 'She lived near the bakery.', 'She was the kind of person he wanted.'], a: 2,
     why: 'He wanted "someone who was friendly and could start early". A is a trap: Zara "didn\'t have any experience".'},
    {q: 'How did Zara feel during her first week?', opts: ['She was very tired.', 'She wanted to go out with her friends.', 'She was angry with her friends.'], a: 0,
     why: '"I was tired all the time." Her friends laughed, but she doesn\'t say she was angry (not C).'},
    {q: 'What does Zara say about the customers?', opts: ['They often made mistakes with money.', 'They were nice to her.', 'They all wanted cinnamon rolls.'], a: 1,
     why: '"The customers were very kind to me." ZARA was worried about mistakes with money, not the customers (not A).'},
    {q: 'What does Zara want to do in the future?', opts: ['run her own business', 'work at the bakery for many years', 'teach other people to bake'], a: 0,
     why: '"One day I\'d like to have my own café" – a café is a business, and she plans to study business too.'},
  ]},

'reading-4': {
  inst: 'For each question, choose the correct answer: A, B or C.',
  texts: [
    {h: 'The Northern Lights', b: 'The Northern Lights are beautiful colours that you can [1] in the night sky in countries near the North Pole, such as Norway, Iceland and Canada. They are usually green, but they can [2] be pink, red or purple.\n\nThe best time to see them is in winter, [3] the nights are long and dark. Every year, many tourists travel north to [4] photos of this amazing show.\n\nIf you want to see the lights, you need to be [5] of the city, because street lights make the sky too bright. You also need a clear night with no clouds. Some people wait for hours, but it is [6] it!'},
  ],
  items: [
    {q: 'Gap 1', opts: ['look', 'see', 'show'], a: 1,
     why: 'You SEE something with your eyes. "Look" needs "at" (look at the sky), and "show" means let someone else see.'},
    {q: 'Gap 2', opts: ['too', 'also', 'either'], a: 1,
     why: '"Also" goes before the main verb: can also be. "Too" goes at the end of a sentence, and "either" is for negative sentences.'},
    {q: 'Gap 3', opts: ['when', 'where', 'which'], a: 0,
     why: '"Winter" is a time, so we use "when". "Where" is for places.'},
    {q: 'Gap 4', opts: ['make', 'take', 'do'], a: 1,
     why: 'We say TAKE a photo. Learn it as one phrase: take photos.'},
    {q: 'Gap 5', opts: ['away', 'far', 'out'], a: 2,
     why: '"Out of the city" is correct. "Away" and "far" need "from": away from / far from the city.'},
    {q: 'Gap 6', opts: ['worth', 'good', 'value'], a: 0,
     why: '"It is worth it" means it is good enough to spend the time. It is a fixed phrase.'},
  ]},

'reading-5': {
  inst: 'For each question, write the correct answer. Write ONE word for each gap.',
  texts: [
    {h: 'Email from Leo', b: 'Hi Sam,\n\nThanks [1] your email. I\'m really happy you\'re coming to visit next month! My parents say you can stay [2] us for the whole week.\n\nI\'ve got lots of ideas for things to do. There\'s [3] new skate park near my school, and it\'s brilliant. We [4] also go to the beach if the weather is good, so don\'t forget your swimming things!\n\nWhat time does your train arrive? My dad can meet you at the station [5] you want.\n\nI can\'t wait to see you. Write back soon and tell me [6] you think!\n\nLeo'},
  ],
  items: [
    {q: 'Gap 1', a: ['for'], why: 'Thanks FOR + something: Thanks for your email.'},
    {q: 'Gap 2', a: ['with'], why: 'Stay WITH a person: you can stay with us.'},
    {q: 'Gap 3', a: ['a'], why: '"Skate park" is singular and we hear about it for the first time, so we use "a".'},
    {q: 'Gap 4', a: ['can', 'could'], why: 'A helping verb is missing before "go": We can (or could) also go to the beach.'},
    {q: 'Gap 5', a: ['if'], why: '"If you want" – a linking word for a condition.'},
    {q: 'Gap 6', a: ['what'], why: '"Tell me what you think" – a question word.'},
  ]},

// ---------- Practice set 2 for each part ----------

'reading-1-2': {
  inst: 'For each question, read the text and choose the correct answer: A, B or C.',
  items: [
    {text: {h: 'Notice on a café door', b: 'Sorry! Our card machine is not working today. Cash only, please.'},
     opts: ['You can only pay with money today.', 'The café is closed today.', 'You can pay by card at the counter.'], a: 0,
     why: '"Cash only" means you must pay with notes and coins. The café is open, so B is wrong, and the card machine is broken, so C is wrong.'},
    {text: {h: 'Text message', b: 'Dad – I\'m at Ben\'s house. We\'re doing our science homework together. Can you collect me at 7 instead of 6? Thanks, Amy'},
     opts: ['Amy wants her dad to come one hour later.', 'Amy needs help with her science homework.', 'Amy wants to stay at Ben\'s house tonight.'], a: 0,
     why: '"At 7 instead of 6" is one hour later. Ben is helping her with the homework, not her dad (not B), and she wants her dad to collect her, so she is not staying the night (not C).'},
    {text: {h: 'Sign in a park', b: 'Dogs must be kept on a lead near the children\'s playground.'},
     opts: ['Dogs are not allowed in the playground.', 'Dog owners must hold their dog on a lead in one part of the park.', 'Children must not play with dogs in the park.'], a: 1,
     why: 'A lead is the line you hold your dog with, and the rule is only "near the playground". The sign doesn\'t say dogs can\'t go in (not A), and it says nothing about children playing with dogs (not C).'},
    {text: {h: 'Email', b: 'Hi Sara, the English test is now next Monday, not this Friday. Please bring a pencil and an eraser. Mrs Jones'},
     opts: ['The test will be earlier than planned.', 'Students need to bring a pen to the test.', 'The day of the test has changed.'], a: 2,
     why: 'The test moved from this Friday to next Monday, so the day has changed. Next Monday comes later than this Friday (not A), and students need a pencil, not a pen (not B).'},
    {text: {h: 'Notice at a train station', b: 'Trains to the airport leave from platform 4 this weekend because of repair work on platform 2.'},
     opts: ['There are no trains to the airport this weekend.', 'Airport trains will use a different platform this weekend.', 'Platform 4 is closed for repairs.'], a: 1,
     why: 'The trains leave from platform 4 instead of platform 2. The trains still run (not A), and platform 2 is closed for repairs, not platform 4 (not C).'},
    {text: {h: 'Note on a fridge', b: 'Jack – I\'ve made some soup for your lunch. Heat it for 3 minutes. Don\'t eat the cake, it\'s for Grandma\'s birthday tomorrow! Mum'},
     opts: ['Jack can eat the cake after lunch.', 'Mum made soup for Grandma.', 'The cake is for a party tomorrow.'], a: 2,
     why: 'The cake is "for Grandma\'s birthday tomorrow". Mum tells Jack not to eat it (not A), and the soup is for Jack\'s lunch (not B).'},
  ]},

'reading-2-2': {
  inst: 'For each question, choose the correct answer: A, B or C. Read the three texts first. You can use each letter more than once.',
  texts: [
    {h: 'A  Ella', b: 'Last summer I went on a cycling holiday with my aunt. We rode about forty kilometres a day along a river and stayed in small hotels in different towns. My legs hurt on the first day, but it got easier. The weather was hot and sunny the whole time. My aunt planned everything, so I didn\'t have to think about anything. I\'d love to do it again next year.'},
    {h: 'B  Daniel', b: 'In July I went to a summer camp by a lake for two weeks. I didn\'t know anyone there at first, but I made lots of new friends. We went sailing every morning and played games in the evenings. It rained a lot in the second week, so we watched films inside. My parents paid for the camp as a birthday present. I\'m still in contact with my friends from the camp.'},
    {h: 'C  Sofia', b: 'I stayed with my grandparents in their village in the mountains for the whole of August. There\'s no internet in their house, which was difficult at first! I helped my grandfather in his garden and learned to cook some of my grandmother\'s recipes. I took hundreds of photos of the mountains. Next summer I want to get a job and save money for a trip abroad.'},
  ],
  items: [
    {q: 'Who had a problem with technology?', opts: ['Ella', 'Daniel', 'Sofia'], a: 2,
     why: 'Sofia: "There\'s no internet in their house, which was difficult at first!"'},
    {q: 'Who had good weather all the time?', opts: ['Ella', 'Daniel', 'Sofia'], a: 0,
     why: 'Ella: "The weather was hot and sunny the whole time." Daniel had rain in the second week.'},
    {q: 'Who got their holiday as a gift?', opts: ['Ella', 'Daniel', 'Sofia'], a: 1,
     why: 'Daniel: "My parents paid for the camp as a birthday present."'},
    {q: 'Who learned a new skill at home with family?', opts: ['Ella', 'Daniel', 'Sofia'], a: 2,
     why: 'Sofia "learned to cook some of my grandmother\'s recipes". Ella was with her aunt, but she doesn\'t say she learned anything new.'},
    {q: 'Who found their holiday physically hard at the start?', opts: ['Ella', 'Daniel', 'Sofia'], a: 0,
     why: 'Ella: "My legs hurt on the first day, but it got easier." Sofia found something difficult at first too, but it was the internet, not her body.'},
    {q: 'Who still talks to people they met on holiday?', opts: ['Ella', 'Daniel', 'Sofia'], a: 1,
     why: 'Daniel: "I\'m still in contact with my friends from the camp." "In contact" means they still talk or write to each other.'},
    {q: 'Who did not have to organise anything?', opts: ['Ella', 'Daniel', 'Sofia'], a: 0,
     why: 'Ella: "My aunt planned everything, so I didn\'t have to think about anything."'},
  ]},

'reading-3-2': {
  inst: 'For each question, choose the correct answer: A, B or C.',
  texts: [
    {h: 'The boy who cleans the beach', b: 'Every Sunday morning, fourteen-year-old Kai Mensah goes to the beach near his home with a big bag. But he isn\'t going swimming. He\'s going to pick up rubbish.\n\n"It started last year," Kai explains. "I was walking my dog on the beach and I saw so many plastic bottles. My dog tried to eat one! I was really angry, so I went home, got a bag and started collecting them."\n\nAt first, Kai worked alone. Then he put some photos of the rubbish online, and people started asking if they could help. "Now there are about twenty of us every week," he says. "Some are kids from my school, but there are also lots of older people from the town."\n\nKai\'s group has collected more than two thousand kilograms of rubbish. Last month a local supermarket gave the group gloves and new bags, and the town newspaper wrote a story about them.\n\n"I don\'t want to be famous," says Kai. "I just want people to stop leaving their rubbish on the beach. If everyone takes their bottles home, we won\'t need to clean the beach at all. That\'s my dream!"'},
  ],
  items: [
    {q: 'Why did Kai start cleaning the beach?', opts: ['His school asked students to help.', 'He was upset about what he saw there.', 'His dog was ill after eating plastic.'], a: 1,
     why: '"I saw so many plastic bottles … I was really angry." C is a trap: the dog TRIED to eat a bottle, but the text doesn\'t say it was ill.'},
    {q: 'How did other people find out about Kai\'s work?', opts: ['They read about it on the internet.', 'Kai\'s teacher told them.', 'They saw him on the beach.'], a: 0,
     why: '"He put some photos of the rubbish online, and people started asking if they could help."'},
    {q: 'Who helps Kai now?', opts: ['only students from his school', 'only adults from the town', 'people of different ages'], a: 2,
     why: '"Some are kids from my school, but there are also lots of older people" – young and old people together.'},
    {q: 'What did the supermarket do?', opts: ['It wrote a story about the group.', 'It gave the group some things to use.', 'It paid the group some money.'], a: 1,
     why: 'The supermarket "gave the group gloves and new bags". The NEWSPAPER wrote the story (not A).'},
    {q: 'What is Kai\'s biggest wish?', opts: ['to become well known', 'to find more people to help', 'that people will not leave rubbish on the beach'], a: 2,
     why: '"I just want people to stop leaving their rubbish on the beach … That\'s my dream!" He says he doesn\'t want to be famous (not A).'},
  ]},

'reading-4-2': {
  inst: 'For each question, choose the correct answer: A, B or C.',
  texts: [
    {h: 'Pandas', b: 'Giant pandas are black and white bears that [1] in the forests of central China. They spend most of the day eating, and an adult panda can eat up to 38 kilograms of bamboo every day.\n\nBaby pandas are very small when they are [2]. They are pink and weigh only about 100 grams – the same as a small apple! They stay with their mothers [3] about two years.\n\nThere are not many pandas in the wild, but the number is getting [4] because people are working hard to protect them. China has more than 60 special parks [5] pandas can live safely. Many zoos around the world also have pandas, and visitors are always very [6] in seeing them.'},
  ],
  items: [
    {q: 'Gap 1', opts: ['live', 'stay', 'grow'], a: 0,
     why: 'Animals LIVE in a place – it is their home. "Stay" is for a short time, and "grow" means get bigger.'},
    {q: 'Gap 2', opts: ['born', 'started', 'made'], a: 0,
     why: '"When they are born" is the phrase for the start of a baby\'s life.'},
    {q: 'Gap 3', opts: ['since', 'for', 'during'], a: 1,
     why: 'FOR + a length of time: for two years. "Since" needs a starting point (since 2020), and "during" needs a noun like "during the winter".'},
    {q: 'Gap 4', opts: ['bigger', 'taller', 'longer'], a: 0,
     why: 'A number gets BIGGER. "Taller" is for height and "longer" is for length or time.'},
    {q: 'Gap 5', opts: ['which', 'where', 'when'], a: 1,
     why: '"Parks" are places, so we use "where": parks where pandas can live.'},
    {q: 'Gap 6', opts: ['excited', 'interested', 'happy'], a: 1,
     why: 'Look after the gap: interested IN. We say "excited ABOUT" and "happy TO see".'},
  ]},

'reading-5-2': {
  inst: 'For each question, write the correct answer. Write ONE word for each gap.',
  texts: [
    {h: 'Email from Nadia', b: 'Hi Chloe,\n\nI\'m writing to tell you about my new school. I started [1] Monday and I really like it. The building is very modern and there [2] a big library with lots of computers.\n\nMy class teacher is called Mr Brown. He\'s funny and he explains things very well. I sit next to a girl [3] name is Lily. She\'s really kind and she showed me around on my first day.\n\nThe only problem is that the school is quite far [4] my house, so I have to get up at half past six! I\'m usually very tired [5] the end of the day.\n\nWhy don\'t you come and visit me soon? I want you to meet Lily. I\'m sure you\'ll like [6] too!\n\nLove,\nNadia'},
  ],
  items: [
    {q: 'Gap 1', a: ['on', 'last'], why: 'ON + a day: on Monday. "Last Monday" is also correct.'},
    {q: 'Gap 2', a: ['is'], why: '"There is" + a singular noun: there is a big library.'},
    {q: 'Gap 3', a: ['whose'], why: '"Whose" shows that something belongs to a person: a girl whose name is Lily (= her name is Lily).'},
    {q: 'Gap 4', a: ['from'], why: 'FAR FROM a place: far from my house.'},
    {q: 'Gap 5', a: ['at', 'by'], why: '"At the end of the day" is a fixed phrase. "By the end of the day" also works here.'},
    {q: 'Gap 6', a: ['her'], why: 'An object pronoun for Lily, a girl: you\'ll like HER.'},
  ]},

// ---------- Practice sets 3–5 for each part ----------

'reading-1-3': {
  inst: "For each question, read the text and choose the correct answer: A, B or C.",
  items: [
    {text: {h: "Notice in a gym", b: "Please clean the machines after you use them. Towels are available at reception."}, opts: ["You must bring your own towel.", "You should clean a machine when you finish with it.", "You must ask at reception before you use a machine."], a: 1,
     why: "\"Clean the machines after you use them\" = clean a machine when you finish. Towels are AT reception, so you don't need your own (not A)."},
    {text: {h: "Text message", b: "Dad – practice finished early. Can you pick me up at 4 instead of 5? I'll wait by the school gate. Sara"}, opts: ["Sara wants her dad to come an hour earlier.", "Sara is going to walk home after practice.", "Sara will wait for her dad inside the school."], a: 0,
     why: "\"At 4 instead of 5\" = one hour earlier. She waits by the GATE, not inside (not C)."},
    {text: {h: "Label on a medicine bottle", b: "Take one tablet twice a day after meals. Do not give to children under 12."}, opts: ["You should take the tablets before you eat.", "Children under 12 can take one tablet a day.", "You should take two tablets every day."], a: 2,
     why: "One tablet, twice a day = two tablets every day. \"After meals\" means after you eat (not A)."},
    {text: {h: "Email", b: "Hi everyone, The class trip to the science museum is now on Friday 14th, not Thursday 13th. Please bring a packed lunch because the café will be closed. Ms Grant"}, opts: ["The museum café will be open for the class.", "The day of the class trip has changed.", "The class is going to visit the museum twice."], a: 1,
     why: "\"Now on Friday 14th, not Thursday 13th\" – the day is different. The café will be CLOSED (not A)."},
    {text: {h: "Sign at a cinema", b: "If you bought your ticket online, collect it from the desk 15 minutes before the film starts."}, opts: ["You can only buy tickets online.", "You need to arrive early to get your online ticket.", "All films start 15 minutes late."], a: 1,
     why: "You collect your ticket \"15 minutes before the film starts\", so you arrive early. Nothing says you can ONLY buy online (not A)."},
    {text: {h: "Notice on a noticeboard", b: "LOST: small black and white cat called Pepper. Last seen near the river on Monday. Please call Jake on 07700 123456."}, opts: ["Jake found a cat near the river.", "Jake is looking for his cat.", "Jake wants to give his cat to someone."], a: 1,
     why: "\"Lost\" means Jake doesn't know where his cat is, so he is looking for it. Someone SAW it near the river – Jake didn't find it (not A)."},
  ]},

'reading-1-4': {
  inst: "For each question, read the text and choose the correct answer: A, B or C.",
  items: [
    {text: {h: "Notice in a hotel", b: "Breakfast: 7–10 am in the Garden Room. Room service: available 24 hours."}, opts: ["You can order food to your room at any time.", "Breakfast is only served in your room.", "The Garden Room closes at 7 am."], a: 0,
     why: "\"24 hours\" = at any time of the day or night. Breakfast is in the Garden Room, not only in your room (not B)."},
    {text: {h: "Text message", b: "Hi Ben, you weren't home, so I left your birthday present with your neighbour at number 12. See you Saturday! Kim"}, opts: ["Kim will give Ben his present on Saturday.", "Ben can get his present from next door.", "Ben's neighbour bought him a present."], a: 1,
     why: "Kim left the present \"with your neighbour\", so Ben can get it next door. The neighbour didn't BUY it (not C)."},
    {text: {h: "Sign on a road", b: "Bridge closed for repairs until 30 June. Drivers please use Mill Road."}, opts: ["Drivers must go a different way.", "The bridge is only closed on 30 June.", "Only cars can cross the bridge."], a: 0,
     why: "\"Please use Mill Road\" = go a different way. The bridge is closed UNTIL 30 June – for a long time, not one day (not B)."},
    {text: {h: "Email", b: "Dear parents, swimming lessons start next week. All students need a swimming hat. You can buy one from the school office for £3. Mr Jones"}, opts: ["The school gives every student a free swimming hat.", "Students must buy their hats from a sports shop.", "Students can get a swimming hat at school."], a: 2,
     why: "You can buy a hat \"from the school office\" – at school. It costs £3, so it isn't free (not A)."},
    {text: {h: "Notice at a bus stop", b: "From Monday, the number 12 bus will stop here every 20 minutes, not every 30 minutes."}, opts: ["There will be more number 12 buses from Monday.", "The number 12 bus will stop in a different place.", "The bus journey will take 20 minutes."], a: 0,
     why: "Every 20 minutes is more often than every 30 minutes, so there will be more buses. The bus still stops HERE (not B)."},
    {text: {h: "Note on the kitchen table", b: "Mum – I've taken the dog for a walk. Dinner's in the oven. It needs another 10 minutes. Back at 7! Leo"}, opts: ["Leo wants Mum to start cooking dinner.", "Leo and the dog will be back in 10 minutes.", "Dinner will be ready in 10 minutes."], a: 2,
     why: "Dinner \"needs another 10 minutes\" in the oven, so it will be ready in 10 minutes. Leo is back at 7 (not B)."},
  ]},

'reading-1-5': {
  inst: "For each question, read the text and choose the correct answer: A, B or C.",
  items: [
    {text: {h: "Sign in a library", b: "Silent study area. Phone calls in the corridor only."}, opts: ["You can make phone calls in the corridor.", "Phones are not allowed in the library.", "You must turn off your phone in the corridor."], a: 0,
     why: "\"Phone calls in the corridor only\" = the corridor is the place where you CAN call. You can have a phone, just not call in the study area (not B)."},
    {text: {h: "Text message", b: "Anna – sorry, the concert's sold out! But my cousin has a spare ticket for the show on Sunday. Interested? Max"}, opts: ["Max has bought Anna a ticket.", "Anna can maybe go to the concert on another day.", "The concert on Sunday is cancelled."], a: 1,
     why: "There's a spare ticket \"for the show on Sunday\" – another day. Max asks \"Interested?\", so he hasn't bought it (not A)."},
    {text: {h: "Notice in a classroom", b: "Homework handed in late will not be marked."}, opts: ["The teacher will not check homework that is late.", "Students must hand in homework early.", "Students can hand in homework later this week."], a: 0,
     why: "\"Will not be marked\" = the teacher won't check it. Students must be on time, not early (not B)."},
    {text: {h: "Email", b: "Hi Priya, I can't come to your party tonight because I've got a bad cold. Could you take some photos for me? Have fun! Ella"}, opts: ["Ella wants Priya to take some pictures at the party.", "Ella will arrive at the party late.", "Ella has to go out to buy some medicine."], a: 0,
     why: "\"Could you take some photos for me?\" – photos are pictures. Ella \"can't come\", so she won't arrive late (not B)."},
    {text: {h: "Notice at a campsite", b: "Campfires in the fire area only. Please put out your fire before you go to bed."}, opts: ["You can have a fire anywhere on the campsite.", "You must stop your fire before you sleep.", "You cannot have a fire after dark."], a: 1,
     why: "\"Put out your fire before you go to bed\" = stop the fire before you sleep. Fires are only in the fire area (not A)."},
    {text: {h: "Sign in a shop", b: "T-SHIRTS: Buy two, get a third one free!"}, opts: ["Every T-shirt is free today.", "If you take three T-shirts, you pay for two.", "You can only buy two T-shirts."], a: 1,
     why: "You buy two and the third is free – so you take three and pay for two."},
  ]},

'reading-2-3': {
  inst: "For each question, choose the correct answer: A, B or C. Read the three texts first. You can use each letter more than once.",
  texts: [
    {h: "A  Maya", b: "When I want to relax, I go to the beach near our flat. It only takes five minutes on my bike. I usually go early in the morning, before it gets busy, and sit on the rocks with a book. In summer I swim, but in winter the water is far too cold for me. My little sister always wants to come too, but I prefer to go on my own."},
    {h: "B  Kenji", b: "My favourite place is my grandparents' farm. It's three hours away by train, so I can only go in the school holidays. There's no internet there. I hated that at first, but now I think it's great because I talk to people more. I help my grandad with the animals, and in the evenings we play cards. I've just bought my ticket for the next holiday."},
    {h: "C  Leila", b: "I relax in the garden on the roof of our city library. Not many people know about it, so it's always quiet. It's free, and it's open until eight in the evening. I go there after school with my best friend, and we do our homework together. Last year I planted some flowers there with the library's garden club, and now I look after them every week."},
  ],
  items: [
    {q: "Who likes to be alone in their favourite place?", opts: ["Maya", "Kenji", "Leila"], a: 0,
     why: "Maya: \"My little sister always wants to come too, but I prefer to go on my own.\""},
    {q: "Who didn't like something about their place at first?", opts: ["Maya", "Kenji", "Leila"], a: 1,
     why: "Kenji: \"There's no internet there. I hated that at first.\""},
    {q: "Who has helped to make their place look nicer?", opts: ["Maya", "Kenji", "Leila"], a: 2,
     why: "Leila: \"I planted some flowers there.\""},
    {q: "Who can't visit their place very often?", opts: ["Maya", "Kenji", "Leila"], a: 1,
     why: "Kenji: \"I can only go in the school holidays.\""},
    {q: "Who does something different there at different times of year?", opts: ["Maya", "Kenji", "Leila"], a: 0,
     why: "Maya: \"In summer I swim, but in winter the water is far too cold.\""},
    {q: "Who goes to their place with a friend?", opts: ["Maya", "Kenji", "Leila"], a: 2,
     why: "Leila: \"I go there after school with my best friend.\""},
    {q: "Who has already planned their next visit?", opts: ["Maya", "Kenji", "Leila"], a: 1,
     why: "Kenji: \"I've just bought my ticket for the next holiday.\""},
  ]},

'reading-2-4': {
  inst: "For each question, choose the correct answer: A, B or C. Read the three texts first. You can use each letter more than once.",
  texts: [
    {h: "A  Ravi", b: "Last summer my family went camping in the mountains for a week. We drove there in my uncle's old car, which broke down twice on the way! The campsite was very simple – there were no showers, so we washed in the lake. The water was freezing. Every day we walked for hours. My legs hurt at the end of the week, but I felt really fit."},
    {h: "B  Chloe", b: "In April we spent four days in Rome. It was my mum's idea because she studied there when she was young, and she showed us all her favourite places. We visited lots of museums. My brother found them boring, but I loved them. The food was amazing – I ate ice cream every day. I'm going to start learning Italian at school next year."},
    {h: "C  Ahmed", b: "We stayed on a small island for two weeks. To get there, we flew to the capital and then took a boat. The sea was rough and I felt sick. We rented a little house by the beach, and I went snorkelling every morning with my dad. I saw lots of colourful fish and once a turtle! I took hundreds of photos with the underwater camera I got for my birthday."},
  ],
  items: [
    {q: "Whose transport stopped working on the journey?", opts: ["Ravi", "Chloe", "Ahmed"], a: 0,
     why: "Ravi: \"my uncle's old car, which broke down twice on the way\"."},
    {q: "Who went to a place that a parent knew well?", opts: ["Ravi", "Chloe", "Ahmed"], a: 1,
     why: "Chloe: her mum \"studied there when she was young, and she showed us all her favourite places\"."},
    {q: "Who used a present on holiday?", opts: ["Ravi", "Chloe", "Ahmed"], a: 2,
     why: "Ahmed: \"the underwater camera I got for my birthday\"."},
    {q: "Who felt ill while they were travelling?", opts: ["Ravi", "Chloe", "Ahmed"], a: 2,
     why: "Ahmed: \"The sea was rough and I felt sick.\" Ravi's legs hurt, but that was at the END of the week, not while travelling."},
    {q: "Who enjoyed something that a brother or sister didn't?", opts: ["Ravi", "Chloe", "Ahmed"], a: 1,
     why: "Chloe: \"My brother found them boring, but I loved them.\""},
    {q: "Who was fitter after the holiday?", opts: ["Ravi", "Chloe", "Ahmed"], a: 0,
     why: "Ravi: \"I felt really fit.\""},
    {q: "Who is going to learn something new because of the holiday?", opts: ["Ravi", "Chloe", "Ahmed"], a: 1,
     why: "Chloe: \"I'm going to start learning Italian at school next year.\""},
  ]},

'reading-2-5': {
  inst: "For each question, choose the correct answer: A, B or C. Read the three texts first. You can use each letter more than once.",
  texts: [
    {h: "A  Tariq", b: "I joined the chess club when I was eleven because my best friend was in it. He left last year, but I'm still a member. We meet every Tuesday at lunchtime in the maths room. Our teacher, Mr Ross, is a really good player and he's taught me a lot. In March I'm going to play in my first competition, in another city."},
    {h: "B  Grace", b: "Drama club is on Thursdays after school, and it finishes at six, so I always get home late. Every year we do a play for the parents. This year I've got the biggest part, so I have to learn lots of lines – my dad helps me practise at home. I was very shy before I joined, but now I love being on stage."},
    {h: "C  Mei", b: "In coding club we build small robots and teach them to move. The club is new – it only started in September. The school bought ten robot kits, but there are twenty of us, so we work in pairs. I'm not very good at it yet and I often make mistakes, but our teacher says that's how you learn. I'd love to study computer science at university."},
  ],
  items: [
    {q: "Whose club started this school year?", opts: ["Tariq", "Grace", "Mei"], a: 2,
     why: "Mei: \"The club is new – it only started in September.\""},
    {q: "Who gets help from a family member?", opts: ["Tariq", "Grace", "Mei"], a: 1,
     why: "Grace: \"my dad helps me practise at home\"."},
    {q: "Who is going to travel for their activity?", opts: ["Tariq", "Grace", "Mei"], a: 0,
     why: "Tariq: \"my first competition, in another city\"."},
    {q: "Who says they are a different person now?", opts: ["Tariq", "Grace", "Mei"], a: 1,
     why: "Grace: \"I was very shy before I joined, but now I love being on stage.\""},
    {q: "Who has to share things with other members?", opts: ["Tariq", "Grace", "Mei"], a: 2,
     why: "Mei: \"ten robot kits, but there are twenty of us, so we work in pairs\"."},
    {q: "Who joined because of a friend?", opts: ["Tariq", "Grace", "Mei"], a: 0,
     why: "Tariq: \"I joined the chess club … because my best friend was in it.\""},
    {q: "Who wants to study their activity in the future?", opts: ["Tariq", "Grace", "Mei"], a: 2,
     why: "Mei: \"I'd love to study computer science at university.\""},
  ]},

'reading-3-3': {
  inst: "For each question, choose the correct answer: A, B or C.",
  texts: [
    {h: "Radio Green", b: "Every Friday at lunchtime, the students at Green Hill School turn on the radio to listen to their own station, Radio Green. It was started two years ago by fifteen-year-old Ethan Clarke.\n\n\"My uncle works for a radio station in the city. When I visited him there, I thought it was the coolest job in the world,\" says Ethan. \"I asked our head teacher if we could have a station at school. She said yes, but only if I could find enough people to help.\"\n\nThat wasn't easy. At first, only three friends wanted to join. \"We put posters all round the school, but nobody came to our first meeting. Then we played some music in the playground with a microphone, and people got really interested.\" Now there are twenty students in the team.\n\nThe show lasts thirty minutes. There is music, school news and a quiz with prizes. \"The quiz is the most popular part,\" says Ethan. \"Students phone in with the answers, and the winner gets a free lunch from the canteen.\"\n\nEthan is leaving the school next summer. \"I'm a bit sad, but the younger students know what to do now. I'm sure the station will be even better without me!\""},
  ],
  items: [
    {q: "Why did Ethan want to start a radio station?", opts: ["His head teacher asked him to.", "He visited a family member at work.", "His friends wanted to be on the radio."], a: 1,
     why: "He visited his uncle at a radio station and \"thought it was the coolest job in the world\". The head teacher only said yes after Ethan asked (not A)."},
    {q: "What did the head teacher say?", opts: ["Ethan needed other students to help him.", "The station could only play music.", "Ethan should ask his uncle for help."], a: 0,
     why: "\"She said yes, but only if I could find enough people to help.\""},
    {q: "How did more students become interested?", opts: ["They read the posters.", "They came to the first meeting.", "They heard the team in the playground."], a: 2,
     why: "\"We played some music in the playground with a microphone, and people got really interested.\" Nobody came to the first meeting (not B)."},
    {q: "What do listeners like best?", opts: ["the music", "the school news", "the competition"], a: 2,
     why: "\"The quiz is the most popular part.\" A quiz with prizes is a competition."},
    {q: "How does Ethan feel about leaving?", opts: ["He is worried the station will stop.", "He thinks the station will do well after he goes.", "He is happy to leave the school."], a: 1,
     why: "\"I'm sure the station will be even better without me!\" He is \"a bit sad\", so not happy (not C)."},
  ]},

'reading-3-4': {
  inst: "For each question, choose the correct answer: A, B or C.",
  texts: [
    {h: "My job with elephants", b: "Amira Hassan, 24, works at Riverside Zoo, where she looks after the zoo's four elephants.\n\n\"I loved animals when I was a child, but I never thought I'd work with elephants,\" says Amira. \"I wanted to be a vet, but my marks in science weren't good enough. Then I saw an advert for a zookeeper and decided to try.\"\n\nAmira's day starts at seven o'clock. First she checks that all the elephants are well. Then she cleans their house, which takes about two hours. \"People think my job is all about playing with animals, but most of it is cleaning!\" she laughs.\n\nEach elephant eats about 150 kilos of food a day, so feeding them is a big job too. Amira hides fruit around the elephants' garden. \"They have to look for it, like elephants do in the wild. It stops them getting bored.\"\n\nThe youngest elephant, Lulu, was born at the zoo last year. \"She's very naughty. Yesterday she took my hat and threw it in the water! But I love her. Watching her grow up has been the best part of my job.\""},
  ],
  items: [
    {q: "Why didn't Amira become a vet?", opts: ["She didn't like science.", "Her exam results weren't high enough.", "She wanted to work with elephants."], a: 1,
     why: "\"My marks in science weren't good enough.\" She \"never thought\" she'd work with elephants (not C)."},
    {q: "What does Amira say about her job?", opts: ["She spends a lot of time cleaning.", "She plays with the elephants all day.", "She starts work later than other keepers."], a: 0,
     why: "\"Most of it is cleaning!\" B is what PEOPLE think, not what is true."},
    {q: "Why does Amira hide the elephants' food?", opts: ["to give them something interesting to do", "because they eat too much", "so that visitors can't feed them"], a: 0,
     why: "\"It stops them getting bored.\" – looking for food gives them something interesting to do."},
    {q: "What happened yesterday?", opts: ["Lulu fell into the water.", "Lulu took something that belonged to Amira.", "Amira lost her hat in the garden."], a: 1,
     why: "\"She took my hat and threw it in the water!\" The HAT went in the water, not Lulu (not A)."},
    {q: "What is the best thing about the job for Amira?", opts: ["working outside", "feeding the elephants", "seeing a young elephant grow"], a: 2,
     why: "\"Watching her grow up has been the best part of my job.\""},
  ]},

'reading-3-5': {
  inst: "For each question, choose the correct answer: A, B or C.",
  texts: [
    {h: "A writer at twelve", b: "When Noah Fischer was twelve, he did something most adults only dream of – he wrote a book, and a real publisher printed it.\n\nNoah started writing stories when he was eight. \"I was ill and had to stay in bed for two weeks. I got bored of watching TV, so my mum gave me a notebook,\" he says. \"I wrote a story about a dragon who was afraid of fire, and I couldn't stop!\"\n\nHis book, The Secret Station, is about two children who find a train station under their school. It took Noah a year to write. \"I wrote for an hour every evening after my homework. My older sister read every chapter and told me which parts were boring. She was really honest – sometimes too honest!\"\n\nNoah sent the book to five publishers. Four said no. \"I was really disappointed, but my dad told me that famous writers also got lots of letters saying no.\" Then the fifth publisher called. \"I was at football practice, and my mum came running onto the pitch to tell me!\"\n\nNoah is now writing his second book. \"It's about the same two children, but this time they travel back in time.\""},
  ],
  items: [
    {q: "Why did Noah start writing?", opts: ["He had nothing to do while he was ill.", "His teacher gave him a notebook.", "He loved reading stories about dragons."], a: 0,
     why: "He was in bed for two weeks and \"got bored of watching TV\". His MUM gave him the notebook (not B)."},
    {q: "How did Noah's sister help him?", opts: ["She wrote some of the chapters.", "She said which parts were not interesting.", "She helped him with his homework."], a: 1,
     why: "She \"told me which parts were boring\" – boring = not interesting."},
    {q: "How did Noah feel when publishers said no?", opts: ["angry", "sad", "surprised"], a: 1,
     why: "\"I was really disappointed\" – disappointed is a kind of sad."},
    {q: "Where was Noah when he heard the good news?", opts: ["at home", "at school", "at a sports activity"], a: 2,
     why: "\"I was at football practice.\""},
    {q: "What is Noah's new book about?", opts: ["different children at a train station", "a dragon who travels", "the same characters on a new adventure"], a: 2,
     why: "\"It's about the same two children, but this time they travel back in time.\""},
  ]},

'reading-4-3': {
  inst: "For each question, choose the correct answer: A, B or C.",
  texts: [
    {h: "The first bicycles", b: "The first bicycles [1] made in the early 1800s. They didn't have pedals, so people pushed the ground with their feet to [2] forward. Later, inventors added pedals to the front wheel. These bicycles were [3] fast, but they were also dangerous because the front wheel was very big.\n\nThe bicycle we know today, with two wheels of the same [4], appeared in the 1880s. It quickly became popular because it was cheap and easy to ride. For the first time, ordinary people could [5] long distances without a horse.\n\nToday there are more than a billion bicycles in the world, and many cities are building special roads for cyclists to [6] them safer."},
  ],
  items: [
    {q: "Gap 1", opts: ["was", "were", "did"], a: 1,
     why: "\"Bicycles\" is plural, and this is passive (be + made): they WERE made."},
    {q: "Gap 2", opts: ["walk", "carry", "move"], a: 2,
     why: "To MOVE forward = to go forward. You don't \"walk forward\" on a bicycle, and \"carry\" needs an object."},
    {q: "Gap 3", opts: ["quite", "much", "many"], a: 0,
     why: "\"Quite fast\" = fairly fast. \"Much\" goes with comparatives (much faster), and \"many\" goes with plural nouns."},
    {q: "Gap 4", opts: ["big", "size", "tall"], a: 1,
     why: "After \"the same\" we need a noun: the same SIZE. \"Big\" and \"tall\" are adjectives."},
    {q: "Gap 5", opts: ["travel", "visit", "arrive"], a: 0,
     why: "TRAVEL long distances. \"Visit\" needs a place, and we \"arrive at/in\" a place."},
    {q: "Gap 6", opts: ["do", "get", "make"], a: 2,
     why: "MAKE something safer = cause it to be safer."},
  ]},

'reading-4-4': {
  inst: "For each question, choose the correct answer: A, B or C.",
  texts: [
    {h: "Bees", b: "Bees are small insects, but they are very important [1] people. They carry pollen from flower to flower, which [2] plants to grow fruit and vegetables. Without bees, we would have much [3] food to eat.\n\nA group of bees can have up to 60,000 bees, but there is only one queen. Her job is to lay eggs – sometimes more than 1,500 in a [4] day! The other bees look [5] her and collect food.\n\nSadly, the number of bees is falling in many countries. You can help by growing flowers in your garden or [6] your balcony."},
  ],
  items: [
    {q: "Gap 1", opts: ["of", "for", "at"], a: 1,
     why: "Important FOR somebody: important for people."},
    {q: "Gap 2", opts: ["makes", "lets", "helps"], a: 2,
     why: "\"Helps plants TO grow\" – help + to. \"Makes\" and \"lets\" don't take \"to\": makes plants grow, lets plants grow."},
    {q: "Gap 3", opts: ["less", "fewer", "little"], a: 0,
     why: "\"Food\" is uncountable, so much LESS food. \"Fewer\" is for countable nouns (fewer apples)."},
    {q: "Gap 4", opts: ["alone", "single", "only"], a: 1,
     why: "\"In a single day\" = in just one day."},
    {q: "Gap 5", opts: ["at", "for", "after"], a: 2,
     why: "Look AFTER = take care of. Look at = see, look for = try to find."},
    {q: "Gap 6", opts: ["on", "in", "at"], a: 0,
     why: "ON your balcony – a balcony is a surface you stand on."},
  ]},

'reading-4-5': {
  inst: "For each question, choose the correct answer: A, B or C.",
  texts: [
    {h: "Chocolate", b: "People first [1] chocolate more than 3,000 years ago in Central America. But it was very different from the chocolate we eat today. It was a drink, and it [2] bitter, not sweet.\n\nWhen chocolate arrived in Europe in the 1500s, people started [3] sugar to it. For a long time it was very expensive, so only rich people could [4] it.\n\nThe first chocolate bar was made in England in 1847. Today, chocolate is popular all [5] the world. Switzerland is the country where people eat the most – about 9 kilos each a year. That's a [6] of chocolate!"},
  ],
  items: [
    {q: "Gap 1", opts: ["built", "did", "made"], a: 2,
     why: "We MAKE food and drink: people first made chocolate."},
    {q: "Gap 2", opts: ["tasted", "looked", "felt"], a: 0,
     why: "Bitter and sweet are about taste, so it TASTED bitter."},
    {q: "Gap 3", opts: ["putting", "adding", "mixing"], a: 1,
     why: "ADD something TO something. We say \"put sugar IN it\" and \"mix it WITH something\"."},
    {q: "Gap 4", opts: ["pay", "afford", "spend"], a: 1,
     why: "AFFORD = have enough money to buy. \"Pay\" needs \"for\" (pay for it)."},
    {q: "Gap 5", opts: ["along", "through", "over"], a: 2,
     why: "\"All over the world\" is a fixed phrase = everywhere in the world."},
    {q: "Gap 6", opts: ["lot", "many", "much"], a: 0,
     why: "\"A lot of\" = a big amount. \"Many\" and \"much\" don't follow \"a\"."},
  ]},

'reading-5-3': {
  inst: "For each question, write the correct answer. Write ONE word for each gap.",
  texts: [
    {h: "Email from Maria", b: "Hi Jack,\n\nI'm writing to tell you about my new school. I started [1] Monday and I really like it. It's much bigger [2] my old school – there are over a thousand students!\n\nMy teachers are friendly, and I've already made two new friends, Ruby and Kai. We sit together at lunch [3] day.\n\nThe only problem is that the school is a long way from my house, [4] I have to get up at six o'clock. That's really early for me! [5] you ever had to get up that early?\n\nWrite soon and tell me all your news. How [6] your football team doing?\n\nMaria"},
  ],
  items: [
    {q: "Gap 1", a: ["on"],
     why: "ON + day: on Monday."},
    {q: "Gap 2", a: ["than"],
     why: "Comparative + THAN: bigger than."},
    {q: "Gap 3", a: ["every", "each"],
     why: "EVERY day (or each day) = all the days."},
    {q: "Gap 4", a: ["so"],
     why: "\"So\" gives a result: the school is far, SO I get up early."},
    {q: "Gap 5", a: ["have"],
     why: "Present perfect question: HAVE you ever had …?"},
    {q: "Gap 6", a: ["is"],
     why: "Present continuous: How IS your team doing? \"Team\" is singular."},
  ]},

'reading-5-4': {
  inst: "For each question, write the correct answer. Write ONE word for each gap.",
  texts: [
    {h: "Email from Ahmed", b: "Hi everyone,\n\nAs you know, next Friday is Mr Wilson's last day at our school. He's been our teacher [1] five years, so we want to say thank you. Let's give him a present!\n\nI think we should buy him a book about birds, because he loves them. [2] you agree? If everyone gives two pounds, we will have enough money.\n\nPlease bring your money to me before Wednesday. I'll buy the present [3] Thursday after school.\n\nWe can also make him a card. Lucy is very good [4] drawing, so maybe she can design it. Then everyone can write [5] own message inside.\n\nLet me know [6] you have any other ideas!\n\nAhmed"},
  ],
  items: [
    {q: "Gap 1", a: ["for"],
     why: "Present perfect + FOR + a length of time: for five years."},
    {q: "Gap 2", a: ["do"],
     why: "A question in the present simple: DO you agree?"},
    {q: "Gap 3", a: ["on"],
     why: "ON + day: on Thursday."},
    {q: "Gap 4", a: ["at"],
     why: "Good AT something: good at drawing."},
    {q: "Gap 5", a: ["their", "his", "her"],
     why: "A possessive before \"own\": write THEIR own message."},
    {q: "Gap 6", a: ["if"],
     why: "\"Let me know IF you have …\" – a linking word for a condition."},
  ]},

'reading-5-5': {
  inst: "For each question, write the correct answer. Write ONE word for each gap.",
  texts: [
    {h: "Email from Olivia", b: "Hi Grandma,\n\nThank you so much [1] the birthday money! I used it to buy a new pair of trainers. They're blue and white, and they're really comfortable.\n\nI had a great birthday. Mum made a big chocolate cake, and I invited some friends to our house. We watched a film and played games [2] midnight!\n\nAre you coming to visit us in the summer? I hope so!\n\nLove,\nOlivia"},
    {h: "Reply from Grandma", b: "Dear Olivia,\n\nIt sounds [3] you had a lovely birthday. Your mum says the cake was delicious – I'd like [4] try some next time!\n\nYes, Grandpa and I are coming in July. We're going to stay [5] two weeks. I'm going to teach you how to make my famous apple pie. [6] you remember the last one we made?\n\nLove,\nGrandma"},
  ],
  items: [
    {q: "Gap 1", a: ["for"],
     why: "Thank you FOR + something."},
    {q: "Gap 2", a: ["until", "till"],
     why: "UNTIL midnight = up to that time."},
    {q: "Gap 3", a: ["like"],
     why: "\"It sounds LIKE you had …\" = it seems that you had …"},
    {q: "Gap 4", a: ["to"],
     why: "Would like + TO + verb: I'd like to try."},
    {q: "Gap 5", a: ["for"],
     why: "FOR + a length of time: for two weeks."},
    {q: "Gap 6", a: ["do"],
     why: "Present simple question: DO you remember …?"},
  ]},

};
