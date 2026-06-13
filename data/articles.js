// data/articles.js
// 内置免费分级短文，内容为原创/公共领域改写，可自由使用
// 文章按句子组织，每句含英文(en)和中文翻译(cn)，可整句发音
// 生词在 glossary 中，正文里可点击查看释义

const ARTICLES = [
  {
    id: 'a1',
    title: 'A Cup of Morning Coffee',
    level: '初级',
    sentences: [
      { en: 'Every morning, Tom makes a cup of coffee.', cn: '每天早上，汤姆都会煮一杯咖啡。' },
      { en: 'He likes the warm smell.', cn: '他喜欢那温暖的香气。' },
      { en: 'The coffee helps him wake up.', cn: '咖啡帮助他清醒过来。' },
      { en: 'He drinks it slowly and reads the news.', cn: '他慢慢地喝着，读着新闻。' },
      { en: 'It is a simple and happy way to start the day.', cn: '这是开启新一天的简单又快乐的方式。' }
    ],
    glossary: [
      { word: 'smell', meaning: 'n. 气味' },
      { word: 'wake', meaning: 'v. 醒来' },
      { word: 'slowly', meaning: 'adv. 缓慢地' },
      { word: 'simple', meaning: 'adj. 简单的' }
    ]
  },
  {
    id: 'a2',
    title: 'A Walk in the Park',
    level: '初级',
    sentences: [
      { en: 'On Sunday, Lily takes a walk in the park.', cn: '星期天，莉莉去公园散步。' },
      { en: 'The trees are green and the birds sing.', cn: '树木青翠，鸟儿歌唱。' },
      { en: 'She sees children playing near the lake.', cn: '她看见孩子们在湖边玩耍。' },
      { en: 'The fresh air makes her feel relaxed and calm.', cn: '清新的空气让她感到放松而平静。' }
    ],
    glossary: [
      { word: 'walk', meaning: 'n./v. 散步' },
      { word: 'lake', meaning: 'n. 湖' },
      { word: 'fresh', meaning: 'adj. 新鲜的' },
      { word: 'relaxed', meaning: 'adj. 放松的' },
      { word: 'calm', meaning: 'adj. 平静的' }
    ]
  },
  {
    id: 'a3',
    title: 'Learning a New Language',
    level: '中级',
    sentences: [
      { en: 'Learning a new language takes time and patience.', cn: '学习一门新语言需要时间和耐心。' },
      { en: 'At first, the words seem strange and difficult.', cn: '起初，这些词显得陌生又困难。' },
      { en: 'But with daily practice, you slowly improve.', cn: '但只要每天练习，你会慢慢进步。' },
      { en: 'Reading short stories and listening to native speakers can help a lot.', cn: '阅读短篇故事、听母语者说话会很有帮助。' },
      { en: 'The key is to keep going and not give up.', cn: '关键是坚持下去，不要放弃。' }
    ],
    glossary: [
      { word: 'patience', meaning: 'n. 耐心' },
      { word: 'strange', meaning: 'adj. 陌生的，奇怪的' },
      { word: 'practice', meaning: 'n./v. 练习' },
      { word: 'improve', meaning: 'v. 提高，改善' },
      { word: 'native', meaning: 'adj. 母语的，本地的' }
    ]
  },
  {
    id: 'b1',
    title: 'Why We Need Sleep',
    level: '中级',
    sentences: [
      { en: 'Sleep is one of the most important parts of a healthy life.', cn: '睡眠是健康生活中最重要的部分之一。' },
      { en: 'While we sleep, our brain sorts and stores the things we learned during the day.', cn: '我们睡觉时，大脑会整理并储存白天学到的东西。' },
      { en: 'Most adults need about seven to eight hours of sleep each night.', cn: '大多数成年人每晚需要大约七到八小时的睡眠。' },
      { en: 'When people do not sleep enough, they find it harder to focus and remember things.', cn: '当人们睡眠不足时，会更难集中注意力和记住事情。' },
      { en: 'Experts say a regular routine and less screen time can help us sleep better.', cn: '专家说，规律的作息和减少看屏幕的时间能帮助我们睡得更好。' }
    ],
    glossary: []
  },
  {
    id: 'b2',
    title: 'The Rise of Electric Cars',
    level: '中级',
    sentences: [
      { en: 'Electric cars are becoming more popular around the world.', cn: '电动汽车在世界各地越来越受欢迎。' },
      { en: 'Unlike traditional cars, they do not burn petrol and produce less pollution.', cn: '与传统汽车不同，它们不烧汽油，产生的污染更少。' },
      { en: 'Many governments are encouraging people to buy them.', cn: '许多政府正在鼓励人们购买电动车。' },
      { en: 'However, drivers still worry about the price and where to charge them.', cn: '不过，司机们仍然担心价格以及在哪里充电。' },
      { en: 'As technology improves, experts believe these problems will slowly disappear.', cn: '随着技术进步，专家相信这些问题会慢慢消失。' }
    ],
    glossary: []
  },
  {
    id: 'b3',
    title: 'How Music Affects the Brain',
    level: '高级',
    sentences: [
      { en: 'Music does more than entertain us; it can actually change how we feel and think.', cn: '音乐不只是娱乐我们，它实际上能改变我们的感受和思维。' },
      { en: 'Studies show that listening to music can reduce stress and improve mood.', cn: '研究表明，听音乐可以减轻压力、改善情绪。' },
      { en: 'Some hospitals even use music to help patients recover faster.', cn: '一些医院甚至用音乐帮助病人更快康复。' },
      { en: 'Learning to play an instrument can also strengthen memory and attention.', cn: '学习演奏乐器还能增强记忆力和注意力。' },
      { en: 'In short, music is a powerful tool for both the mind and the body.', cn: '总之，音乐是对身心都很有力的工具。' }
    ],
    glossary: []
  },
  {
    id: 'c1',
    title: 'My Favorite Season',
    level: '初级',
    sentences: [
      { en: 'My favorite season is autumn.', cn: '我最喜欢的季节是秋天。' },
      { en: 'The weather is cool and the sky is clear.', cn: '天气凉爽，天空晴朗。' },
      { en: 'Leaves turn red, yellow, and brown.', cn: '树叶变成红色、黄色和棕色。' },
      { en: 'I like to walk in the park and take photos.', cn: '我喜欢在公园里散步、拍照。' },
      { en: 'Autumn makes me feel calm and happy.', cn: '秋天让我感到平静和快乐。' }
    ],
    glossary: []
  },
  {
    id: 'c2',
    title: 'A Trip to the Zoo',
    level: '初级',
    sentences: [
      { en: 'Last Sunday, my family went to the zoo.', cn: '上周日，我家去了动物园。' },
      { en: 'We saw lions, monkeys, and elephants.', cn: '我们看到了狮子、猴子和大象。' },
      { en: 'My little sister loved the pandas the most.', cn: '我妹妹最喜欢熊猫。' },
      { en: 'We ate lunch under a big tree.', cn: '我们在一棵大树下吃了午饭。' },
      { en: 'It was a fun and tiring day.', cn: '那是既有趣又累人的一天。' }
    ],
    glossary: []
  },
  {
    id: 'c3',
    title: 'How to Make a Sandwich',
    level: '初级',
    sentences: [
      { en: 'Making a sandwich is quick and easy.', cn: '做三明治又快又简单。' },
      { en: 'First, take two pieces of bread.', cn: '首先，拿两片面包。' },
      { en: 'Then add some cheese, meat, and vegetables.', cn: '然后加一些奶酪、肉和蔬菜。' },
      { en: 'Put the two pieces together and cut it in half.', cn: '把两片合起来，切成两半。' },
      { en: 'Now your sandwich is ready to eat.', cn: '现在你的三明治就可以吃了。' }
    ],
    glossary: []
  },
  {
    id: 'd1',
    title: 'The Benefits of Reading',
    level: '中级',
    sentences: [
      { en: 'Reading is one of the best habits a person can have.', cn: '阅读是一个人能拥有的最好习惯之一。' },
      { en: 'It helps us learn new words and ideas.', cn: '它帮助我们学习新词汇和新想法。' },
      { en: 'People who read often have a wider view of the world.', cn: '经常阅读的人对世界有更广阔的视野。' },
      { en: 'Reading before bed can also help you relax.', cn: '睡前阅读还能帮助你放松。' },
      { en: 'Even ten minutes a day can make a big difference.', cn: '哪怕每天十分钟也能带来很大不同。' }
    ],
    glossary: []
  },
  {
    id: 'd2',
    title: 'Working from Home',
    level: '中级',
    sentences: [
      { en: 'More and more people are working from home today.', cn: '如今越来越多的人在家工作。' },
      { en: 'It saves time because there is no need to travel.', cn: '这节省了时间，因为不需要通勤。' },
      { en: 'However, it can be hard to stay focused at home.', cn: '不过，在家很难保持专注。' },
      { en: 'A quiet space and a clear plan can help a lot.', cn: '一个安静的空间和清晰的计划会很有帮助。' },
      { en: 'Many companies now offer this choice to their workers.', cn: '许多公司现在为员工提供这种选择。' }
    ],
    glossary: []
  },
  {
    id: 'd3',
    title: 'The Story of Coffee',
    level: '中级',
    sentences: [
      { en: 'Coffee is one of the most popular drinks in the world.', cn: '咖啡是世界上最受欢迎的饮品之一。' },
      { en: 'People say it was first found in Africa long ago.', cn: '据说它很久以前最早在非洲被发现。' },
      { en: 'A farmer noticed his goats became active after eating the beans.', cn: '一位农民注意到他的山羊吃了咖啡豆后变得活跃。' },
      { en: 'Today, coffee is grown in many warm countries.', cn: '如今，咖啡在许多温暖的国家种植。' },
      { en: 'Millions of people drink it every morning to wake up.', cn: '数百万人每天早上喝咖啡来提神。' }
    ],
    glossary: []
  },
  {
    id: 'd4',
    title: 'Plastic and Our Oceans',
    level: '中级',
    sentences: [
      { en: 'Plastic waste is a serious problem for our oceans.', cn: '塑料垃圾是海洋面临的严重问题。' },
      { en: 'Every year, millions of tons of plastic end up in the sea.', cn: '每年有数百万吨塑料最终进入海洋。' },
      { en: 'Sea animals often mistake plastic for food.', cn: '海洋动物常常把塑料误当成食物。' },
      { en: 'We can help by using less plastic in daily life.', cn: '我们可以通过在日常生活中少用塑料来出一份力。' },
      { en: 'Small changes by many people can protect the ocean.', cn: '许多人的小改变就能保护海洋。' }
    ],
    glossary: []
  },
  {
    id: 'e1',
    title: 'The Power of Habits',
    level: '高级',
    sentences: [
      { en: 'Our daily lives are shaped largely by our habits.', cn: '我们的日常生活在很大程度上由习惯塑造。' },
      { en: 'A habit is a behavior that we repeat almost without thinking.', cn: '习惯是一种我们几乎不假思索就重复的行为。' },
      { en: 'Good habits, such as exercise, can improve our health over time.', cn: '好习惯，比如锻炼，能随着时间改善我们的健康。' },
      { en: 'Bad habits, on the other hand, are often hard to break.', cn: '而坏习惯往往很难戒掉。' },
      { en: 'Experts suggest replacing a bad habit with a better one rather than simply stopping it.', cn: '专家建议用一个更好的习惯来替代坏习惯，而不是单纯地戒掉。' }
    ],
    glossary: []
  },
  {
    id: 'e2',
    title: 'Artificial Intelligence in Daily Life',
    level: '高级',
    sentences: [
      { en: 'Artificial intelligence is no longer just science fiction.', cn: '人工智能不再只是科幻小说。' },
      { en: 'It now appears in phones, cars, and even our homes.', cn: '它如今出现在手机、汽车，甚至我们的家里。' },
      { en: 'AI can recommend music, translate languages, and answer questions.', cn: '人工智能能推荐音乐、翻译语言、回答问题。' },
      { en: 'While it brings convenience, it also raises questions about privacy.', cn: '它带来便利的同时，也引发了关于隐私的疑问。' },
      { en: 'Society must learn to use this powerful tool wisely and fairly.', cn: '社会必须学会明智、公平地使用这个强大的工具。' }
    ],
    glossary: []
  },
  {
    id: 'e3',
    title: 'Why Travel Matters',
    level: '高级',
    sentences: [
      { en: 'Travel is more than just visiting new places.', cn: '旅行不只是去新的地方。' },
      { en: 'It opens our minds to different cultures and ways of life.', cn: '它让我们的心智向不同的文化和生活方式敞开。' },
      { en: 'When we meet people from other countries, we learn to understand them.', cn: '当我们遇到其他国家的人时，我们学会理解他们。' },
      { en: 'Travel also teaches us to be flexible when things go wrong.', cn: '旅行还教会我们在出问题时保持灵活。' },
      { en: 'In the end, the journey often changes us more than the destination.', cn: '到最后，旅程对我们的改变往往比目的地更大。' }
    ],
    glossary: []
  },
  {
    id: 'e4',
    title: 'The Importance of Clean Water',
    level: '高级',
    sentences: [
      { en: 'Clean water is essential for all forms of life.', cn: '干净的水对所有生命形式都至关重要。' },
      { en: 'Yet millions of people around the world still lack safe drinking water.', cn: '然而全世界仍有数百万人缺乏安全的饮用水。' },
      { en: 'Dirty water can spread diseases and harm communities.', cn: '脏水会传播疾病、危害社区。' },
      { en: 'Governments and charities are working to build wells and clean systems.', cn: '政府和慈善机构正在努力修建水井和净水系统。' },
      { en: 'Access to clean water is a basic human right that we must protect.', cn: '获得干净的水是我们必须保护的一项基本人权。' }
    ],
    glossary: []
  },
  {
    id: 'f1',
    title: 'My Best Friend',
    level: '初级',
    sentences: [
      { en: 'My best friend is called Mia.', cn: '我最好的朋友叫米娅。' },
      { en: 'We have known each other since we were five.', cn: '我们从五岁起就认识了。' },
      { en: 'She is kind, funny, and always helps me.', cn: '她善良、有趣，总是帮助我。' },
      { en: 'We like to play games and share secrets.', cn: '我们喜欢玩游戏、分享秘密。' },
      { en: 'A good friend makes every day better.', cn: '一个好朋友让每一天都更美好。' }
    ],
    glossary: []
  },
  {
    id: 'f2',
    title: 'The Lost Key',
    level: '初级',
    sentences: [
      { en: 'One morning, Tom could not find his key.', cn: '一天早上，汤姆找不到他的钥匙。' },
      { en: 'He looked under the bed and behind the door.', cn: '他在床底下和门后面找。' },
      { en: 'His mother asked him to check his coat.', cn: '他妈妈让他检查一下外套。' },
      { en: 'The key was in his pocket all the time.', cn: '钥匙一直都在他的口袋里。' },
      { en: 'Tom laughed and felt a little silly.', cn: '汤姆笑了，觉得自己有点傻。' }
    ],
    glossary: []
  },
  {
    id: 'f3',
    title: 'Rainy Days',
    level: '初级',
    sentences: [
      { en: 'I do not always like rainy days.', cn: '我并不总是喜欢下雨天。' },
      { en: 'But rain is good for plants and rivers.', cn: '但雨水对植物和河流有好处。' },
      { en: 'On rainy days, I stay inside and read.', cn: '下雨天，我待在室内看书。' },
      { en: 'Sometimes I watch the rain from my window.', cn: '有时我从窗户看雨。' },
      { en: 'After the rain, the air smells fresh and clean.', cn: '雨后，空气闻起来清新干净。' }
    ],
    glossary: []
  },
  {
    id: 'f4',
    title: 'Going Shopping',
    level: '初级',
    sentences: [
      { en: 'On Saturday, I went shopping with my mom.', cn: '星期六，我和妈妈去购物。' },
      { en: 'We needed fruit, milk, and some bread.', cn: '我们需要水果、牛奶和一些面包。' },
      { en: 'The store was busy and full of people.', cn: '商店很忙，到处都是人。' },
      { en: 'I helped my mom carry the bags home.', cn: '我帮妈妈把袋子提回家。' },
      { en: 'We were tired but happy.', cn: '我们很累但很开心。' }
    ],
    glossary: []
  },
  {
    id: 'g1',
    title: 'The History of the Internet',
    level: '中级',
    sentences: [
      { en: 'The internet began as a small research project in the 1960s.', cn: '互联网始于 20 世纪 60 年代的一个小型研究项目。' },
      { en: 'At first, only a few computers were connected.', cn: '起初，只有少数几台计算机相连。' },
      { en: 'Over time, the network grew larger and faster.', cn: '随着时间推移，这个网络变得更大、更快。' },
      { en: 'Today, billions of people use it every day.', cn: '如今，数十亿人每天都在使用它。' },
      { en: 'The internet has changed how we work, learn, and talk.', cn: '互联网改变了我们工作、学习和交流的方式。' }
    ],
    glossary: []
  },
  {
    id: 'g2',
    title: 'Healthy Eating',
    level: '中级',
    sentences: [
      { en: 'Eating well is an important part of staying healthy.', cn: '吃得好是保持健康的重要部分。' },
      { en: 'A balanced diet includes fruit, vegetables, and grains.', cn: '均衡的饮食包括水果、蔬菜和谷物。' },
      { en: 'Too much sugar and fat can harm the body.', cn: '过多的糖和脂肪会损害身体。' },
      { en: 'Drinking enough water is also very important.', cn: '喝足够的水也非常重要。' },
      { en: 'Good eating habits start when we are young.', cn: '良好的饮食习惯从年轻时就开始养成。' }
    ],
    glossary: []
  },
  {
    id: 'g3',
    title: 'The Value of Time',
    level: '中级',
    sentences: [
      { en: 'Time is one of the few things we can never get back.', cn: '时间是我们永远无法找回的少数东西之一。' },
      { en: 'Many people waste hours without even noticing.', cn: '许多人甚至没察觉就浪费了好几个小时。' },
      { en: 'Planning our day can help us use time well.', cn: '规划我们的一天能帮助我们好好利用时间。' },
      { en: 'It is also important to rest and enjoy life.', cn: '休息和享受生活也很重要。' },
      { en: 'Using time wisely is a skill worth learning.', cn: '明智地利用时间是一项值得学习的技能。' }
    ],
    glossary: []
  },
  {
    id: 'g4',
    title: 'Animals in Winter',
    level: '中级',
    sentences: [
      { en: 'Winter is a hard season for many animals.', cn: '冬天对许多动物来说是个艰难的季节。' },
      { en: 'Some animals, like bears, sleep through the cold months.', cn: '有些动物，比如熊，会在寒冷的几个月里睡觉。' },
      { en: 'Others, such as birds, fly to warmer places.', cn: '另一些，比如鸟，会飞到更温暖的地方。' },
      { en: 'Animals that stay must find food in the snow.', cn: '留下来的动物必须在雪中寻找食物。' },
      { en: 'Nature has clever ways to help them survive.', cn: '大自然有巧妙的方式帮助它们生存。' }
    ],
    glossary: []
  },
  {
    id: 'g5',
    title: 'The Joy of Cooking',
    level: '中级',
    sentences: [
      { en: 'Cooking at home can be both fun and rewarding.', cn: '在家做饭既有趣又有成就感。' },
      { en: 'You can choose fresh and healthy ingredients.', cn: '你可以选择新鲜健康的食材。' },
      { en: 'Trying new recipes is a great way to learn.', cn: '尝试新食谱是很好的学习方式。' },
      { en: 'Sharing a meal brings family and friends together.', cn: '共享一餐让家人和朋友相聚。' },
      { en: 'A simple dish made with care often tastes the best.', cn: '用心做的简单菜肴往往最美味。' }
    ],
    glossary: []
  },
  {
    id: 'h1',
    title: 'The Mind of a Genius',
    level: '高级',
    sentences: [
      { en: 'Many people wonder what makes a genius different from others.', cn: '许多人好奇是什么让天才与众不同。' },
      { en: 'Research suggests that hard work matters as much as natural talent.', cn: '研究表明，努力和天赋同样重要。' },
      { en: 'Great thinkers often fail many times before they succeed.', cn: '伟大的思想家在成功之前往往失败很多次。' },
      { en: 'Curiosity drives them to ask questions others ignore.', cn: '好奇心驱使他们提出别人忽略的问题。' },
      { en: 'In the end, persistence may be the true secret of genius.', cn: '归根结底，坚持也许才是天才真正的秘密。' }
    ],
    glossary: []
  },
  {
    id: 'h2',
    title: 'Climate Change and Our Future',
    level: '高级',
    sentences: [
      { en: 'Climate change is one of the greatest challenges of our time.', cn: '气候变化是我们这个时代最大的挑战之一。' },
      { en: 'Rising temperatures affect weather, oceans, and wildlife.', cn: '气温上升影响着天气、海洋和野生动物。' },
      { en: 'Scientists warn that we must act quickly to reduce emissions.', cn: '科学家警告，我们必须迅速行动以减少排放。' },
      { en: 'Using clean energy and wasting less can make a difference.', cn: '使用清洁能源、减少浪费能带来改变。' },
      { en: 'The choices we make today will shape the world for our children.', cn: '我们今天做出的选择将塑造孩子们的世界。' }
    ],
    glossary: []
  },
  {
    id: 'h3',
    title: 'The Art of Listening',
    level: '高级',
    sentences: [
      { en: 'Listening well is a skill that many people overlook.', cn: '善于倾听是许多人忽视的一项技能。' },
      { en: 'True listening means paying full attention to another person.', cn: '真正的倾听意味着全神贯注于另一个人。' },
      { en: 'It requires patience and an open mind.', cn: '它需要耐心和开放的心态。' },
      { en: 'When we listen carefully, we understand others more deeply.', cn: '当我们用心倾听时，会更深入地理解他人。' },
      { en: 'Good listeners often build the strongest relationships.', cn: '善于倾听的人往往能建立最牢固的关系。' }
    ],
    glossary: []
  },
  {
    id: 'h4',
    title: 'The Power of a Smile',
    level: '初级',
    sentences: [
      { en: 'A smile is a simple but powerful thing.', cn: '微笑是一件简单却有力的事。' },
      { en: 'It can make a stranger feel welcome.', cn: '它能让陌生人感到受欢迎。' },
      { en: 'Smiling often makes us feel happier too.', cn: '经常微笑也会让我们自己更快乐。' },
      { en: 'It costs nothing but can mean a lot.', cn: '它不花一分钱，却意义重大。' },
      { en: 'So remember to smile at the people around you.', cn: '所以记得对身边的人微笑。' }
    ],
    glossary: []
  }
]

module.exports = { ARTICLES }
