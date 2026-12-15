// KET Smart – Reading practice sets (original material, A2 Key 2020 format).
// To edit a question: change the text, the options, the answer (a) or the explanation (why).
//   a: for multiple choice, the number of the right option, counting from 0 (A = 0, B = 1, C = 2)
//   a: for typed answers (Part 5), a list of accepted words
// In a text, [1] … [6] mark the gaps. A blank line starts a new paragraph.
// Each part can have a second set: 'reading-1-2' is set 2 for Reading Part 1, and so on.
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

};
