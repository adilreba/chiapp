// HSK 1 okuma parçaları — C: Arkadaş, Hikâye, Çocuk Hikâyesi, Çiçek, Nasihat, Atasözü
// Biçim: [çince, türkçe, ingilizce]
const P = (id, cat, emoji, title, sents) => ({ id, band: "HSK 1", cat, emoji, title, sents });

export const HSK1_C = [
  /* ================= ARKADAŞ KONUŞMASI (4) ================= */
  P("p01", "Arkadaş", "👫", ["我的好朋友", "Benim iyi arkadaşım", "My Good Friend"], [
    ["A：你好！你叫什么名字？", "A: Merhaba! Adın ne?", "A: Hello! What's your name?"],
    ["B：我叫小红，你呢？", "B: Benim adım Xiaohong, ya senin?", "B: My name is Xiaohong. And you?"],
    ["A：我叫小明，认识你很高兴。", "A: Benim adım Xiaoming, tanıştığımıza memnun oldum.", "A: I'm Xiaoming. Nice to meet you."],
    ["B：你也是学生吗？", "B: Sen de öğrenci misin?", "B: Are you a student too?"],
    ["A：是的，我们一起学习汉语吧。", "A: Evet, birlikte Çince çalışalım.", "A: Yes, let's study Chinese together."],
    ["B：好啊，我们是好朋友！", "B: Olur, biz iyi arkadaşız!", "B: Great, we are good friends!"],
  ]),
  P("p02", "Arkadaş", "☎️", ["打电话给朋友", "Arkadaşı aramak", "Calling a Friend"], [
    ["A：喂，你好，我是小明。", "A: Alo, merhaba, ben Xiaoming.", "A: Hello, this is Xiaoming."],
    ["B：你好，小明！你在做什么？", "B: Merhaba Xiaoming! Ne yapıyorsun?", "B: Hi, Xiaoming! What are you doing?"],
    ["A：我在家看书，你呢？", "A: Evde kitap okuyorum, ya sen?", "A: I'm reading at home. And you?"],
    ["B：我在看电视，很没意思。", "B: Televizyon izliyorum, çok sıkıcı.", "B: I'm watching TV. It's boring."],
    ["A：明天一起去公园玩，怎么样？", "A: Yarın birlikte parka gidelim mi?", "A: How about going to the park together tomorrow?"],
    ["B：好的，明天见！", "B: Tamam, yarın görüşürüz!", "B: OK, see you tomorrow!"],
  ]),
  P("p03", "Arkadaş", "⚽", ["周末一起玩", "Hafta sonu birlikte oynamak", "Playing Together at the Weekend"], [
    ["这个周末，我和朋友去玩。", "Bu hafta sonu arkadaşımla oynamaya gidiyoruz.", "This weekend my friend and I go out to play."],
    ["我们先去公园踢足球。", "Önce parka gidip futbol oynuyoruz.", "First we go to the park to play football."],
    ["中午，我们在饭馆吃面条。", "Öğlen lokantada erişte yiyoruz.", "At noon we eat noodles at a restaurant."],
    ["下午，我们去看电影。", "Öğleden sonra film izlemeye gidiyoruz.", "In the afternoon we go to see a movie."],
    ["晚上，我们回家，很累，可是很开心。", "Akşam eve dönüyoruz, çok yorgunuz ama mutluyuz.", "In the evening we go home, tired but happy."],
    ["有朋友的周末真好！", "Arkadaşlarla hafta sonu ne güzel!", "A weekend with friends is great!"],
  ]),
  P("p04", "Arkadaş", "🤝", ["谢谢你，朋友", "Teşekkürler arkadaşım", "Thank You, My Friend"], [
    ["我生病了，没有去学校。", "Hastalandım, okula gidemedim.", "I was sick and didn't go to school."],
    ["我的朋友小红来看我。", "Arkadaşım Xiaohong beni görmeye geldi.", "My friend Xiaohong came to see me."],
    ["她给我带了水果和今天的作业。", "Bana meyve ve bugünkü ödevleri getirdi.", "She brought me fruit and today's homework."],
    ["我说：“谢谢你，你真好！”", "Dedim ki: “Teşekkürler, çok iyisin!”", "I say: “Thank you, you are so kind!”"],
    ["她说：“不客气，我们是朋友。”", "O dedi ki: “Rica ederim, biz arkadaşız.”", "She says: “You're welcome, we are friends.”"],
    ["有这样的朋友，我很高兴。", "Böyle bir arkadaşım olduğu için çok mutluyum.", "I am so happy to have a friend like this."],
  ]),

  /* ================= HİKÂYE (3) ================= */
  P("h01", "Hikâye", "🐶", ["我的小狗", "Benim köpeğim", "My Little Dog"], [
    ["我有一只小狗，它叫来福。", "Bir köpeğim var, adı Laifu.", "I have a little dog called Laifu."],
    ["它的眼睛很大，毛是白色的。", "Gözleri büyük, tüyleri beyaz.", "Its eyes are big and its fur is white."],
    ["每天早上，它在门口等我起床。", "Her sabah kapıda benim kalkmamı bekler.", "Every morning it waits at the door for me to get up."],
    ["下午，我和它去公园玩。", "Öğleden sonra onunla parka gideriz.", "In the afternoon I go to the park with it."],
    ["它很爱跑，也很爱吃肉。", "Koşmayı da et yemeyi de çok sever.", "It loves to run and loves to eat meat."],
    ["来福是我最好的朋友。", "Laifu benim en iyi arkadaşım.", "Laifu is my best friend."],
  ]),
  P("h02", "Hikâye", "🏠", ["我的家", "Benim ailem", "My Family"], [
    ["我家有五口人：爸爸、妈妈、哥哥、妹妹和我。", "Ailemde beş kişiyiz: babam, annem, ağabeyim, kız kardeşim ve ben.", "There are five people in my family: Dad, Mom, my brother, my sister and me."],
    ["爸爸在公司工作，妈妈是老师。", "Babam şirkette çalışıyor, annem öğretmen.", "Dad works at a company and Mom is a teacher."],
    ["哥哥在大学学习，妹妹很小。", "Ağabeyim üniversitede okuyor, kız kardeşim çok küçük.", "My brother studies at university and my sister is very young."],
    ["晚上，我们一起吃饭，说今天的事。", "Akşam birlikte yemek yer, günün olaylarını konuşuruz.", "In the evening we eat together and talk about our day."],
    ["我爱我的家。", "Ailemi seviyorum.", "I love my family."],
  ]),
  P("h03", "Hikâye", "🚌", ["去学校的路上", "Okula giderken", "On the Way to School"], [
    ["每天早上，我坐公共汽车去学校。", "Her sabah otobüsle okula giderim.", "Every morning I take the bus to school."],
    ["车上有很多人，我常常站着。", "Otobüste çok insan var, sık sık ayakta dururum.", "The bus is full, and I often stand."],
    ["有一天，一位老爷爷上车了。", "Bir gün yaşlı bir dede otobüse bindi.", "One day an old grandpa got on the bus."],
    ["我对他说：“爷爷，请坐这儿。”", "Ona dedim ki: “Dede, buyurun buraya oturun.”", "I said to him: “Grandpa, please sit here.”"],
    ["爷爷笑着说：“谢谢你，好孩子。”", "Dede gülerek: “Sağ ol, iyi çocuk.” dedi.", "Grandpa smiled and said: “Thank you, good child.”"],
    ["那天我很高兴。", "O gün çok mutluydum.", "I was very happy that day."],
  ]),

  /* ================= ÇOCUK HİKÂYESİ (4) ================= */
  P("k01", "Çocuk Hikâyesi", "🐰", ["小兔子和月亮", "Küçük tavşan ve ay", "The Little Rabbit and the Moon"], [
    ["晚上，小兔子看到天上有一个大月亮。", "Akşam küçük tavşan gökyüzünde büyük bir ay gördü.", "At night the little rabbit saw a big moon in the sky."],
    ["他说：“月亮真漂亮，我想去玩。”", "Dedi ki: “Ay çok güzel, ona oynamaya gitmek istiyorum.”", "He said: “The moon is so pretty. I want to go and play.”"],
    ["他爬到树上，可是够不到月亮。", "Ağaca tırmandı ama aya uzanamadı.", "He climbed the tree but couldn't reach the moon."],
    ["河里也有一个月亮，小兔子很高兴。", "Nehirde de bir ay vardı, küçük tavşan çok sevindi.", "There was also a moon in the river, and the rabbit was happy."],
    ["可是他一碰，月亮就不见了。", "Ama dokunur dokunmaz ay kayboldu.", "But when he touched it, the moon was gone."],
    ["妈妈笑着说：“月亮在天上，也在你心里。”", "Annesi gülerek: “Ay gökyüzünde de, senin kalbinde de.” dedi.", "Mom smiled and said: “The moon is in the sky and in your heart.”"],
  ]),
  P("k02", "Çocuk Hikâyesi", "🐻", ["小熊找朋友", "Küçük ayı arkadaş arıyor", "Little Bear Looks for Friends"], [
    ["小熊一个人在家，很不高兴。", "Küçük ayı evde tek başına, çok üzgün.", "Little Bear is alone at home and not happy."],
    ["他想：“我要找一个朋友。”", "Düşündü: “Bir arkadaş bulmalıyım.”", "He thought: “I must find a friend.”"],
    ["他看见小鸟，就说：“你好，我们做朋友吧！”", "Küçük kuşu görünce: “Merhaba, arkadaş olalım!” dedi.", "He saw a little bird and said: “Hello, let's be friends!”"],
    ["小鸟说：“好啊，我们一起玩。”", "Küçük kuş: “Olur, birlikte oynayalım.” dedi.", "The bird said: “OK, let's play together.”"],
    ["后来，小猫和小狗也来了。", "Sonra küçük kedi ve küçük köpek de geldi.", "Later the kitten and the puppy came too."],
    ["小熊有了很多朋友，再也不会一个人了。", "Küçük ayı'nın çok arkadaşı oldu, artık yalnız değildi.", "Little Bear had many friends and was never alone again."],
  ]),
  P("k03", "Çocuk Hikâyesi", "🐘", ["大象和小鸟", "Fil ve küçük kuş", "The Elephant and the Little Bird"], [
    ["大象很大，小鸟很小。", "Fil çok büyük, küçük kuş çok küçük.", "The elephant is big and the little bird is small."],
    ["有一天，小鸟的家掉到了地上。", "Bir gün küçük kuşun yuvası yere düştü.", "One day the little bird's home fell to the ground."],
    ["小鸟很难过，在树下哭。", "Küçük kuş çok üzüldü, ağacın altında ağladı.", "The little bird was sad and cried under the tree."],
    ["大象看到了，说：“别哭，我来帮你。”", "Fil gördü ve: “Ağlama, ben yardım ederim.” dedi.", "The elephant saw it and said: “Don't cry, I'll help you.”"],
    ["大象用鼻子把小鸟的家放回树上。", "Fil hortumuyla kuşun yuvasını ağaca geri koydu.", "The elephant used his trunk to put the home back in the tree."],
    ["小鸟说：“谢谢你，大象！”", "Küçük kuş: “Teşekkürler Fil!” dedi.", "The bird said: “Thank you, Elephant!”"],
  ]),
  P("k04", "Çocuk Hikâyesi", "🐱", ["小猫找妈妈", "Yavru kedi annesini arıyor", "The Kitten Looks for Mom"], [
    ["一只小猫在路上哭：“我的妈妈在哪儿？”", "Küçük bir kedi yolda ağlıyordu: “Annem nerede?”", "A kitten cried on the road: “Where is my mom?”"],
    ["小狗听到了，说：“我来帮你找。”", "Köpek duydu ve: “Ben sana yardım ederim.” dedi.", "A puppy heard and said: “I will help you look.”"],
    ["他们先去了河边，没有找到。", "Önce nehir kenarına gittiler, bulamadılar.", "They went to the river first but didn't find her."],
    ["他们又去了公园，还是没有。", "Sonra parka gittiler, yine yoktu.", "They went to the park, still not there."],
    ["最后，他们在家门口看到了猫妈妈。", "Sonunda evin kapısında anne kediyi gördüler.", "At last they saw Mother Cat at the door of the house."],
    ["小猫说：“妈妈！”妈妈笑了。", "Yavru kedi: “Anne!” dedi. Annesi gülümsedi.", "The kitten said: “Mom!” and she smiled."],
  ]),

  /* ================= ÇİÇEK (3) ================= */
  P("l01", "Çiçek", "🌸", ["红花", "Kırmızı çiçek", "The Red Flower"], [
    ["我家的门口有一朵红花。", "Evimizin kapısında kırmızı bir çiçek var.", "There is a red flower at our front door."],
    ["红花很大，也很漂亮。", "Kırmızı çiçek çok büyük ve çok güzel.", "The red flower is big and very pretty."],
    ["每天早上，我给它喝水。", "Her sabah ona su veririm.", "Every morning I give it water."],
    ["太阳出来了，花也笑了。", "Güneş doğdu, çiçek de gülümsedi.", "The sun came out and the flower smiled too."],
    ["小鸟在花的旁边唱歌。", "Küçük kuş çiçeğin yanında şarkı söylüyor.", "A little bird sings next to the flower."],
    ["我喜欢这朵红花。", "Bu kırmızı çiçeği çok seviyorum.", "I love this red flower."],
  ]),
  P("l02", "Çiçek", "🌷", ["妈妈的花园", "Annemin bahçesi", "Mom's Garden"], [
    ["妈妈有一个小花园。", "Annemin küçük bir bahçesi var.", "Mom has a small garden."],
    ["花园里有红花、黄花和白花。", "Bahçede kırmızı, sarı ve beyaz çiçekler var.", "There are red, yellow and white flowers in the garden."],
    ["春天，花都开了，非常漂亮。", "Baharda bütün çiçekler açıyor, çok güzel görünüyor.", "In spring, all the flowers bloom and look beautiful."],
    ["妈妈每天给花浇水。", "Annem her gün çiçekleri suluyor.", "Mom waters the flowers every day."],
    ["我也喜欢和妈妈一起种花。", "Ben de annemle birlikte çiçek dikmeyi severim.", "I also like planting flowers with Mom."],
    ["花园里的花，也是我们的朋友。", "Bahçedeki çiçekler de bizim arkadaşlarımız.", "The flowers in the garden are our friends too."],
  ]),
  P("l03", "Çiçek", "💐", ["送花给妈妈", "Anneye çiçek vermek", "Giving Flowers to Mom"], [
    ["今天是妈妈的生日，我想送她花。", "Bugün annemin doğum günü, ona çiçek vermek istiyorum.", "Today is Mom's birthday and I want to give her flowers."],
    ["我去花店，买了一束红花。", "Çiçekçiye gidip bir demet kırmızı çiçek aldım.", "I go to the flower shop and buy a bunch of red flowers."],
    ["花店的阿姨说：“真是一个好孩子！”", "Çiçekçi teyze: “Ne iyi bir çocuk!” dedi.", "The lady in the shop says: “What a good child!”"],
    ["回到家，我对妈妈说：“生日快乐！”", "Eve dönünce anneme dedim ki: “Doğum günün kutlu olsun!”", "At home, I say to Mom: “Happy birthday!”"],
    ["妈妈看到花，高兴地笑了。", "Annem çiçekleri görünce sevinçle gülümsedi.", "Mom saw the flowers and smiled happily."],
    ["她说：“谢谢你，我最爱的孩子。”", "Dedi ki: “Teşekkürler, en sevdiğim çocuğum.”", "She said: “Thank you, my dearest child.”"],
  ]),

  /* ================= NASİHAT (4) ================= */
  P("t01", "Nasihat", "🛌", ["早睡早起", "Erken yat, erken kalk", "Early to Bed, Early to Rise"], [
    ["爷爷常常对我说：“早睡早起身体好。”", "Dedem bana sık sık: “Erken yatıp erken kalkmak sağlığa iyi gelir.” der.", "Grandpa often tells me: “Early to bed and early to rise is good for health.”"],
    ["晚上九点，我就去睡觉。", "Akşam dokuzda yatarım.", "At nine in the evening I go to bed."],
    ["早上六点，我起床，喝一杯水。", "Sabah altıda kalkar, bir bardak su içerim.", "At six in the morning I get up and drink a glass of water."],
    ["我觉得很舒服，一天都很有力气。", "Kendimi çok rahat hissederim, bütün gün enerjim olur.", "I feel very comfortable and full of energy all day."],
    ["你也早点儿睡觉吧！", "Sen de erken yat!", "You should go to bed early too!"],
  ]),
  P("t02", "Nasihat", "💧", ["多喝水", "Çok su iç", "Drink More Water"], [
    ["医生说：“每天要多喝水。”", "Doktor: “Her gün bol su içmelisin.” dedi.", "The doctor says: “You must drink more water every day.”"],
    ["水对我们的身体很好。", "Su vücudumuz için çok faydalı.", "Water is very good for our bodies."],
    ["早上起床，喝一杯水。", "Sabah kalkınca bir bardak su iç.", "When you get up in the morning, drink a glass of water."],
    ["吃饭以前，喝一点儿水。", "Yemekten önce biraz su iç.", "Before eating, drink a little water."],
    ["不要只喝饮料，也要喝水。", "Sadece gazlı içecek içme, su da iç.", "Don't only drink soft drinks; drink water too."],
    ["多喝水，身体好，心情也好！", "Çok su iç, vücut sağlıklı, ruh hali de iyi olur!", "Drink more water: a healthy body and a good mood!"],
  ]),
  P("t03", "Nasihat", "📖", ["好好学习", "İyi çalış", "Study Well"], [
    ["老师常常对我们说：“好好学习，天天向上。”", "Öğretmenimiz bize sık sık: “İyi çalışın, her gün ilerleyin.” der.", "Our teacher often tells us: “Study hard and improve every day.”"],
    ["学习不要怕难，也不要怕错。", "Öğrenirken zorluktan da hatadan da korkma.", "When learning, don't fear difficulty or mistakes."],
    ["每天学一点儿，就会有很大的进步。", "Her gün biraz öğrenirsen büyük ilerleme olur.", "Learn a little every day and you will make great progress."],
    ["不懂的时候，要问老师和同学。", "Anlamadığın zaman öğretmene ve arkadaşlara sor.", "When you don't understand, ask your teacher and classmates."],
    ["我会好好学习汉语。", "Çinceyi iyi çalışacağım.", "I will study Chinese well."],
  ]),
  P("t04", "Nasihat", "💛", ["对人要好", "İnsanlara iyi davran", "Be Kind to People"], [
    ["妈妈说：“对人要好，大家才会喜欢你。”", "Annem: “İnsanlara iyi davran ki herkes seni sevsin.” der.", "Mom says: “Be kind to people so that everyone will like you.”"],
    ["看到朋友不高兴，要问问他怎么了。", "Arkadaşını üzgün görürsen ona ne olduğunu sor.", "If you see a friend unhappy, ask what's wrong."],
    ["别人帮你，要说“谢谢”。", "Biri sana yardım ederse “Teşekkürler” de.", "When someone helps you, say “thank you”."],
    ["你帮别人，也不要想得到什么。", "Birine yardım edersen karşılığında bir şey bekleme.", "When you help others, don't expect anything in return."],
    ["对人好，自己也会很快乐。", "İnsanlara iyi davranırsan kendin de mutlu olursun.", "If you are kind to people, you will be happy too."],
  ]),

  /* ================= ATASÖZLERİ (10) ================= */
  P("y01", "Atasözü", "👣", ["千里之行，始于足下", "Bin millik yol bir adımla başlar", "A Journey of a Thousand Miles Begins with a Single Step"], [
    ["有一句中国话：“千里之行，始于足下。”", "Bir Çin sözü var: “Bin millik yol bir adımla başlar.”", "There is a Chinese saying: “A journey of a thousand miles begins with a single step.”"],
    ["意思是：做大事要从小事开始。", "Anlamı şu: Büyük işlere küçük işlerle başlanır.", "It means: big things begin with small things."],
    ["我想学好汉语，也要一天一天学。", "Çinceyi iyi öğrenmek istiyorsam gün gün çalışmalıyım.", "If I want to learn Chinese well, I must study day by day."],
    ["今天我学五个汉字，明天再学五个。", "Bugün beş karakter öğrenirim, yarın beş tane daha.", "Today I learn five characters and tomorrow five more."],
    ["慢慢来，我一定会成功。", "Yavaş yavaş ilerleyeceğim, kesinlikle başaracağım.", "Slowly but surely, I will succeed."],
  ]),
  P("y02", "Atasözü", "💪", ["失败是成功之母", "Başarısızlık başarının anasıdır", "Failure Is the Mother of Success"], [
    ["中国人常说：“失败是成功之母。”", "Çinliler sık sık şöyle der: “Başarısızlık başarının anasıdır.”", "Chinese people often say: “Failure is the mother of success.”"],
    ["意思是：错了不要怕，要再试一次。", "Anlamı şu: Yanlış yaptıysan korkma, bir kez daha dene.", "It means: don't be afraid of mistakes; try again."],
    ["小明考试没有考好，他很难过。", "Xiaoming sınavı iyi yapamadı, çok üzüldü.", "Xiaoming didn't do well on the exam and was very sad."],
    ["老师说：“别难过，我们再努力。”", "Öğretmeni: “Üzülme, daha çok çalışalım.” dedi.", "The teacher said: “Don't be sad. Let's work harder.”"],
    ["下一次，小明考得很好。", "Bir sonraki sefer Xiaoming çok iyi yaptı.", "The next time, Xiaoming did very well."],
  ]),
  P("y03", "Atasözü", "🧓", ["活到老，学到老", "Yaşadıkça öğren", "Live and Learn"], [
    ["“活到老，学到老”是一句有名的话。", "“Yaşadıkça öğren” ünlü bir sözdür.", "“Live and learn” is a famous saying."],
    ["意思是：我们一辈子都要学习。", "Anlamı şu: Hayat boyu öğrenmek gerekir.", "It means: we should learn all our lives."],
    ["我的爷爷七十岁了，他还在学英语。", "Dedem yetmiş yaşında ve hâlâ İngilizce öğreniyor.", "My grandpa is seventy years old and still learning English."],
    ["他每天用手机听课，很认真。", "Her gün telefonla ders dinliyor, çok ciddi.", "He listens to lessons on his phone every day, very seriously."],
    ["我也要像爷爷一样，一直学习。", "Ben de dedem gibi hep öğrenmek istiyorum.", "I want to keep learning, just like Grandpa."],
  ]),
  P("y04", "Atasözü", "⏳", ["一寸光阴一寸金", "Zaman altındır", "Time Is Gold"], [
    ["中国有一句话：“一寸光阴一寸金。”", "Çin'de şöyle bir söz var: “Zaman altındır.”", "A Chinese saying goes: “An inch of time is an inch of gold.”"],
    ["意思是：时间很宝贵，不要浪费。", "Anlamı şu: Zaman çok değerlidir, boşa harcama.", "It means: time is precious, don't waste it."],
    ["我以前常常玩手机，玩很长时间。", "Eskiden çok telefonla oynardım, hem de uzun süre.", "I used to play with my phone for a long time."],
    ["现在，我每天先写作业，再玩一会儿。", "Şimdi her gün önce ödevimi yapıp sonra biraz oynuyorum.", "Now I do my homework first and then play a little."],
    ["我觉得自己的时间过得更有意思了。", "Zamanımın daha anlamlı geçtiğini düşünüyorum.", "I feel my time is spent more meaningfully."],
  ]),
  P("y05", "Atasözü", "👀", ["百闻不如一见", "Yüz kere duymaktansa bir kere görmek yeğdir", "Seeing Once Beats Hearing a Hundred Times"], [
    ["“百闻不如一见”是一句老话。", "“Yüz kere duymaktansa bir kere görmek yeğdir” eski bir sözdür.", "“Seeing once is better than hearing a hundred times” is an old saying."],
    ["意思是：听很多次，不如自己看一次。", "Anlamı şu: Çok kez duymaktansa bir kez kendi gözünle görmek daha iyidir.", "It means: it's better to see for yourself once than to hear many times."],
    ["朋友告诉我，北京很大很漂亮。", "Arkadaşım bana Pekin'in çok büyük ve güzel olduğunu söyledi.", "A friend told me that Beijing is big and beautiful."],
    ["去年，我去了北京，真的很美。", "Geçen yıl Pekin'e gittim, gerçekten çok güzeldi.", "Last year I went to Beijing and it was truly beautiful."],
    ["自己去看一看，感觉真的不一样。", "Kendi gözünle görmek gerçekten farklı bir his.", "Seeing it yourself really feels different."],
  ]),
  P("y06", "Atasözü", "🎯", ["熟能生巧", "Pratik ustalığı getirir", "Practice Makes Perfect"], [
    ["老师常常说：“熟能生巧。”", "Öğretmenimiz sık sık: “Pratik ustalığı getirir.” der.", "Our teacher often says: “Practice makes perfect.”"],
    ["意思是：做得多了，就会做得好。", "Anlamı şu: Çok yaparsan iyi yaparsın.", "It means: the more you do it, the better you get."],
    ["我刚开始学写汉字，写得不好看。", "Çince karakter yazmaya yeni başladığımda güzel yazamıyordum.", "When I first began writing characters, they looked bad."],
    ["可是我每天写十个，写了三个月。", "Ama her gün on tane yazdım, üç ay boyunca.", "But I wrote ten every day for three months."],
    ["现在，我写得又快又好。", "Şimdi hem hızlı hem güzel yazıyorum.", "Now I write quickly and well."],
  ]),
  P("y07", "Atasözü", "😊", ["笑一笑，十年少", "Gülümse, on yıl gençleş", "Smile and Look Ten Years Younger"], [
    ["有一句话：“笑一笑，十年少。”", "Bir söz var: “Gülümse, on yıl gençleş.”", "There is a saying: “Smile once, become ten years younger.”"],
    ["意思是：多笑的人，身体好，心情也好。", "Anlamı şu: Çok gülen insanın sağlığı da ruh hali de iyi olur.", "It means: people who smile a lot are healthy and happy."],
    ["我的奶奶每天都笑，她很年轻。", "Büyükannem her gün güler, çok genç görünür.", "My grandma smiles every day and looks very young."],
    ["她对每个人都笑，大家都喜欢她。", "Herkese güler, herkes onu sever.", "She smiles at everyone and everybody likes her."],
    ["我们也多笑一笑吧！", "Hadi biz de daha çok gülelim!", "Let's smile more too!"],
  ]),
  P("y08", "Atasözü", "🛤️", ["多一个朋友，多一条路", "Bir dost fazla, bir yol fazla", "One More Friend, One More Road"], [
    ["中国人说：“多一个朋友，多一条路。”", "Çinliler şöyle der: “Bir dost fazla, bir yol fazla.”", "Chinese people say: “One more friend, one more road.”"],
    ["意思是：朋友越多，帮助越多。", "Anlamı şu: Ne kadar çok arkadaşın olursa o kadar çok yardım görürsün.", "It means: the more friends you have, the more help you get."],
    ["我刚到新学校，一个人也不认识。", "Yeni okula geldiğimde kimseyi tanımıyordum.", "When I started at the new school, I knew nobody."],
    ["后来，我认识了小明和小红。", "Sonra Xiaoming ve Xiaohong ile tanıştım.", "Later I met Xiaoming and Xiaohong."],
    ["他们帮我学习，也和我一起玩。", "Bana çalışmamda yardım ettiler, benimle oynadılar da.", "They helped me study and played with me too."],
    ["我现在很快乐，因为我有朋友。", "Şimdi çok mutluyum çünkü arkadaşlarım var.", "I am very happy now because I have friends."],
  ]),
  P("y09", "Atasözü", "🏆", ["有志者事竟成", "İradesi olan başarır", "Where There's a Will, There's a Way"], [
    ["“有志者事竟成”是一句好话。", "“İradesi olan başarır” güzel bir sözdür.", "“Where there's a will, there's a way” is a good saying."],
    ["意思是：想做一件事，一直努力，就会成功。", "Anlamı şu: Bir şeyi yapmak istersen sürekli çabalarsan başarırsın.", "It means: if you want to do something and keep trying, you will succeed."],
    ["小红想学游泳，可是她很怕水。", "Xiaohong yüzmeyi öğrenmek istedi ama sudan çok korkuyordu.", "Xiaohong wanted to learn to swim but was afraid of water."],
    ["她每个星期去游泳，一次也没有不去。", "Her hafta yüzmeye gitti, bir kez bile gitmemezlik etmedi.", "She went swimming every week, without missing once."],
    ["半年以后，她游得很好。", "Altı ay sonra çok iyi yüzüyordu.", "Half a year later she swam very well."],
  ]),
  P("y10", "Atasözü", "🎁", ["礼轻情意重", "Hediye küçük, gönül büyük", "A Small Gift, Great Affection"], [
    ["中国人常说：“礼轻情意重。”", "Çinliler sık sık: “Hediye küçük, gönül büyük.” der.", "Chinese people often say: “The gift is light but the feeling is deep.”"],
    ["意思是：礼物不贵，可是心意很重要。", "Anlamı şu: Hediye pahalı olmasa da niyet çok önemlidir.", "It means: the gift may be cheap, but the thought matters."],
    ["我没有很多钱，我给朋友做了一张小卡片。", "Çok param yok, arkadaşıma küçük bir kart yaptım.", "I don't have much money, so I made my friend a small card."],
    ["卡片上写着：“生日快乐，谢谢你。”", "Kartta şöyle yazıyordu: “Doğum günün kutlu olsun, teşekkürler.”", "The card said: “Happy birthday, thank you.”"],
    ["朋友很高兴，说这是最好的礼物。", "Arkadaşım çok sevindi, bunun en güzel hediye olduğunu söyledi.", "My friend was very happy and said it was the best gift."],
  ]),
];
