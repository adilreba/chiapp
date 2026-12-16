// HSK 1 okuma parçaları — B: Hava, Doğa, Sinema, Yemek, Uygulama
// Biçim: [çince, türkçe, ingilizce]
const P = (id, cat, emoji, title, sents) => ({ id, band: "HSK 1", cat, emoji, title, sents });

export const HSK1_B = [
  /* ================= HAVA (4) ================= */
  P("w01", "Hava", "☀️", ["今天天气很好", "Bugün hava çok güzel", "The Weather Is Nice Today"], [
    ["今天天气很好，太阳很大。", "Bugün hava çok güzel, güneş parlıyor.", "The weather is nice today and the sun is bright."],
    ["天上没有云，也没有风。", "Gökyüzünde bulut yok, rüzgâr da yok.", "There are no clouds and no wind."],
    ["我和朋友想去公园玩。", "Arkadaşımla parka gitmek istiyoruz.", "My friend and I want to play in the park."],
    ["公园里有很多人，大家都很高兴。", "Parkta çok insan var, herkes mutlu.", "There are many people in the park and everyone is happy."],
    ["我们在树下坐着，喝水，聊天。", "Ağacın altında oturup su içiyor, sohbet ediyoruz.", "We sit under a tree, drink water and chat."],
    ["好天气，好心情！", "Güzel hava, güzel ruh hali!", "Good weather, good mood!"],
  ]),
  P("w02", "Hava", "🌧️", ["下雨了", "Yağmur yağıyor", "It's Raining"], [
    ["今天下雨了，天很冷。", "Bugün yağmur yağıyor, hava çok soğuk.", "It is raining today and it's very cold."],
    ["我不能去外面玩。", "Dışarıda oynayamıyorum.", "I can't go outside to play."],
    ["妈妈说：“出去的时候要带雨伞。”", "Annem: “Dışarı çıkarken şemsiye al.” dedi.", "Mom says: “Take an umbrella when you go out.”"],
    ["我在家看书，喝热茶。", "Evde kitap okuyor, sıcak çay içiyorum.", "I read at home and drink hot tea."],
    ["下午雨不下了，天又晴了。", "Öğleden sonra yağmur durdu, hava yine açtı.", "In the afternoon the rain stopped and it was sunny again."],
    ["我们看到了一条漂亮的彩虹。", "Çok güzel bir gökkuşağı gördük.", "We saw a beautiful rainbow."],
  ]),
  P("w03", "Hava", "❄️", ["下雪了", "Kar yağıyor", "It's Snowing"], [
    ["早上，我看到外面下雪了。", "Sabah dışarıda kar yağdığını gördüm.", "In the morning I see that it's snowing outside."],
    ["天很冷，可是我很高兴。", "Hava çok soğuk ama çok mutluyum.", "It is very cold, but I am very happy."],
    ["我穿上大衣服，和哥哥出去玩。", "Kalın giysilerimi giyip ağabeyimle oynamaya çıktım.", "I put on warm clothes and go out to play with my brother."],
    ["我们在雪地里做了一个雪人。", "Karda bir kardan adam yaptık.", "We made a snowman in the snow."],
    ["雪人有大眼睛，也有红鼻子。", "Kardan adamın büyük gözleri ve kırmızı bir burnu var.", "The snowman has big eyes and a red nose."],
    ["回家以后，妈妈给我们热牛奶。", "Eve dönünce annem bize sıcak süt verdi.", "When we got home, Mom gave us hot milk."],
  ]),
  P("w04", "Hava", "🌡️", ["天气怎么样？", "Hava nasıl?", "How's the Weather?"], [
    ["A：今天天气怎么样？", "A: Bugün hava nasıl?", "A: How's the weather today?"],
    ["B：今天很热，有三十度。", "B: Bugün çok sıcak, otuz derece var.", "B: It's very hot today, thirty degrees."],
    ["A：明天呢？明天会下雨吗？", "A: Peki yarın? Yarın yağmur yağar mı?", "A: And tomorrow? Will it rain?"],
    ["B：明天不下雨，可是有风。", "B: Yarın yağmur yok ama rüzgâr var.", "B: No rain tomorrow, but it will be windy."],
    ["A：太好了，我们明天去玩吧！", "A: Harika, yarın oynamaya gidelim!", "A: Great, let's go out and play tomorrow!"],
    ["B：好，我们早上八点见。", "B: Olur, sabah sekizde görüşelim.", "B: OK, see you at eight in the morning."],
  ]),

  /* ================= DOĞA (4) ================= */
  P("n01", "Doğa", "⛰️", ["我爱大山", "Dağı seviyorum", "I Love the Mountains"], [
    ["我家的后面有一座大山。", "Evimizin arkasında büyük bir dağ var.", "There is a big mountain behind my house."],
    ["山上有很多树，也有很多花。", "Dağda çok ağaç, çok çiçek var.", "There are many trees and flowers on the mountain."],
    ["春天，山上的花都开了。", "Baharda dağdaki çiçekler açar.", "In spring, all the flowers on the mountain bloom."],
    ["周末，我和爸爸去爬山。", "Hafta sonu babamla dağa tırmanıyoruz.", "At the weekend, Dad and I climb the mountain."],
    ["山上的空气很好，我很喜欢。", "Dağın havası çok güzel, çok seviyorum.", "The air on the mountain is great and I love it."],
    ["我爱大山，也爱大自然。", "Dağı da doğayı da seviyorum.", "I love mountains and I love nature."],
  ]),
  P("n02", "Doğa", "🏞️", ["小河", "Küçük nehir", "The Little River"], [
    ["学校的前面有一条小河。", "Okulun önünde küçük bir nehir var.", "There is a little river in front of our school."],
    ["河里的水很清，也很凉。", "Nehrin suyu berrak ve serin.", "The water in the river is clear and cool."],
    ["河里有小鱼，在水里游来游去。", "Nehirde küçük balıklar suda yüzüp duruyor.", "Little fish swim around in the water."],
    ["河的两边有绿色的树。", "Nehrin iki yanında yeşil ağaçlar var.", "There are green trees on both sides of the river."],
    ["下课以后，我常常去河边玩。", "Dersten sonra sık sık nehir kenarında oynarım.", "After class I often go to play by the river."],
    ["我喜欢看水，也喜欢听水的声音。", "Suyu izlemeyi de sesini dinlemeyi de severim.", "I like to watch the water and listen to its sound."],
  ]),
  P("n03", "Doğa", "🌳", ["公园里的树", "Parktaki ağaçlar", "Trees in the Park"], [
    ["我家旁边有一个大公园。", "Evimizin yanında büyük bir park var.", "There is a big park next to my home."],
    ["公园里有很多高高的树。", "Parkta çok sayıda uzun ağaç var.", "There are many tall trees in the park."],
    ["春天，树是绿的；秋天，树是黄的。", "Baharda ağaçlar yeşil, sonbaharda sarı olur.", "In spring the trees are green; in autumn they are yellow."],
    ["小鸟在树上唱歌。", "Küçük kuşlar ağaçta şarkı söylüyor.", "Little birds sing in the trees."],
    ["爷爷常常在树下看书。", "Dedem sık sık ağacın altında kitap okur.", "Grandpa often reads under the trees."],
    ["我也喜欢坐在树下，听小鸟唱歌。", "Ben de ağacın altında oturup kuşları dinlemeyi severim.", "I also like to sit under a tree and listen to the birds."],
  ]),
  P("n04", "Doğa", "🌙", ["太阳和月亮", "Güneş ve ay", "The Sun and the Moon"], [
    ["白天，天上有太阳。", "Gündüz gökyüzünde güneş var.", "In the daytime, there is the sun in the sky."],
    ["太阳很大，也很热。", "Güneş çok büyük ve çok sıcak.", "The sun is big and very hot."],
    ["晚上，天上有月亮和星星。", "Geceleri gökyüzünde ay ve yıldızlar var.", "At night, there are the moon and stars in the sky."],
    ["月亮很圆，也很亮。", "Ay çok yuvarlak ve çok parlak.", "The moon is round and very bright."],
    ["我和妈妈坐在家门口看月亮。", "Annemle kapının önünde oturup aya baktık.", "Mom and I sat at the door and looked at the moon."],
    ["太阳和月亮都是我们的好朋友。", "Güneş de ay da bizim iyi dostlarımız.", "The sun and the moon are both our good friends."],
  ]),

  /* ================= SİNEMA (3) ================= */
  P("c01", "Sinema", "🎬", ["看电影", "Film izlemek", "Watching a Movie"], [
    ["星期六晚上，我想去看电影。", "Cumartesi akşamı sinemaya gitmek istiyorum.", "On Saturday evening I want to go to see a movie."],
    ["我给好朋友打电话。", "İyi arkadaşımı aradım.", "I call my good friend."],
    ["我问：“你想和我一起去吗？”", "Sordum: “Benimle gelmek ister misin?”", "I ask: “Do you want to go with me?”"],
    ["朋友说：“好啊，几点？”", "Arkadaşım: “Olur, saat kaçta?” dedi.", "My friend says: “Sure, what time?”"],
    ["我说：“晚上七点，在电影院前面见。”", "Dedim ki: “Akşam yedide sinemanın önünde buluşalım.”", "I say: “Seven in the evening, meet in front of the cinema.”"],
    ["这个电影很好看，我们都很喜欢。", "Bu film çok güzeldi, ikimiz de çok sevdik.", "The movie was very good and we both loved it."],
  ]),
  P("c02", "Sinema", "🍿", ["在电影院", "Sinemada", "At the Cinema"], [
    ["我和妈妈来到电影院。", "Annemle sinemaya geldik.", "Mom and I arrive at the cinema."],
    ["妈妈去买电影票，我去买水。", "Annem bilet almaya gitti, ben de su almaya.", "Mom buys the tickets and I buy water."],
    ["电影票一张四十块钱。", "Bilet tanesi kırk yuan.", "A movie ticket is forty yuan each."],
    ["我们坐在前面，看得很清楚。", "Önde oturduk, çok net gördük.", "We sat in front and could see clearly."],
    ["电影开始了，大家都不说话。", "Film başladı, herkes sustu.", "The movie starts and everyone stops talking."],
    ["看完电影，我们很高兴。", "Filmi izledikten sonra çok mutlu olduk.", "After the movie, we were very happy."],
  ]),
  P("c03", "Sinema", "📺", ["我最喜欢的电影", "En sevdiğim film", "My Favorite Movie"], [
    ["我最喜欢的电影是中国电影。", "En sevdiğim film bir Çin filmi.", "My favorite movie is a Chinese movie."],
    ["电影里有一只可爱的小熊猫。", "Filmde sevimli bir küçük panda var.", "In the movie there is a cute little panda."],
    ["小熊猫很爱吃东西，也很爱笑。", "Küçük panda yemeyi de gülmeyi de çok sever.", "The little panda loves to eat and to laugh."],
    ["我看了三次这个电影。", "Bu filmi üç kez izledim.", "I have watched this movie three times."],
    ["我想把它介绍给我的朋友。", "Onu arkadaşlarıma tanıtmak istiyorum.", "I want to introduce it to my friends."],
    ["你也来看看吧，真的很好看！", "Sen de gel izle, gerçekten çok güzel!", "You should watch it too, it's really good!"],
  ]),

  /* ================= YEMEK (4) ================= */
  P("f01", "Yemek", "🍚", ["我爱吃米饭", "Pilav yemeyi severim", "I Love Rice"], [
    ["我是中国人，我爱吃米饭。", "Ben Çinliyim, pilav yemeyi severim.", "I am Chinese and I love to eat rice."],
    ["早上，我喝一杯牛奶，吃一个鸡蛋。", "Sabah bir bardak süt içer, bir yumurta yerim.", "In the morning I drink a glass of milk and eat an egg."],
    ["中午，我和同学一起吃米饭和菜。", "Öğlen sınıf arkadaşlarımla pilav ve sebze yerim.", "At noon I eat rice and vegetables with my classmates."],
    ["晚上，妈妈做鱼和西红柿。", "Akşam annem balık ve domates yemeği yapar.", "In the evening Mom makes fish and tomatoes."],
    ["我们一家人一起吃饭，很开心。", "Bütün ailemiz birlikte yemek yer, çok güzel.", "Our whole family eats together and is happy."],
  ]),
  P("f02", "Yemek", "🍜", ["在饭馆点菜", "Lokantada sipariş", "Ordering at a Restaurant"], [
    ["服务员：你好，请问你们几位？", "Garson: Merhaba, kaç kişisiniz?", "Waiter: Hello, how many of you are there?"],
    ["我：我们三个人，请给我们菜单。", "Ben: Üç kişiyiz, lütfen menüyü verin.", "Me: Three of us. Please give us the menu."],
    ["我们想吃一个鱼，一个菜，还有米饭。", "Bir balık, bir sebze yemeği ve pilav istiyoruz.", "We want a fish dish, a vegetable dish and rice."],
    ["服务员：你们想喝什么？", "Garson: Ne içmek istersiniz?", "Waiter: What would you like to drink?"],
    ["我：请给我们三杯茶。", "Ben: Lütfen bize üç çay getirin.", "Me: Please give us three cups of tea."],
    ["菜很好吃，我们吃得很开心。", "Yemekler çok lezzetliydi, çok keyifle yedik.", "The food was delicious and we ate happily."],
  ]),
  P("f03", "Yemek", "🥟", ["和妈妈做饭", "Annemle yemek yapmak", "Cooking with Mom"], [
    ["星期天，我想和妈妈一起做饭。", "Pazar günü annemle birlikte yemek yapmak istiyorum.", "On Sunday I want to cook with Mom."],
    ["妈妈说：“好，你先洗菜。”", "Annem: “Tamam, önce sebzeleri yıka.” dedi.", "Mom says: “OK, first wash the vegetables.”"],
    ["我洗了西红柿和鸡蛋。", "Domatesleri ve yumurtaları yıkadım.", "I washed the tomatoes and the eggs."],
    ["妈妈做了一个西红柿鸡蛋汤。", "Annem domatesli yumurtalı bir çorba yaptı.", "Mom made a tomato and egg soup."],
    ["汤很热，也很好喝。", "Çorba sıcak ve çok lezzetliydi.", "The soup was hot and tasted great."],
    ["我说：“妈妈，我爱你！”", "Dedim ki: “Anne, seni seviyorum!”", "I say: “Mom, I love you!”"],
  ]),
  P("f04", "Yemek", "🥛", ["早饭", "Kahvaltı", "Breakfast"], [
    ["早饭很重要，我每天都吃早饭。", "Kahvaltı çok önemli, her gün kahvaltı yaparım.", "Breakfast is important, so I eat it every day."],
    ["我喜欢吃面包，也喜欢吃鸡蛋。", "Ekmek yemeyi de yumurta yemeyi de severim.", "I like bread and I like eggs."],
    ["我还要喝一杯热牛奶。", "Ayrıca bir bardak sıcak süt içerim.", "I also drink a glass of hot milk."],
    ["爸爸喝茶，妈妈喝水。", "Babam çay, annem su içer.", "Dad drinks tea and Mom drinks water."],
    ["吃完早饭，我们一起去学校和公司。", "Kahvaltıdan sonra birlikte okula ve işe gideriz.", "After breakfast we go to school and work."],
  ]),

  /* ================= UYGULAMA (3) ================= */
  P("a01", "Uygulama", "📲", ["用手机学汉语", "Telefonla Çince öğrenmek", "Learning Chinese with a Phone"], [
    ["我的手机里有一个学汉语的应用。", "Telefonumda Çince öğreten bir uygulama var.", "My phone has an app for learning Chinese."],
    ["我每天早上学十个新词。", "Her sabah on yeni kelime öğreniyorum.", "Every morning I learn ten new words."],
    ["应用里有声音，也有图片。", "Uygulamada hem ses hem resim var.", "The app has sound and pictures."],
    ["我可以一边听，一边说。", "Hem dinleyip hem konuşabiliyorum.", "I can listen and speak at the same time."],
    ["晚上我玩小游戏，复习汉字。", "Akşam küçük oyunlar oynayıp karakterleri tekrar ediyorum.", "In the evening I play little games to review characters."],
    ["用手机学汉语很方便，也很好玩。", "Telefonla Çince öğrenmek hem kolay hem eğlenceli.", "Learning Chinese with a phone is easy and fun."],
  ]),
  P("a02", "Uygulama", "🗺️", ["用地图找路", "Haritayla yol bulmak", "Finding the Way with a Map"], [
    ["我想去一家新的饭馆，可是我不知道在哪儿。", "Yeni bir lokantaya gitmek istiyorum ama nerede bilmiyorum.", "I want to go to a new restaurant, but I don't know where it is."],
    ["我打开手机上的地图。", "Telefonumdaki haritayı açıyorum.", "I open the map on my phone."],
    ["我写上饭馆的名字。", "Lokantanın adını yazıyorum.", "I type in the name of the restaurant."],
    ["地图说：“向前走五百米，然后向右。”", "Harita diyor ki: “Beş yüz metre ileri gidin, sonra sağa dönün.”", "The map says: “Go forward 500 meters, then turn right.”"],
    ["我走了十分钟，就找到了。", "On dakika yürüdüm ve buldum.", "I walked for ten minutes and found it."],
    ["这个应用真好用，谢谢它！", "Bu uygulama gerçekten çok işe yarıyor, sağ olsun!", "This app is really useful, thank you!"],
  ]),
  P("a03", "Uygulama", "💬", ["给朋友发信息", "Arkadaşa mesaj atmak", "Sending a Message to a Friend"], [
    ["我的朋友在中国，我在家。", "Arkadaşım Çin'de, ben evdeyim.", "My friend is in China and I am at home."],
    ["我们不能见面，可是可以发信息。", "Buluşamıyoruz ama mesajlaşabiliyoruz.", "We can't meet, but we can send messages."],
    ["我用手机写：“你好，你在做什么？”", "Telefonla yazıyorum: “Merhaba, ne yapıyorsun?”", "I type on my phone: “Hello, what are you doing?”"],
    ["朋友说：“我在吃饭，你呢？”", "Arkadaşım: “Yemek yiyorum, ya sen?” dedi.", "My friend says: “I'm eating. And you?”"],
    ["我们还可以打视频电话。", "Görüntülü de konuşabiliyoruz.", "We can also make video calls."],
    ["我看到她，她也看到我，我们都笑了。", "Ben onu gördüm, o da beni gördü, ikimiz de güldük.", "I see her and she sees me and we both laugh."],
  ]),
];
