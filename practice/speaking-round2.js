// KET Smart – Speaking practice, bank 2 (original material, A2 Key 2020 format).
// Bank 2 is used in round 2 (and rounds 4, 6 …). Same format as practice/speaking.js.
//   q: the examiner's question · model: an example of a good answer · t: seconds to answer
//   pics (Part 2): five pictures as [emoji, words] · topic: the title above the pictures
// Keys: 'speaking-1-6' is set 1 of bank 2 for Speaking Part 1, … 'speaking-1-10' is set 5.
window.KET_PRACTICE = window.KET_PRACTICE || {};
Object.assign(window.KET_PRACTICE, (() => {
const I1 = "Press Play to hear the examiner's question, then answer out loud before the time runs out. Give a full answer: answer + reason + extra. After each answer, read the example and tick the box if your answer was as full.";
const I2 = "Look at the five pictures. Press Play to hear each question, then answer out loud before the time runs out. Practise with a partner if you can: ask \"What about you?\". After each answer, read the example and tick the box if your answer was as full.";
return {

'speaking-1-6': {
  inst: I1, kind: "speak",
  items: [
    {q: "What's your name? How do you spell your surname?", model: "My name's Karim Haddad. My surname is H-A-double D-A-D.", t: 15},
    {q: "Tell me about the place where you live.", model: "I live in a flat in the city centre. It's on the fourth floor, so I can see the whole street from my window.", t: 20},
    {q: "What do you like about your town?", model: "I like it because there are lots of parks and cafés. It's also very near the sea, so we go to the beach in summer.", t: 20},
    {q: "Is there anything you don't like about your town?", model: "Yes, the traffic. The roads are always busy in the morning, so it takes a long time to get to school.", t: 20},
    {q: "Do you know your neighbours?", model: "Yes, I know some of them. The family next door has a little boy, and I sometimes play football with him.", t: 20},
    {q: "Now, please tell me something about your favourite room in your home.", model: "My favourite room is my bedroom. It isn't very big, but it's mine and it's quiet. I've got a desk by the window where I do my homework, and lots of posters of my favourite football team on the walls. I like listening to music there in the evening.", t: 40},
  ]},

'speaking-1-7': {
  inst: I1, kind: "speak",
  items: [
    {q: "What's your favourite subject at school? Why?", model: "My favourite subject is science, because we do experiments. Our teacher makes it really interesting.", t: 20},
    {q: "Which subject do you find difficult?", model: "I find maths quite difficult, especially when there are lots of numbers. But I'm getting better.", t: 20},
    {q: "What time do you start school?", model: "School starts at eight o'clock. I usually get there at about ten to eight.", t: 15},
    {q: "What do you usually do after school?", model: "After school I go home and have a snack. Then I do my homework, and sometimes I play basketball with my friends.", t: 20},
    {q: "Do you prefer studying alone or with friends? Why?", model: "I prefer studying alone, because it's quieter and I can think better. But for projects it's good to work with friends.", t: 20},
    {q: "Now, please tell me something about your best friend at school.", model: "My best friend is called Lina. We've known each other since we were six. She's very funny and kind, and she always helps me when I have a problem. We sit next to each other in class, and at the weekend we often go to the park together.", t: 40},
  ]},

'speaking-1-8': {
  inst: I1, kind: "speak",
  items: [
    {q: "What's the weather like today?", model: "Today it's sunny but quite cold. There was some rain this morning.", t: 15},
    {q: "What's your favourite season? Why?", model: "My favourite season is spring, because it isn't too hot or too cold, and there are flowers everywhere.", t: 20},
    {q: "What do you like doing when it's hot?", model: "When it's hot, I like going swimming in the sea, or eating ice cream with my friends.", t: 20},
    {q: "What do you do on rainy days?", model: "On rainy days I stay at home. I watch films or play board games with my brother.", t: 20},
    {q: "Do you like spending time outside? Why or why not?", model: "Yes, I love it. I feel happy when I'm outside, and I like walking in the countryside with my family.", t: 20},
    {q: "Now, please tell me something about a special day you remember.", model: "I remember the day my baby sister was born. It was two years ago, in the middle of winter, and it was snowing. My grandmother looked after me while my parents were at the hospital. In the evening we visited them, and I held my sister for the first time. I was so happy.", t: 40},
  ]},

'speaking-1-9': {
  inst: I1, kind: "speak",
  items: [
    {q: "Do you like watching films?", model: "Yes, I do. I usually watch films at home with my family on Friday evenings.", t: 15},
    {q: "What kind of films do you like? Why?", model: "I like funny films, because they make me laugh. I don't like scary films – I can't sleep after them!", t: 20},
    {q: "How often do you go to the cinema?", model: "Not very often – maybe once every two months. Tickets are quite expensive.", t: 15},
    {q: "Do you like reading? What do you read?", model: "Yes, I like reading adventure stories. At the moment I'm reading a book about a boy who lives on an island.", t: 20},
    {q: "What music do you listen to?", model: "I listen to pop music mostly. I listen on my phone when I'm on the bus.", t: 20},
    {q: "Now, please tell me something about a film or TV programme you enjoyed.", model: "Last month I watched a great film about a girl who wants to be a football player. Her family doesn't want her to play, but she practises in secret and in the end she plays for her country. I liked it because it was exciting and the girl never stopped trying. I watched it twice!", t: 40},
  ]},

'speaking-1-10': {
  inst: I1, kind: "speak",
  items: [
    {q: "What do you do to stay healthy?", model: "I try to eat lots of fruit and vegetables, and I walk to school every day.", t: 20},
    {q: "How much sleep do you usually get?", model: "I usually sleep for about eight hours. I go to bed at ten and get up at six.", t: 15},
    {q: "What's your favourite food? Why?", model: "My favourite food is my mum's chicken and rice. It's delicious, and it reminds me of family dinners.", t: 20},
    {q: "Do you play any sports? Which ones?", model: "Yes, I play volleyball in a team at school. We train twice a week and play matches on Saturdays.", t: 20},
    {q: "Would you like to try a new sport? Which one?", model: "I'd like to try surfing, because it looks really exciting. I saw people surfing on holiday last year.", t: 20},
    {q: "Now, please tell me something about what you do on a typical Sunday.", model: "On Sundays I get up late, at about ten o'clock. Then I have a big breakfast with my family. In the afternoon we often visit my grandparents, who live in a village near our town. In the evening I get my bag ready for school and watch some TV before I go to bed.", t: 40},
  ]},

'speaking-2-6': {
  inst: I2, kind: "speak",
  pics: [["⚽", "football"], ["🏊", "swimming"], ["🎾", "tennis"], ["🚴", "cycling"], ["🧘", "yoga"]],
  topic: "Sports",
  items: [
    {q: "Here are some pictures of different sports. Do you like these different sports? Say why or why not.", model: "I really like football, because I can play with my friends and it's exciting. Swimming is good too, but I don't like cold water. I think yoga is a bit boring, because you don't move very fast. What about you? Do you like cycling?", t: 60},
    {q: "Do you think tennis is difficult?", model: "Yes, I think it's quite difficult, because you have to hit the ball at the right time. You need lots of practice.", t: 20},
    {q: "Do you think cycling is a good way to keep fit? Why or why not?", model: "Yes, I do. It's good for your legs and your heart, and you can go to lots of places on your bike.", t: 20},
    {q: "Which of these sports do you like best? Why?", model: "I like swimming best, because I feel relaxed after it. I go to the pool every Saturday.", t: 20},
    {q: "Do you prefer watching sport or doing sport? Why?", model: "I prefer doing sport, because it's more fun. Watching sport on TV can be boring for me.", t: 20},
    {q: "Is it better to do sport in a team or alone? Why?", model: "I think in a team is better, because you can make friends and help each other.", t: 20},
  ]},

'speaking-2-7': {
  inst: I2, kind: "speak",
  pics: [["🐶", "a dog"], ["🐱", "a cat"], ["🐠", "fish"], ["🐦", "a bird"], ["🐹", "a hamster"]],
  topic: "Pets",
  items: [
    {q: "Here are some pictures of different pets. Do you like these different pets? Say why or why not.", model: "I love dogs, because they're friendly and you can play with them outside. Cats are nice too, but they don't always want to play. I don't think fish are very interesting, because you can't touch them. What about you? Would you like a hamster?", t: 60},
    {q: "Do you think a dog is a good pet for a family?", model: "Yes, I do. Dogs love children, and they make everyone go for walks. But they need a lot of time.", t: 20},
    {q: "Do you think a bird is easy to look after? Why or why not?", model: "I think it's quite easy. You only need to give it food and water and clean its cage.", t: 20},
    {q: "Which of these pets would you like to have? Why?", model: "I'd like a cat, because they're soft and quiet, and they can stay at home alone during the day.", t: 20},
    {q: "Have you or your friends got a pet?", model: "Yes, my friend Adam has got two fish. They're orange and they live in a big tank in his bedroom.", t: 20},
    {q: "Is it better to have a pet in a house or a flat? Why?", model: "A house is better, especially with a garden, because animals need space to run.", t: 20},
  ]},

'speaking-2-8': {
  inst: I2, kind: "speak",
  pics: [["🍕", "pizza"], ["🥗", "salad"], ["🍔", "a burger"], ["🍜", "noodles"], ["🍰", "cake"]],
  topic: "Food",
  items: [
    {q: "Here are some pictures of different food. Do you like this different food? Say why or why not.", model: "I like pizza very much, because there are so many different kinds. Salad is healthy, but it isn't very exciting. I love noodles – my favourite restaurant makes really good ones. What about you? Do you like burgers?", t: 60},
    {q: "Do you think burgers are healthy?", model: "No, not really, because they often have a lot of fat. But it's OK to eat one sometimes.", t: 20},
    {q: "Do you think cake is a good food for a party? Why or why not?", model: "Yes, of course! Everyone likes cake, and you can put candles on it for a birthday.", t: 20},
    {q: "Which of this food do you like best? Why?", model: "I like noodles best, because they're quick to make and they taste great with vegetables.", t: 20},
    {q: "Do you like cooking? What can you make?", model: "Yes, I like cooking with my dad. I can make pancakes and a simple pasta dish.", t: 20},
    {q: "Is it better to eat at home or in a restaurant? Why?", model: "I think eating at home is better, because it's cheaper and you can eat what you want.", t: 20},
  ]},

'speaking-2-9': {
  inst: I2, kind: "speak",
  pics: [["📚", "reading books"], ["🎬", "watching films"], ["🎧", "listening to songs"], ["📱", "using an app"], ["🗣️", "talking to people"]],
  topic: "Ways to learn English",
  items: [
    {q: "Here are some pictures of different ways to learn English. Do you think these are good ways to learn English? Say why or why not.", model: "I think watching films is a great way to learn, because you hear how people really speak. Reading books is good for new words, but it can be slow. Using an app is fun, and you can do it on the bus. What about you? Do you like listening to English songs?", t: 60},
    {q: "Do you think learning with an app is useful?", model: "Yes, I think it's useful, because you can practise for a few minutes every day.", t: 20},
    {q: "Do you think talking to people is the best way to learn? Why or why not?", model: "Yes, because you have to think quickly and you learn how to answer. But it can be scary at first.", t: 20},
    {q: "Which of these ways do you like best? Why?", model: "I like listening to songs best, because I can sing along and remember the words easily.", t: 20},
    {q: "How long have you been learning English?", model: "I've been learning English for five years. I started when I was eight, at primary school.", t: 20},
    {q: "Why do you think English is important?", model: "I think it's important because you can talk to people from lots of countries, and it's useful for jobs.", t: 20},
  ]},

'speaking-2-10': {
  inst: I2, kind: "speak",
  pics: [["🏞️", "a park"], ["🛍️", "a shopping centre"], ["🏖️", "the beach"], ["🎳", "a bowling alley"], ["☕", "a café"]],
  topic: "Places to go with friends",
  items: [
    {q: "Here are some pictures of different places to go with friends. Do you like these different places? Say why or why not.", model: "I like going to the park with my friends, because we can play football and it's free. The beach is great in summer, but it's too cold in winter. A shopping centre can be fun, but it's very busy and noisy. What about you? Do you like going bowling?", t: 60},
    {q: "Do you think a café is a good place to meet friends?", model: "Yes, I do, because it's quiet and comfortable, and you can talk for a long time.", t: 20},
    {q: "Do you think bowling is fun? Why or why not?", model: "Yes, I think it's fun, because everyone can play, even if you're not good at sport.", t: 20},
    {q: "Which of these places do you like best? Why?", model: "I like the beach best, because I love swimming and playing volleyball on the sand.", t: 20},
    {q: "Where did you go with your friends last weekend?", model: "Last weekend we went to the cinema in the shopping centre and then had pizza.", t: 20},
    {q: "Do you prefer going out with one friend or with a big group? Why?", model: "I prefer going out with a big group, because it's more fun and there's always someone to talk to.", t: 20},
  ]},

};
})());
