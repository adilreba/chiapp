// HSK 2, 3, 4 okuma parçaları
// Biçim: [çince, türkçe, ingilizce]
const P = (id, band, cat, emoji, title, sents) => ({ id, band, cat, emoji, title, sents });

export const HSK2_4 = [
  /* ================= HSK 2 ================= */
  P("b01", "HSK 2", "Alışveriş", "⌚", ["买手表", "Kol saati almak", "Buying a Watch"], [
    ["我想给爸爸买一块手表。", "Babama bir kol saati almak istiyorum.", "I want to buy a watch for my dad."],
    ["商店里的手表很多，颜色也不一样。", "Mağazada çok kol saati var, renkleri de farklı.", "The shop has many watches in different colors."],
    ["红色的手表比黑色的便宜，可是爸爸喜欢黑色的。", "Kırmızı saat siyahtan ucuz ama babam siyahı seviyor.", "The red watch is cheaper than the black one, but Dad likes black."],
    ["服务员告诉我，这块手表只要三百块。", "Satıcı bana bu saatin sadece üç yüz yuan olduğunu söyledi.", "The clerk told me this watch is only three hundred yuan."],
    ["我觉得有点儿贵，可是它非常好看。", "Biraz pahalı buldum ama çok güzel görünüyordu.", "I thought it was a bit expensive, but it looks very nice."],
    ["我买了黑色的，希望爸爸喜欢。", "Siyahı aldım, umarım babam beğenir.", "I bought the black one and hope Dad likes it."],
  ]),
  P("b02", "HSK 2", "Hava", "🌨️", ["今天比昨天冷", "Bugün dünden soğuk", "Today Is Colder Than Yesterday"], [
    ["昨天天气很好，今天比昨天冷。", "Dün hava çok güzeldi, bugün dünden daha soğuk.", "Yesterday the weather was nice; today is colder than yesterday."],
    ["早上我起床，看见外面下雪了。", "Sabah kalkınca dışarıda kar yağdığını gördüm.", "When I got up in the morning, I saw it was snowing outside."],
    ["我穿上很多衣服，才出门去学校。", "Çok giysi giyip öyle okula çıktım.", "I put on a lot of clothes before going out to school."],
    ["路上的人都走得很慢。", "Yoldaki herkes çok yavaş yürüyordu.", "Everyone on the road walked very slowly."],
    ["到了学校，教室里很暖和。", "Okula varınca sınıfın içi çok sıcaktı.", "When I got to school, the classroom was warm."],
    ["同学们说：“希望明天不要再下雪了！”", "Sınıf arkadaşları dedi ki: “Umarım yarın yine kar yağmaz!”", "My classmates said: “We hope it won't snow again tomorrow!”"],
  ]),
  P("b03", "HSK 2", "Yemek", "🎂", ["生日面条", "Doğum günü eriştesi", "Birthday Noodles"], [
    ["今天是我的生日，我很高兴。", "Bugün benim doğum günüm, çok mutluyum.", "Today is my birthday and I am very happy."],
    ["早上，妈妈给我做了一碗面条。", "Sabah annem bana bir kase erişte yaptı.", "In the morning, Mom made me a bowl of noodles."],
    ["面条很长，妈妈说吃了身体会很好。", "Erişte çok uzundu, annem yersem sağlıklı olacağımı söyledi.", "The noodles were long; Mom said eating them keeps me healthy."],
    ["下午，朋友们来我家玩。", "Öğleden sonra arkadaşlarım bize oynamaya geldi.", "In the afternoon my friends came to my house to play."],
    ["我们一起唱歌，吃蛋糕，还玩了游戏。", "Birlikte şarkı söyledik, pasta yedik, oyun da oynadık.", "We sang together, ate cake and played games."],
    ["这是我最快乐的一个生日。", "Bu benim en mutlu doğum günümdü.", "This was my happiest birthday."],
  ]),
  P("b04", "HSK 2", "Arkadaş", "📞", ["周末去哪儿？", "Hafta sonu nereye?", "Where to at the Weekend?"], [
    ["A：喂，小红，这个周末你有时间吗？", "A: Alo Xiaohong, bu hafta sonu vaktin var mı?", "A: Hello, Xiaohong, are you free this weekend?"],
    ["B：有，你想做什么？", "B: Var, ne yapmak istiyorsun?", "B: Yes. What do you want to do?"],
    ["A：我们去公园跑步，然后去喝咖啡，好吗？", "A: Parkta koşup sonra kahve içmeye gidelim mi?", "A: Shall we run in the park and then have coffee?"],
    ["B：好啊，几点见面？", "B: Olur, saat kaçta buluşalım?", "B: Sure, what time shall we meet?"],
    ["A：早上八点，公园门口见。", "A: Sabah sekizde, parkın kapısında görüşelim.", "A: Eight in the morning, at the park gate."],
    ["B：好的，别忘了带水，明天见！", "B: Tamam, su getirmeyi unutma, yarın görüşürüz!", "B: OK, don't forget to bring water. See you tomorrow!"],
  ]),
  P("b05", "HSK 2", "Atasözü", "🤝", ["一回生，二回熟", "İlk seferde yabancı, ikincide tanıdık", "Strangers the First Time, Friends the Second"], [
    ["中国人常说：“一回生，二回熟。”", "Çinliler sık sık şöyle der: “İlk seferde yabancı, ikincide tanıdık.”", "Chinese people often say: “Strangers the first time, friends the second.”"],
    ["意思是：第一次做的事很难，多做几次就容易了。", "Anlamı şu: İlk yapılan iş zordur, birkaç kez yapınca kolaylaşır.", "It means: the first time is hard, but after a few times it gets easy."],
    ["我第一次和中国人说话，很紧张，说错了很多。", "Çinlilerle ilk konuştuğumda çok gerginlerdim ve çok hata yaptım.", "The first time I spoke with Chinese people I was nervous and made many mistakes."],
    ["可是我每天都说一点儿，现在说得好多了。", "Ama her gün biraz konuştum, şimdi çok daha iyi konuşuyorum.", "But I spoke a little every day and now I speak much better."],
    ["别怕，多试几次，你也可以。", "Korkma, birkaç kez daha dene, sen de yapabilirsin.", "Don't be afraid; try a few more times and you can do it too."],
  ]),

  /* ================= HSK 3 ================= */
  P("b06", "HSK 3", "Doğa", "🍂", ["秋天的公园", "Sonbahar parkı", "The Park in Autumn"], [
    ["秋天来了，公园里的树叶都变黄了。", "Sonbahar geldi, parktaki ağaçların yaprakları sararmış.", "Autumn has come and the leaves in the park have turned yellow."],
    ["地上有很多叶子，踩上去会发出声音。", "Yerde bir sürü yaprak var, üstüne basınca ses çıkarıyor.", "There are many leaves on the ground that make a sound when stepped on."],
    ["天气不冷也不热，特别舒服。", "Hava ne soğuk ne sıcak, çok rahat.", "The weather is neither cold nor hot and feels very comfortable."],
    ["很多人带着孩子来公园散步、照相。", "Birçok insan çocuklarıyla yürüyüş yapmak ve fotoğraf çekmek için parka geliyor.", "Many people bring their children to the park to walk and take photos."],
    ["我和爷爷坐在椅子上，一边喝茶，一边看风景。", "Dedemle bankta oturup çay içerken manzaraya bakıyoruz.", "Grandpa and I sit on a bench, drinking tea and enjoying the view."],
    ["我最喜欢秋天，因为这个季节很安静。", "En çok sonbaharı seviyorum çünkü bu mevsim çok sakin.", "I like autumn most because this season is so quiet."],
  ]),
  P("b07", "HSK 3", "Uygulama", "🎫", ["在网上买火车票", "İnternetten tren bileti almak", "Buying Train Tickets Online"], [
    ["以前买火车票，要去火车站排很长时间的队。", "Eskiden tren bileti için gara gidip uzun süre kuyrukta beklemek gerekirdi.", "In the past you had to queue a long time at the station for a train ticket."],
    ["现在用手机就可以买票，非常方便。", "Şimdi telefonla bilet alınabiliyor, çok kolay.", "Now you can buy tickets with a phone, which is very convenient."],
    ["我先打开应用，选好时间和城市。", "Önce uygulamayı açıp saati ve şehri seçiyorum.", "First I open the app and choose the time and city."],
    ["然后选择座位，再用手机付钱。", "Sonra koltuğu seçip telefonla ödeme yapıyorum.", "Then I choose a seat and pay with my phone."],
    ["几秒钟以后，我就收到了电子票。", "Birkaç saniye sonra elektronik bileti aldım.", "A few seconds later, I received the e-ticket."],
    ["上车的时候，只要给工作人员看一下手机就可以了。", "Trene binerken görevliye telefonu göstermek yeterli.", "When boarding, I just show my phone to the staff."],
  ]),
  P("b08", "HSK 3", "Hikâye", "🧳", ["第一次一个人旅行", "İlk kez tek başıma seyahat", "My First Solo Trip"], [
    ["去年夏天，我第一次一个人去旅行。", "Geçen yaz ilk kez tek başıma seyahate çıktım.", "Last summer I traveled alone for the first time."],
    ["妈妈很担心，每天都给我打电话。", "Annem çok endişelendi, her gün beni aradı.", "Mom was worried and called me every day."],
    ["我坐飞机到了上海，然后换了火车去杭州。", "Uçakla Şanghay'a gittim, sonra trenle Hangzhou'ya geçtim.", "I flew to Shanghai and then took a train to Hangzhou."],
    ["在那里，我认识了几个新朋友，他们带我看了很多地方。", "Orada birkaç yeni arkadaşla tanıştım, beni birçok yere götürdüler.", "There I met some new friends, who took me to see many places."],
    ["虽然有点儿累，可是我学到了很多东西。", "Biraz yorulsam da çok şey öğrendim.", "Although I was a bit tired, I learned a lot."],
    ["这次旅行让我变得更勇敢。", "Bu seyahat beni daha cesur yaptı.", "This trip made me braver."],
  ]),
  P("b09", "HSK 3", "Nasihat", "🏃", ["多运动，身体好", "Spor yap, sağlıklı ol", "Exercise More, Stay Healthy"], [
    ["医生常常对我们说：“要多运动。”", "Doktor bize sık sık: “Çok spor yapmalısınız.” der.", "The doctor often tells us: “You should exercise more.”"],
    ["每天走半个小时，对身体有很大的好处。", "Her gün yarım saat yürümek vücut için çok faydalıdır.", "Walking half an hour a day is very good for the body."],
    ["如果你工作很忙，可以早上起床后跑步。", "Çok meşgulsen sabah kalkınca koşabilirsin.", "If you are busy at work, you can run after getting up in the morning."],
    ["也可以和朋友一起打篮球、游泳。", "Arkadaşlarınla basketbol oynayabilir, yüzebilirsin de.", "You can also play basketball or swim with friends."],
    ["运动以后，你会觉得心情特别好。", "Spordan sonra ruh halinin çok iyi olduğunu hissedersin.", "After exercise you will feel in a great mood."],
    ["从今天开始，我们一起运动吧！", "Bugünden başlayarak birlikte spor yapalım!", "Starting today, let's exercise together!"],
  ]),
  P("b10", "HSK 3", "Atasözü", "🐢", ["不怕慢，就怕站", "Yavaşlıktan değil, durmaktan kork", "Fear Not Slowness, Only Standing Still"], [
    ["中国有一句话：“不怕慢，就怕站。”", "Çin'de şöyle bir söz var: “Yavaşlıktan korkma, durmaktan kork.”", "A Chinese saying goes: “Don't fear being slow, fear standing still.”"],
    ["意思是：做事慢一点儿没关系，最怕的是不做。", "Anlamı şu: Bir işi yavaş yapmak sorun değil, asıl korkulacak şey hiç yapmamaktır.", "It means: being slow doesn't matter; what you should fear is not doing it at all."],
    ["我学汉语的速度不快，每天只学一点点。", "Çince öğrenme hızım yüksek değil, her gün sadece biraz öğreniyorum.", "I don't learn Chinese quickly; I study only a little every day."],
    ["可是一年以后，我已经认识了很多汉字。", "Ama bir yıl sonra birçok karakteri tanır oldum.", "But a year later, I already know many characters."],
    ["只要不停下来，就一定会到达目标。", "Durmadığın sürece mutlaka hedefe ulaşırsın.", "As long as you don't stop, you will certainly reach your goal."],
  ]),

  /* ================= HSK 4 ================= */
  P("b11", "HSK 4", "Yemek", "🥟", ["包饺子", "Mantı yapmak", "Making Dumplings"], [
    ["春节的时候，中国人喜欢全家一起包饺子。", "Bahar Bayramı'nda Çinliler bütün aile olarak mantı yapmayı sever.", "At Spring Festival, Chinese families like to make dumplings together."],
    ["先把面粉和水放在一起，做成面团。", "Önce un ile suyu karıştırıp hamur yapılır.", "First, mix flour and water to make dough."],
    ["然后把肉和蔬菜切碎，放进去当馅儿。", "Sonra et ve sebzeler ince doğranıp iç harcı olarak konur.", "Then chop meat and vegetables and use them as filling."],
    ["奶奶包得又快又漂亮，我却总是包坏。", "Büyükannem hem hızlı hem güzel sarar, ben ise hep bozarım.", "Grandma wraps them quickly and beautifully, but I always make a mess."],
    ["煮好以后，大家围着桌子，一边吃一边聊天。", "Pişince herkes masanın etrafında yiyerek sohbet eder.", "When they are cooked, everyone sits around the table, eating and chatting."],
    ["饺子的味道很好，家人在一起的感觉更好。", "Mantının tadı çok güzel, ailenin bir arada olması daha da güzel.", "The dumplings taste great, and being together is even better."],
  ]),
  P("b12", "HSK 4", "Alışveriş", "🏷️", ["双十一打折", "11 Kasım indirimleri", "Singles' Day Sales"], [
    ["每年十一月十一日，中国的网店都会大打折。", "Her yıl 11 Kasım'da Çin'deki internet mağazaları büyük indirim yapar.", "Every year on November 11, Chinese online shops hold big sales."],
    ["很多人提前把想买的东西放进购物车。", "Birçok kişi almak istediklerini önceden sepete koyar.", "Many people put what they want into their shopping carts in advance."],
    ["半夜十二点一到，大家就开始抢着付款。", "Gece yarısı olunca herkes ödeme yapmak için yarışır.", "As soon as midnight comes, everyone rushes to pay."],
    ["我也买了一件外套，比平时便宜了一半。", "Ben de bir mont aldım, normal fiyatın yarısına geldi.", "I bought a coat too, half the usual price."],
    ["不过，妈妈提醒我：打折的东西不一定都需要。", "Ama annem şunu hatırlattı: İndirimli her şeye ihtiyaç olmayabilir.", "But Mom reminded me: not everything on sale is something you need."],
    ["买东西以前，先想清楚自己真的需要什么。", "Alışverişten önce gerçekten neye ihtiyacın olduğunu iyi düşün.", "Before shopping, think clearly about what you really need."],
  ]),
  P("b13", "HSK 4", "Çocuk Hikâyesi", "🐦", ["乌鸦喝水", "Karga su içiyor", "The Crow Drinks Water"], [
    ["夏天很热，一只乌鸦渴得不得了。", "Yaz çok sıcaktı, bir karga susuzluktan kıvranıyordu.", "It was a hot summer and a crow was terribly thirsty."],
    ["它飞了很久，终于看到一个瓶子，里面有一点儿水。", "Uzun süre uçtu ve sonunda içinde biraz su olan bir şişe gördü.", "It flew for a long time and finally saw a bottle with a little water in it."],
    ["可是瓶口很小，水又很少，乌鸦喝不到。", "Ama şişenin ağzı küçüktü, su da azdı, karga içemedi.", "But the bottle's mouth was small and the water low, so the crow couldn't drink."],
    ["它想了想，找来很多小石头，一个一个放进瓶子里。", "Biraz düşündü, birçok küçük taş bulup tek tek şişeye attı.", "It thought for a moment, found many small stones and dropped them in one by one."],
    ["水慢慢升高了，乌鸦终于喝到了水。", "Su yavaş yavaş yükseldi ve karga sonunda suya kavuştu.", "The water slowly rose and the crow finally got to drink."],
    ["这个故事告诉我们：遇到困难，要动脑筋。", "Bu hikâye bize şunu anlatır: Zorlukla karşılaşınca kafanı çalıştırmalısın.", "This story tells us: when you meet difficulty, use your brain."],
  ]),
  P("b14", "HSK 4", "Nasihat", "⏰", ["好习惯", "İyi alışkanlıklar", "Good Habits"], [
    ["一个人的成功，常常来自小小的好习惯。", "Bir insanın başarısı çoğu zaman küçük iyi alışkanlıklardan gelir.", "A person's success often comes from small good habits."],
    ["比如，每天早上准时起床，不要睡懒觉。", "Örneğin her sabah vaktinde kalkmak, tembellik edip uyumamak.", "For example, getting up on time every morning without oversleeping."],
    ["晚上睡觉以前，先把明天要做的事情写下来。", "Akşam yatmadan önce yarın yapılacak işleri yazmak.", "Before bed, write down what you need to do tomorrow."],
    ["遇到问题，不要马上放弃，要先想办法解决。", "Sorunla karşılaşınca hemen vazgeçme, önce çözüm yolu düşün.", "When you meet a problem, don't give up right away; look for a solution."],
    ["开始的时候也许不容易，但是坚持几个月就会成为习惯。", "Başta kolay olmayabilir ama birkaç ay sürdürürsen alışkanlık olur.", "It may not be easy at first, but after a few months of persistence it becomes a habit."],
    ["好习惯会改变你的生活。", "İyi alışkanlıklar hayatını değiştirir.", "Good habits will change your life."],
  ]),
  P("b15", "HSK 4", "Atasözü", "🌟", ["世上无难事，只怕有心人", "Dünyada zor iş yok, kararlı insan var", "Nothing Is Difficult for a Determined Person"], [
    ["“世上无难事，只怕有心人。”是中国人很喜欢的一句话。", "“Dünyada zor iş yoktur, kararlı insandan korkar.” Çinlilerin çok sevdiği bir sözdür.", "“Nothing in the world is difficult for a determined person” is a saying Chinese people love."],
    ["意思是：只要认真去做，没有做不成的事。", "Anlamı şu: Ciddiyetle çalışırsan başaramayacağın iş yoktur.", "It means: if you put your heart into it, nothing is impossible."],
    ["我的同学小林以前不会游泳，还特别怕水。", "Sınıf arkadaşım Xiaolin eskiden yüzme bilmezdi, sudan da çok korkardı.", "My classmate Xiaolin could not swim before and was very afraid of water."],
    ["他每个周末都去游泳馆练习，从来没有放弃。", "Her hafta sonu havuza pratik yapmaya gitti, hiç vazgeçmedi.", "He went to the pool every weekend to practice and never gave up."],
    ["半年以后，他不但学会了游泳，还参加了比赛。", "Altı ay sonra yalnızca yüzmeyi öğrenmekle kalmadı, yarışmaya da katıldı.", "Six months later he not only learned to swim but also joined a competition."],
  ]),
];
