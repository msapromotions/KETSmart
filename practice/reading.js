// KET Smart – Reading practice sets (original material, A2 Key 2020 format).
// To edit a question: change the text, the options, the answer (a) or the explanation (why).
//   a: for multiple choice, the number of the right option, counting from 0 (A = 0, B = 1, C = 2)
//   a: for typed answers (Part 5), a list of accepted words
// In a text, [1] … [6] mark the gaps. A blank line starts a new paragraph.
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

};
