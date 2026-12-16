// KET Smart – Speaking practice sets (original material, A2 Key 2020 format).
// The browser reads each question aloud (Web Speech API); the student answers out loud,
// can record and play back their answer, then compares it with the example answer and ticks it if theirs was as full.
//   q: the examiner's question · model: an example of a good answer · t: seconds to answer
//   pics (Part 2): five pictures as [emoji, words] · topic: the title above the pictures
// Keys: 'speaking-1' is set 1 for Speaking Part 1, 'speaking-1-2' is set 2, … 'speaking-1-5' is set 5.
window.KET_PRACTICE = window.KET_PRACTICE || {};
Object.assign(window.KET_PRACTICE, {

'speaking-1': {
  inst: "Press Play to hear the examiner's question, then answer out loud before the time runs out. Give a full answer: answer + reason + extra. After each answer, read the example and tick the box if your answer was as full.",
  kind: "speak",
  items: [
    {q: "What's your name?", model: "My name's Lina Haddad.", t: 10},
    {q: "How old are you?", model: "I'm fourteen. My birthday is in March, so I'll be fifteen soon.", t: 15},
    {q: "Where do you live?", model: "I live in Cape Town, in a flat near the sea. I've lived there for three years.", t: 20},
    {q: "Do you study English at school?", model: "Yes, I do. I have English four times a week, and I really enjoy it because our teacher makes the lessons fun.", t: 20},
    {q: "What do you like doing with your friends?", model: "I like going to the park with my friends, because we can play football and chat. Sometimes we go to the cinema at the weekend.", t: 20},
    {q: "Now, please tell me something about your favourite teacher.", model: "My favourite teacher is Mr Ali. He teaches science. He's very kind and he always explains things clearly. Last week we did an experiment with water and colours, and it was amazing. I've learned a lot in his lessons.", t: 40},
  ]},

'speaking-1-2': {
  inst: "Press Play to hear the examiner's question, then answer out loud before the time runs out. Give a full answer: answer + reason + extra. After each answer, read the example and tick the box if your answer was as full.",
  kind: "speak",
  items: [
    {q: "Where do you come from?", model: "I come from Egypt. I was born in Alexandria, but now I live in South Africa.", t: 15},
    {q: "Who do you live with?", model: "I live with my parents and my two younger brothers. We've also got a cat called Luna.", t: 20},
    {q: "What do you usually eat for breakfast?", model: "I usually have eggs and bread, and a glass of orange juice. At the weekend my dad makes pancakes, which I love.", t: 20},
    {q: "Do you like cooking? Why or why not?", model: "Yes, I do. I like cooking because it's relaxing, and my family is happy when I make dinner. I can make a really good pasta.", t: 20},
    {q: "Where do you like to eat with your family?", model: "We like eating at a small fish restaurant near the beach. The food is fresh and we can watch the sea while we eat.", t: 20},
    {q: "Now, please tell me something about your favourite meal.", model: "My favourite meal is my grandmother's chicken with rice. She cooks it every Friday when we visit her. It smells delicious and it has lots of spices. I've tried to make it myself, but hers is always better!", t: 40},
  ]},

'speaking-1-3': {
  inst: "Press Play to hear the examiner's question, then answer out loud before the time runs out. Give a full answer: answer + reason + extra. After each answer, read the example and tick the box if your answer was as full.",
  kind: "speak",
  items: [
    {q: "Do you work or are you a student?", model: "I'm a student. I'm in Grade 9 at a high school in the city centre.", t: 15},
    {q: "How do you get to school every day?", model: "I usually go by bus with my friends. It takes about twenty minutes. When it's sunny, I sometimes cycle.", t: 20},
    {q: "Where did you go on your last holiday?", model: "Last summer I went to Durban with my family. We stayed in a hotel near the beach and swam every day.", t: 20},
    {q: "Do you prefer holidays by the sea or in the mountains? Why?", model: "I prefer the sea, because I love swimming and it's warmer. The mountains are beautiful, but walking all day makes me tired!", t: 20},
    {q: "What do you like to take with you on holiday?", model: "I always take my phone, of course, to take photos, and a good book. I also take my headphones for long journeys.", t: 20},
    {q: "Now, please tell me something about a place you would like to visit.", model: "I'd really like to visit Japan. I've seen lots of pictures of Tokyo, and it looks amazing, with tall buildings and bright lights. I'd also like to try real Japanese food, like sushi. Maybe I'll go there when I finish school.", t: 40},
  ]},

'speaking-1-4': {
  inst: "Press Play to hear the examiner's question, then answer out loud before the time runs out. Give a full answer: answer + reason + extra. After each answer, read the example and tick the box if your answer was as full.",
  kind: "speak",
  items: [
    {q: "What's your favourite day of the week? Why?", model: "My favourite day is Saturday, because there's no school and I can sleep late. In the afternoon I play football with my friends.", t: 20},
    {q: "What sports do you play?", model: "I play basketball in the school team, and I go swimming once a week. I'm not very good at swimming, but I enjoy it.", t: 20},
    {q: "Do you prefer watching sport on TV or playing it? Why?", model: "I prefer playing it, because it's more exciting and it keeps me fit. Watching sport on TV is OK, but sometimes it's boring.", t: 20},
    {q: "What do you usually do at the weekend?", model: "On Saturdays I usually meet my friends in town or play sport. On Sundays I visit my grandparents and do my homework.", t: 20},
    {q: "Have you got a hobby?", model: "Yes, I have. I love drawing, especially animals. I've been drawing since I was six, and I want to have an art class next year.", t: 20},
    {q: "Now, please tell me something about a hobby you would like to try.", model: "I'd love to try surfing. My cousin surfs every weekend, and it looks really exciting. It's quite difficult, so I'd need some lessons first. I think it would be a great way to spend time at the beach and keep fit.", t: 40},
  ]},

'speaking-1-5': {
  inst: "Press Play to hear the examiner's question, then answer out loud before the time runs out. Give a full answer: answer + reason + extra. After each answer, read the example and tick the box if your answer was as full.",
  kind: "speak",
  items: [
    {q: "Where do you usually go shopping?", model: "I usually go to the big shopping centre near my house. There are lots of clothes shops and a great café.", t: 20},
    {q: "What did you buy the last time you went shopping?", model: "Last weekend I bought a new pair of trainers. They're white and very comfortable, and they were in the sale.", t: 20},
    {q: "Do you like buying clothes? Why or why not?", model: "Not really. I find it boring to try on lots of clothes. I prefer buying books or games, because I use them more.", t: 20},
    {q: "How often do you use your phone?", model: "I use it every day, probably for about three hours. I use it to talk to my friends and to listen to music.", t: 20},
    {q: "What do you use the internet for?", model: "I use the internet for my homework, and to watch videos. I also use it to learn English. I watch films with English subtitles.", t: 20},
    {q: "Now, please tell me something about the best present you have ever got.", model: "The best present I've ever got was a bike from my parents for my twelfth birthday. It was a big surprise, because I didn't expect it. I've used it almost every day since then. I ride it to school and to my friends' houses.", t: 40},
  ]},

'speaking-2': {
  inst: "Look at the five pictures. Press Play to hear each question, then answer out loud before the time runs out. Practise with a partner if you can: ask \"What about you?\". After each answer, read the example and tick the box if your answer was as full.",
  kind: "speak",
  pics: [["🎨", "painting"], ["🎸", "playing the guitar"], ["🎮", "playing computer games"], ["🍳", "cooking"], ["📚", "reading"]],
  topic: "Hobbies",
  items: [
    {q: "Here are some pictures of different hobbies. Do you like these different hobbies? Say why or why not.", model: "I really like playing the guitar, because music makes me happy. Cooking is fun too, but I'm not very good at it. I don't like painting very much, because I'm bad at art. What about you? Do you like reading?", t: 60},
    {q: "Do you think painting is fun?", model: "Yes, I think painting is fun, because you can be creative. But it can be messy!", t: 20},
    {q: "Do you think playing computer games is good for you? Why or why not?", model: "I think it's OK for a short time, because it's relaxing. But playing for hours isn't good for your eyes.", t: 20},
    {q: "Which of these hobbies do you like best? Why?", model: "I like reading best, because I can learn about other places and people. I read every night before I go to sleep.", t: 20},
    {q: "Do you prefer doing hobbies alone or with friends? Why?", model: "I prefer doing hobbies with friends, because it's more fun and we can help each other.", t: 20},
    {q: "Would you like to learn a new hobby? Which one?", model: "Yes, I'd like to learn to play the piano. My aunt plays it and it sounds beautiful.", t: 20},
  ]},

'speaking-2-2': {
  inst: "Look at the five pictures. Press Play to hear each question, then answer out loud before the time runs out. Practise with a partner if you can: ask \"What about you?\". After each answer, read the example and tick the box if your answer was as full.",
  kind: "speak",
  pics: [["🏕️", "camping"], ["🏖️", "a beach holiday"], ["🏙️", "visiting a city"], ["🚢", "a holiday on a ship"], ["⛷️", "a skiing holiday"]],
  topic: "Holidays",
  items: [
    {q: "Here are some pictures of different holidays. Do you like these different holidays? Say why or why not.", model: "I love beach holidays, because I can swim and relax in the sun. Camping is exciting, but I don't like sleeping on the ground. A skiing holiday looks fun, but it's very cold! What about you? Do you like visiting cities?", t: 60},
    {q: "Do you think camping is a good holiday? Why or why not?", model: "Yes, I think camping is good, because you are close to nature. But it's not very comfortable.", t: 20},
    {q: "Do you think a holiday on a ship is boring?", model: "No, I don't think so. There are lots of things to do on a big ship, and you can see different places.", t: 20},
    {q: "Which of these holidays do you like best? Why?", model: "I like visiting a city best, because there are lots of museums, shops and restaurants.", t: 20},
    {q: "Do you prefer going on holiday with your family or your friends? Why?", model: "I prefer going with my family, because my parents plan everything and pay for it!", t: 20},
    {q: "Where would you like to go on holiday next year?", model: "Next year I'd like to go to Kenya to see the animals. I've always wanted to see elephants and lions.", t: 20},
  ]},

'speaking-2-3': {
  inst: "Look at the five pictures. Press Play to hear each question, then answer out loud before the time runs out. Practise with a partner if you can: ask \"What about you?\". After each answer, read the example and tick the box if your answer was as full.",
  kind: "speak",
  pics: [["🦁", "going to the zoo"], ["🛍️", "going shopping"], ["🎬", "going to the cinema"], ["🧺", "having a picnic"], ["🏛️", "visiting a museum"]],
  topic: "Weekend activities",
  items: [
    {q: "Here are some pictures of things to do at the weekend. Do you like these different activities? Say why or why not.", model: "I like going to the cinema, because I love watching action films on a big screen. Having a picnic is nice when the weather is good. I don't like going shopping, because it's often crowded. What about you? Do you like going to the zoo?", t: 60},
    {q: "Do you think visiting a museum is interesting?", model: "It depends on the museum. I like science museums, because you can touch things and do experiments.", t: 20},
    {q: "Do you think going to the zoo is fun? Why or why not?", model: "Yes, it's fun, because you can see animals from all over the world. But I feel a bit sad when the animals are in small cages.", t: 20},
    {q: "Which of these activities do you like best? Why?", model: "I like having a picnic best, because I can be outside with my family and eat lots of nice food.", t: 20},
    {q: "What did you do last weekend?", model: "Last weekend I visited my cousins. We played football in the park and then had pizza for dinner.", t: 20},
    {q: "Do you prefer staying at home or going out at the weekend? Why?", model: "I prefer going out, because I'm at home all week doing homework. I need some fresh air!", t: 20},
  ]},

'speaking-2-4': {
  inst: "Look at the five pictures. Press Play to hear each question, then answer out loud before the time runs out. Practise with a partner if you can: ask \"What about you?\". After each answer, read the example and tick the box if your answer was as full.",
  kind: "speak",
  pics: [["🚲", "by bike"], ["🚆", "by train"], ["✈️", "by plane"], ["🚗", "by car"], ["🚶", "on foot"]],
  topic: "Ways to travel",
  items: [
    {q: "Here are some pictures of different ways to travel. Do you like these different ways to travel? Say why or why not.", model: "I like travelling by train, because you can read or look out of the window. Cycling is good exercise, but it's dangerous in busy streets. I don't like flying very much, because I get nervous. What about you? Do you like travelling by car?", t: 60},
    {q: "Do you think travelling by plane is exciting?", model: "Yes, I think it's exciting, because you can go very far very quickly. But airports are often busy and slow.", t: 20},
    {q: "Do you think walking is a good way to travel? Why or why not?", model: "Yes, it's good for short journeys, because it's free and healthy. But it's too slow for long journeys.", t: 20},
    {q: "Which of these ways to travel do you like best? Why?", model: "I like cycling best, because it's fast and it keeps me fit. I cycle to my friend's house every weekend.", t: 20},
    {q: "How do you usually travel to school?", model: "I usually walk to school with my sister. It only takes ten minutes.", t: 20},
    {q: "What was the longest journey you have ever made?", model: "The longest journey I've ever made was a flight to Dubai. It took eight hours, and I watched three films!", t: 20},
  ]},

'speaking-2-5': {
  inst: "Look at the five pictures. Press Play to hear each question, then answer out loud before the time runs out. Practise with a partner if you can: ask \"What about you?\". After each answer, read the example and tick the box if your answer was as full.",
  kind: "speak",
  pics: [["👩‍⚕️", "a doctor"], ["👨‍🍳", "a chef"], ["👩‍✈️", "a pilot"], ["👨‍🏫", "a teacher"], ["👩‍🌾", "a farmer"]],
  topic: "Jobs",
  items: [
    {q: "Here are some pictures of different jobs. Do you think these jobs are interesting? Say why or why not.", model: "I think being a pilot is very interesting, because you can travel all over the world. Being a doctor is important, but it's very difficult and you work long hours. Being a farmer looks hard work. What about you? Would you like to be a chef?", t: 60},
    {q: "Do you think being a teacher is a difficult job?", model: "Yes, I think it's difficult, because students can be noisy and teachers have to mark lots of homework.", t: 20},
    {q: "Do you think being a chef is fun? Why or why not?", model: "Yes, I think it's fun, because you can make new dishes. But kitchens are hot and busy.", t: 20},
    {q: "Which of these jobs would you like to do? Why?", model: "I'd like to be a doctor, because I want to help people. I'm also good at science.", t: 20},
    {q: "What job does someone in your family do?", model: "My mum is a nurse. She works in a big hospital and she often works at night.", t: 20},
    {q: "Is it better to work inside or outside? Why?", model: "I think it's better to work outside, because you get fresh air. But in winter, inside is better!", t: 20},
  ]},

});
