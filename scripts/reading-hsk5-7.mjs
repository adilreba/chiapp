// HSK 5, 6, 7 okuma parçaları
// Biçim: [çince, türkçe, ingilizce]
const P = (id, band, cat, emoji, title, sents) => ({ id, band, cat, emoji, title, sents });

export const HSK5_7 = [
  /* ================= HSK 5 ================= */
  P("b16", "HSK 5", "Hikâye", "🐴", ["塞翁失马", "Saiweng'in atı", "The Old Man Who Lost His Horse"], [
    ["很久以前，边境上住着一位老人，大家叫他塞翁。", "Çok eskiden sınır bölgesinde yaşlı bir adam yaşardı, herkes ona Saiweng derdi.", "Long ago an old man lived on the frontier, and everyone called him Saiweng."],
    ["有一天，他的马突然跑丢了，邻居们都来安慰他。", "Bir gün atı birden kayboldu, komşuları onu teselli etmeye geldi.", "One day his horse suddenly ran away and his neighbors came to comfort him."],
    ["塞翁却笑着说：“这也许不是坏事。”", "Ama Saiweng gülerek: “Bu belki de kötü bir şey değildir.” dedi.", "But Saiweng smiled and said: “This may not be a bad thing.”"],
    ["过了几个月，那匹马竟然带着一群好马回来了。", "Birkaç ay sonra o at yanında bir sürü güzel atla geri döndü.", "A few months later, the horse came back with a group of fine horses."],
    ["后来，他的儿子骑马时摔断了腿，邻居们又来安慰他。", "Sonra oğlu ata binerken bacağını kırdı, komşular yine onu teselli etmeye geldi.", "Later his son fell from a horse and broke his leg, and the neighbors came to comfort him again."],
    ["不久战争开始，年轻人都去当兵，只有他的儿子因为腿伤留在了家里。", "Kısa süre sonra savaş çıktı, gençler askere gitti; sadece onun oğlu bacağı yüzünden evde kaldı.", "Soon war broke out and the young men joined the army, but his son stayed home because of his leg."],
    ["这个故事告诉我们：好事可能变成坏事，坏事也可能变成好事。", "Bu hikâye bize iyi şeyin kötüye, kötü şeyin iyiye dönebileceğini anlatır.", "The story teaches that good things may turn bad and bad things may turn good."],
  ]),
  P("b17", "HSK 5", "Çocuk Hikâyesi", "🐢", ["龟兔赛跑", "Kaplumbağa ile tavşanın yarışı", "The Tortoise and the Hare"], [
    ["兔子跑得非常快，所以总是看不起别人。", "Tavşan çok hızlı koşardı, bu yüzden hep başkalarını küçümserdi.", "The hare ran very fast, so he always looked down on others."],
    ["有一天，他笑乌龟爬得太慢，乌龟说：“我们来比赛吧！”", "Bir gün kaplumbağaya yavaş olduğu için güldü, kaplumbağa: “Hadi yarışalım!” dedi.", "One day he laughed at the tortoise for being slow, and the tortoise said: “Let's have a race!”"],
    ["比赛开始以后，兔子一下子就跑到了前面。", "Yarış başlar başlamaz tavşan bir anda öne geçti.", "After the race began, the hare shot ahead at once."],
    ["他回头一看，乌龟还在很远的地方，就躺在树下睡着了。", "Dönüp baktığında kaplumbağa çok uzaktaydı, ağacın altında uzanıp uyuyakaldı.", "He looked back and saw the tortoise far away, so he lay under a tree and fell asleep."],
    ["乌龟一步一步，从不停下来，慢慢地爬过了兔子。", "Kaplumbağa adım adım, hiç durmadan yavaşça tavşanı geçti.", "The tortoise crawled step by step without stopping and slowly passed the hare."],
    ["等兔子醒来，乌龟已经到了终点。", "Tavşan uyandığında kaplumbağa çoktan bitiş çizgisine varmıştı.", "When the hare woke up, the tortoise had already reached the finish."],
    ["骄傲会让人失败，坚持才能赢得比赛。", "Kibir insanı yenilgiye götürür, sebat ise yarışı kazandırır.", "Pride leads to failure; persistence wins the race."],
  ]),
  P("b18", "HSK 5", "Doğa", "🌍", ["保护环境", "Çevreyi korumak", "Protecting the Environment"], [
    ["随着城市的发展，环境问题越来越严重。", "Şehirler geliştikçe çevre sorunları gitgide ciddileşiyor.", "As cities develop, environmental problems become more and more serious."],
    ["空气被污染了，河水也不再干净。", "Hava kirlendi, nehir suları da artık temiz değil.", "The air is polluted and the river water is no longer clean."],
    ["其实，保护环境并不难，我们每个人都可以做到。", "Aslında çevreyi korumak zor değil, her birimiz yapabilir.", "In fact protecting the environment isn't hard; each of us can do it."],
    ["比如少开车，多骑自行车或者坐公共汽车。", "Örneğin daha az araba kullanıp daha çok bisiklete ya da otobüse binmek.", "For example, drive less and ride a bike or take the bus more."],
    ["出门的时候带上自己的购物袋，减少塑料袋的使用。", "Dışarı çıkarken kendi alışveriş çantanı getirip poşet kullanımını azalt.", "Bring your own shopping bag to reduce plastic bag use."],
    ["只有大家一起努力，地球才会变得更美丽。", "Ancak hep birlikte çabalarsak dünya daha güzel olur.", "Only when everyone makes an effort will the Earth become more beautiful."],
  ]),
  P("b19", "HSK 5", "Atasözü", "👥", ["三个臭皮匠，顶个诸葛亮", "Üç sıradan adam bir bilge eder", "Three Cobblers Equal One Zhuge Liang"], [
    ["中国有一句有名的话：“三个臭皮匠，顶个诸葛亮。”", "Çin'de ünlü bir söz vardır: “Üç sıradan ayakkabıcı bir Zhuge Liang eder.”", "A famous Chinese saying goes: “Three cobblers equal one Zhuge Liang.”"],
    ["诸葛亮是中国历史上最聪明的人之一。", "Zhuge Liang, Çin tarihinin en akıllı kişilerinden biridir.", "Zhuge Liang was one of the cleverest people in Chinese history."],
    ["这句话的意思是：几个普通人一起商量，也能想出好办法。", "Bu sözün anlamı: Birkaç sıradan insan birlikte danışırsa iyi bir çözüm bulabilir.", "It means: a few ordinary people discussing together can come up with a good solution."],
    ["我们公司遇到难题的时候，经理总是召集大家开会。", "Şirketimiz zorluk yaşadığında müdür herkesi toplantıya toplar.", "When our company faces a problem, the manager always calls everyone to a meeting."],
    ["每个人说出自己的想法，最后往往能找到最好的答案。", "Herkes kendi fikrini söyler, sonunda çoğu zaman en iyi cevap bulunur.", "Everyone shares an idea and in the end we often find the best answer."],
  ]),
  P("b20", "HSK 5", "Nasihat", "🙏", ["学会感谢", "Teşekkür etmeyi öğren", "Learn to Be Grateful"], [
    ["很多人习惯了别人对自己的好，却忘了说一声谢谢。", "Birçok insan başkalarının iyiliğine alışır ve teşekkür etmeyi unutur.", "Many people get used to others' kindness and forget to say thank you."],
    ["其实，一句简单的感谢，会让对方感到被尊重。", "Aslında basit bir teşekkür karşı tarafın değer gördüğünü hissetmesini sağlar.", "In fact a simple thanks makes the other person feel respected."],
    ["你可以谢谢父母，是他们把你养大。", "Anne babana teşekkür edebilirsin, seni onlar büyüttü.", "You can thank your parents, who raised you."],
    ["也可以谢谢老师，是他们教会你知识。", "Öğretmenlerine de teşekkür edebilirsin, sana bilgiyi onlar öğretti.", "You can also thank your teachers, who taught you knowledge."],
    ["感谢不需要花钱，却能让世界变得更温暖。", "Teşekkür para gerektirmez ama dünyayı daha sıcak yapar.", "Gratitude costs nothing yet makes the world warmer."],
  ]),

  /* ================= HSK 6 ================= */
  P("b21", "HSK 6", "Çocuk Hikâyesi", "🐇", ["守株待兔", "Ağaç kütüğünü bekleyen çiftçi", "Waiting for a Rabbit by a Tree Stump"], [
    ["从前，有一个农民每天辛苦地在田里种地。", "Eskiden bir çiftçi her gün tarlada zahmetle çalışırdı.", "Once a farmer worked hard in his field every day."],
    ["有一天，一只兔子突然跑过来，撞在田边的树桩上死了。", "Bir gün bir tavşan birden koşup tarlanın kenarındaki ağaç kütüğüne çarparak öldü.", "One day a rabbit suddenly ran by, hit a tree stump at the field's edge and died."],
    ["农民不费力气就得到了一只兔子，非常高兴。", "Çiftçi hiç emek harcamadan bir tavşan edinmişti, çok sevindi.", "The farmer got a rabbit without effort and was delighted."],
    ["从此，他再也不种地了，每天坐在树桩旁边，等着兔子再撞过来。", "O günden sonra bir daha tarla sürmedi; her gün kütüğün yanında oturup tavşanın yine çarpmasını bekledi.", "From then on he stopped farming and sat by the stump every day, waiting for another rabbit."],
    ["结果，兔子再也没有来，他的田地也荒了。", "Sonuç olarak tavşan bir daha gelmedi, tarlası da ıssız kaldı.", "In the end no rabbit came, and his fields went to waste."],
    ["这个成语比喻不愿努力，只想依靠运气的人。", "Bu deyim çabalamak istemeyip yalnızca şansa güvenen kişileri anlatır.", "This idiom describes people who refuse to work and rely only on luck."],
  ]),
  P("b22", "HSK 6", "Hikâye", "⛰️", ["愚公移山", "Yugong dağı yerinden oynatıyor", "Yugong Moves the Mountains"], [
    ["传说在很久以前，有一位九十岁的老人，名叫愚公。", "Anlatıldığına göre çok eskiden doksan yaşında, Yugong adında bir ihtiyar yaşardı.", "Legend has it that long ago there lived a ninety-year-old man named Yugong."],
    ["他的家门前有两座大山，出门非常不方便。", "Evinin önünde iki büyük dağ vardı, dışarı çıkmak çok zordu.", "Two huge mountains stood in front of his house, making it hard to go out."],
    ["于是，他决定带着子孙，把这两座山搬走。", "Bunun üzerine çocuklarını ve torunlarını da alıp bu iki dağı kaldırmaya karar verdi.", "So he decided to take his children and grandchildren and move the mountains away."],
    ["有个聪明人笑他：“你这么老了，怎么可能完成呢？”", "Akıllı biri ona güldü: “Bu yaşta bunu nasıl başarabilirsin?”", "A wise man laughed: “You're so old; how could you ever finish?”"],
    ["愚公回答：“我死了还有儿子，儿子死了还有孙子，子子孙孙是没有穷尽的。”", "Yugong cevap verdi: “Ben ölsem oğlum var, oğlum ölse torunum var, nesiller tükenmez.”", "Yugong replied: “When I die I have my son, then my grandson; generations never end.”"],
    ["天神被他的决心感动了，派人把两座山搬走了。", "Gök tanrıları kararlılığından etkilenip iki dağı kaldırdı.", "The gods were moved by his determination and had the two mountains carried away."],
    ["这个故事说明：只要坚持不懈，再大的困难也能克服。", "Bu hikâye, pes etmeden sürdürürsen ne kadar büyük zorluğun aşılabileceğini gösterir.", "The story shows that with perseverance any difficulty, however big, can be overcome."],
  ]),
  P("b23", "HSK 6", "Atasözü", "🐍", ["画蛇添足", "Yılana ayak çizmek", "Drawing Legs on a Snake"], [
    ["古时候，有几个人得到了一壶酒，可是酒只够一个人喝。", "Eskiden birkaç kişi bir testi şarap bulmuştu ama şarap yalnızca bir kişiye yetiyordu.", "Long ago several men got a pot of wine, but there was only enough for one person."],
    ["他们决定比赛：谁先在地上画好一条蛇，谁就能喝这壶酒。", "Yarışmaya karar verdiler: Yere ilk yılanı kim çizerse şarabı o içecekti.", "They decided on a contest: whoever finished drawing a snake on the ground first would get the wine."],
    ["有一个人很快就画好了，看到别人还在画，他得意地想再加几只脚。", "Biri çok çabuk bitirdi, diğerlerinin hâlâ çizdiğini görünce gururla birkaç ayak daha eklemek istedi.", "One man finished quickly, and seeing the others still drawing, he proudly wanted to add feet."],
    ["正当他画脚的时候，另一个人已经画完了，并拿过了酒壶。", "O ayakları çizerken bir başkası çizimi bitirip şarap testisini aldı bile.", "While he was drawing the feet, another man finished and took the pot."],
    ["他说：“蛇本来没有脚，你画了脚，就不是蛇了。”", "Dedi ki: “Yılanın ayağı olmaz, ayak çizdiysen artık yılan değil.”", "He said: “Snakes have no feet. If you draw feet, it is no longer a snake.”"],
    ["这个成语告诉我们：做事不要多此一举，否则反而会弄坏事情。", "Bu deyim gereksiz iş yapmamayı öğütler; yoksa işi bozarsın.", "This idiom warns against doing unnecessary things, which can spoil the work."],
  ]),
  P("b24", "HSK 6", "Nasihat", "📚", ["读书的好处", "Kitap okumanın faydaları", "The Benefits of Reading"], [
    ["有人说，读一本好书，就像和一位智者聊天。", "Birine göre iyi bir kitap okumak, bir bilgeyle sohbet etmek gibidir.", "Some say reading a good book is like talking with a wise person."],
    ["读书不仅能增加知识，还能让我们学会独立思考。", "Kitap okumak bilgiyi artırmakla kalmaz, bağımsız düşünmeyi de öğretir.", "Reading not only adds knowledge but also teaches us to think independently."],
    ["在忙碌的生活中，每天抽出半个小时读书，就是对自己最好的投资。", "Yoğun hayatta her gün yarım saat kitaba ayırmak kendine yapılan en iyi yatırımdır.", "In a busy life, setting aside half an hour a day to read is the best investment in yourself."],
    ["遇到不懂的地方，可以反复阅读，也可以和朋友讨论。", "Anlamadığın yerleri tekrar tekrar okuyabilir, arkadaşlarınla tartışabilirsin.", "When you meet something you don't understand, reread it or discuss it with friends."],
    ["长期坚持下去，你的眼界和心胸都会变得更加开阔。", "Uzun süre sürdürürsen bakış açın da gönlün de daha geniş olur.", "If you keep it up for a long time, both your outlook and your heart will broaden."],
  ]),
  P("b25", "HSK 6", "Uygulama", "🤖", ["人工智能与我们的生活", "Yapay zekâ ve hayatımız", "AI and Our Lives"], [
    ["近年来，人工智能已经悄悄地走进了我们的生活。", "Son yıllarda yapay zekâ sessizce hayatımıza girdi.", "In recent years artificial intelligence has quietly entered our lives."],
    ["手机里的语音助手，可以帮我们查天气、设闹钟、翻译句子。", "Telefondaki sesli asistan hava durumuna bakmamıza, alarm kurmamıza, cümle çevirmemize yardım eder.", "The voice assistant on your phone can check the weather, set alarms and translate sentences."],
    ["在医院里，医生可以借助它更快地分析检查结果。", "Hastanede doktorlar muayene sonuçlarını daha hızlı çözümlemek için ondan yararlanır.", "In hospitals, doctors can use it to analyze test results faster."],
    ["然而，人们也担心它会取代一部分工作。", "Ancak insanlar bunun bazı işlerin yerini almasından da endişe ediyor.", "However people also worry that it will replace some jobs."],
    ["因此，我们既要学会使用新技术，也要不断提高自己的能力。", "Bu yüzden hem yeni teknolojiyi kullanmayı öğrenmeli hem de kendimizi sürekli geliştirmeliyiz.", "Therefore we must learn to use new technology and keep improving ourselves."],
  ]),

  /* ================= HSK 7 ================= */
  P("b26", "HSK 7", "Atasözü", "🐑", ["亡羊补牢", "Koyun kaybolduktan sonra ağılı onarmak", "Mending the Fold After a Sheep Is Lost"], [
    ["从前，有个人养了一群羊，晚上把它们关在羊圈里。", "Eskiden bir adam bir sürü koyun beslerdi, geceleri onları ağıla kapatırdı.", "Once a man kept a flock of sheep and shut them in the pen at night."],
    ["一天早上，他发现少了一只羊，原来羊圈破了个洞，被狼叼走了。", "Bir sabah bir koyunun eksik olduğunu gördü; ağılda bir delik açılmış, kurt koyunu kapmıştı.", "One morning he found a sheep missing; a hole in the pen let a wolf carry it off."],
    ["邻居劝他赶快把羊圈修好，他却说：“羊已经丢了，修了又有什么用？”", "Komşusu ağılı hemen onarmasını söyledi, o ise: “Koyun gitti, onarmak neye yarar?” dedi.", "A neighbor urged him to fix the pen, but he said: “The sheep is gone; what's the use?”"],
    ["第二天早上，他又丢了一只羊。", "Ertesi sabah bir koyun daha kaybetti.", "The next morning he lost another sheep."],
    ["他这才后悔，赶紧把洞堵上，从此羊再也没有丢过。", "Ancak o zaman pişman olup deliği tıkadı, o günden sonra hiç koyun kaybolmadı.", "Only then did he regret it, quickly plugged the hole, and never lost a sheep again."],
    ["这个成语的意思是：出了问题以后及时改正，还不算晚。", "Bu deyim, sorun çıktıktan sonra zamanında düzeltmenin geç sayılmayacağını anlatır.", "The idiom means: correcting a problem promptly after it occurs is not too late."],
  ]),
  P("b27", "HSK 7", "Atasözü", "🐸", ["井底之蛙", "Kuyudaki kurbağa", "The Frog at the Bottom of the Well"], [
    ["有一只青蛙，一辈子都住在一口废井里。", "Bir kurbağa vardı, bütün ömrünü kullanılmayan bir kuyuda geçirmişti.", "There was a frog that lived all its life in an abandoned well."],
    ["有一天，一只海龟路过，青蛙热情地邀请它参观自己的“王国”。", "Bir gün bir deniz kaplumbağası geçerken kurbağa onu coşkuyla “krallığını” gezmeye çağırdı.", "One day a sea turtle passed by, and the frog eagerly invited it to tour its “kingdom”."],
    ["青蛙得意地说：“你看，我在水里游泳，在泥里休息，多么快乐！”", "Kurbağa gururla: “Bak, suda yüzüyorum, çamurda dinleniyorum, ne kadar mutluyum!” dedi.", "The frog said proudly: “Look, I swim in the water and rest in the mud. How happy I am!”"],
    ["海龟向它讲起了大海：那里无边无际，千年不干，万年不满。", "Deniz kaplumbağası ona denizi anlattı: Sonsuz geniş, bin yılda kurumaz, on bin yılda taşmaz.", "The turtle told it about the sea: boundless, never dry in a thousand years, never full in ten thousand."],
    ["青蛙听了，惊讶得说不出话来，才知道自己的世界有多么小。", "Kurbağa duyunca şaşkınlıktan konuşamadı, dünyasının ne kadar küçük olduğunu o zaman anladı.", "The frog was so amazed it was speechless and realized how small its world was."],
    ["这个成语用来比喻见识狭窄、自以为是的人。", "Bu deyim görüşü dar, kendini beğenmiş kişileri anlatmak için kullanılır.", "The idiom describes narrow-minded, self-satisfied people."],
  ]),
  P("b28", "HSK 7", "Atasözü", "🗡️", ["刻舟求剑", "Teknede işaret koyup kılıcı aramak", "Marking the Boat to Find the Sword"], [
    ["古代有个楚国人，坐船过河的时候，不小心把佩剑掉进了水里。", "Eski zamanlarda Chu ülkesinden biri nehri tekneyle geçerken kılıcını yanlışlıkla suya düşürdü.", "In ancient times a man of the Chu state accidentally dropped his sword into the river while crossing by boat."],
    ["他马上在船边刻了一个记号，说：“这就是我的剑掉下去的地方。”", "Hemen teknenin kenarına bir işaret çizdi: “Kılıcımın düştüğü yer burası.” dedi.", "He immediately carved a mark on the side of the boat and said: “This is where my sword fell.”"],
    ["船继续向前行驶，到了岸边，他按照记号跳下水去找剑。", "Tekne yoluna devam etti, kıyıya varınca işarete göre suya atlayıp kılıcı aradı.", "The boat kept sailing; at the shore he jumped in according to the mark to look for the sword."],
    ["可是船早已离开了原来的地方，他怎么可能找到呢？", "Ama tekne çoktan yerinden ayrılmıştı, nasıl bulabilirdi ki?", "But the boat had long left that spot, so how could he find it?"],
    ["这个成语比喻不懂得根据情况变化而改变做法的人。", "Bu deyim, değişen koşullara göre davranışını değiştirmeyen kişileri anlatır.", "The idiom describes people who fail to adapt their methods to changing circumstances."],
  ]),
  P("b29", "HSK 7", "Hikâye", "🐉", ["叶公好龙", "Lord Ye ejderhayı seviyor", "Lord Ye Loves Dragons"], [
    ["春秋时期，有一位姓叶的贵族，自称特别喜欢龙。", "Bahar ve Güz döneminde Ye soyundan bir soylu, ejderhaları çok sevdiğini söylerdi.", "In the Spring and Autumn period a nobleman named Ye claimed to love dragons dearly."],
    ["他的衣服上绣着龙，房子里画着龙，连柱子上也雕刻着龙。", "Giysilerine ejderha işletmişti, evinin duvarlarına ejderha çizmişti, sütunlarına bile ejderha oymuştu.", "Dragons were embroidered on his clothes, painted in his house, and carved even on his pillars."],
    ["天上的真龙听说以后很感动，就飞到叶公家里拜访他。", "Gökteki gerçek ejderha bunu duyunca çok etkilendi ve Lord Ye'yi ziyaret etmek için evine uçtu.", "The real dragon in the sky was touched and flew to Lord Ye's house to visit him."],
    ["龙把头伸进窗户，尾巴拖在客厅里。", "Ejderha başını pencereden içeri soktu, kuyruğunu salonda sürükledi.", "The dragon put its head through the window and its tail trailed in the hall."],
    ["叶公一看，吓得脸色发白，转身就逃跑了。", "Lord Ye görünce korkudan yüzü bembeyaz oldu, dönüp kaçtı.", "Lord Ye turned pale with fright and ran away."],
    ["原来，他喜欢的不是真龙，而是像龙的东西。", "Meğer sevdiği gerçek ejderha değil, ejderhaya benzeyen şeylermiş.", "It turned out he did not love real dragons, only things that looked like dragons."],
  ]),
  P("b30", "HSK 7", "Nasihat", "🎓", ["学而时习之", "Öğren ve zamanında tekrar et", "Learn and Review in Due Time"], [
    ["《论语》的第一句话是：“学而时习之，不亦说乎？”", "Konfüçyüs'ün Sohbetleri'nin ilk cümlesi şudur: “Öğrenip zamanında tekrar etmek ne büyük zevk değil mi?”", "The first line of the Analects is: “To learn and review in due time, is that not a pleasure?”"],
    ["孔子认为，学习不仅是接受知识，更要经常复习和实践。", "Konfüçyüs'e göre öğrenmek yalnızca bilgi edinmek değil, sık sık tekrar etmek ve uygulamaktır.", "Confucius believed learning is not just receiving knowledge but also frequent review and practice."],
    ["只有把学到的东西运用到生活中，才算真正掌握。", "Öğrendiklerini hayata uygulayınca gerçekten benimsemiş olursun.", "Only when you apply what you've learned to life have you truly mastered it."],
    ["他还说：“三人行，必有我师焉。”意思是别人身上总有值得学习的地方。", "Şunu da söylemiştir: “Üç kişi yürürsen içlerinde mutlaka öğretmenim vardır.” Yani herkesten öğrenilecek bir şey vardır.", "He also said: “When three people walk together, one must be my teacher,” meaning there is always something to learn from others."],
    ["两千多年过去了，这些道理依然适用于今天的我们。", "İki bin yılı aşkın zaman geçti, bu ilkeler bugün bizim için hâlâ geçerli.", "More than two thousand years later, these ideas still apply to us today."],
  ]),
];
