// 动词重叠 — fiil tekrarı (想一想、看一看…)
// Kısa / deneme / yumuşak istek anlamı katar

export interface RedupItem {
  hanzi: string;
  pinyin: string;
  tr: string;
  en: string;
  /** Temel fiil (örn. 看) */
  base?: string;
  /** Kısa örnek cümle */
  example?: { hanzi: string; pinyin: string; tr: string; en: string };
}

export interface RedupGroup {
  id: string;
  /** Kalıp etiketi: A一A, AA, ABAB… */
  pattern: string;
  titleTr: string;
  titleEn: string;
  tipTr: string;
  tipEn: string;
  emoji: string;
  accent: string;
  items: RedupItem[];
}

function ex(hanzi: string, pinyin: string, tr: string, en: string) {
  return { hanzi, pinyin, tr, en };
}

function i(
  hanzi: string,
  pinyin: string,
  tr: string,
  en: string,
  base?: string,
  example?: RedupItem["example"],
): RedupItem {
  return { hanzi, pinyin, tr, en, ...(base ? { base } : {}), ...(example ? { example } : {}) };
}

export const REDUP_GROUPS: RedupGroup[] = [
  {
    id: "a-yi-a",
    pattern: "A一A",
    titleTr: "A一A · bir bak / bir düşün",
    titleEn: "A一A · take a look / think a bit",
    tipTr:
      "Tek heceli fiilin ortasına 一 konur: 看 → 看一看. Kısa süre, deneme veya yumuşak rica. 看看 ile anlamı çoğu zaman aynıdır.",
    tipEn:
      "Insert 一 between a one-syllable verb: 看 → 看一看. Means a short action, a try, or a soft request. Often same meaning as 看看.",
    emoji: "👀",
    accent: "#0d9488",
    items: [
      i("想一想", "xiǎng yi xiǎng", "bir düşün", "think a bit", "想", ex("让我想一想。", "Ràng wǒ xiǎng yi xiǎng.", "Bir düşüneyim.", "Let me think a bit.")),
      i("看一看", "kàn yi kàn", "bir bak", "take a look", "看", ex("你看一看这个。", "Nǐ kàn yi kàn zhège.", "Şuna bir bak.", "Take a look at this.")),
      i("听一听", "tīng yi tīng", "bir dinle", "have a listen", "听", ex("听一听这首歌。", "Tīng yi tīng zhè shǒu gē.", "Bu şarkıyı bir dinle.", "Have a listen to this song.")),
      i("试一试", "shì yi shì", "bir dene", "give it a try", "试", ex("你可以试一试。", "Nǐ kěyǐ shì yi shì.", "Bir deneyebilirsin.", "You can give it a try.")),
      i("说一说", "shuō yi shuō", "bir söyle / anlat", "say a bit / talk about it", "说", ex("你说一说你的想法。", "Nǐ shuō yi shuō nǐ de xiǎngfǎ.", "Fikrini bir anlat.", "Talk a bit about your idea.")),
      i("问一问", "wèn yi wèn", "bir sor", "ask (briefly)", "问", ex("去问一问老师。", "Qù wèn yi wèn lǎoshī.", "Öğretmene bir sor.", "Go ask the teacher.")),
      i("讲一讲", "jiǎng yi jiǎng", "bir anlat / konuş", "talk about / explain a bit", "讲", ex("给我讲一讲这件事。", "Gěi wǒ jiǎng yi jiǎng zhè jiàn shì.", "Bana bu olayı bir anlat.", "Tell me a bit about this.")),
      i("谈一谈", "tán yi tán", "bir sohbet et", "have a chat", "谈", ex("我们谈一谈。", "Wǒmen tán yi tán.", "Bir konuşalım.", "Let's have a chat.")),
      i("走一走", "zǒu yi zǒu", "bir yürü / gezin", "walk a bit", "走", ex("我们出去走一走。", "Wǒmen chūqù zǒu yi zǒu.", "Dışarı çıkıp bir yürüyelim.", "Let's go out and walk a bit.")),
      i("坐一坐", "zuò yi zuò", "bir otur", "sit a while", "坐", ex("进来坐一坐吧。", "Jìnlái zuò yi zuò ba.", "Girip bir otur.", "Come in and sit a while.")),
      i("等一等", "děng yi děng", "bir bekle", "wait a moment", "等", ex("请等一等。", "Qǐng děng yi děng.", "Lütfen bir bekle.", "Please wait a moment.")),
      i("玩一玩", "wán yi wán", "bir oyna / eğlen", "play a bit", "玩", ex("去公园玩一玩。", "Qù gōngyuán wán yi wán.", "Parka gidip bir oyna.", "Go play a bit in the park.")),
      i("尝一尝", "cháng yi cháng", "bir tadına bak", "have a taste", "尝", ex("尝一尝这个菜。", "Cháng yi cháng zhège cài.", "Bu yemeğin tadına bir bak.", "Have a taste of this dish.")),
      i("闻一闻", "wén yi wén", "bir kokla", "smell / sniff", "闻", ex("闻一闻花香。", "Wén yi wén huāxiāng.", "Çiçek kokusunu bir kokla.", "Smell the flower fragrance.")),
      i("找一找", "zhǎo yi zhǎo", "bir ara", "look for / search a bit", "找", ex("帮我找一找钥匙。", "Bāng wǒ zhǎo yi zhǎo yàoshi.", "Anahtarı bir ara.", "Help me look for the keys.")),
      i("比一比", "bǐ yi bǐ", "bir karşılaştır", "compare a bit", "比", ex("我们比一比谁快。", "Wǒmen bǐ yi bǐ shéi kuài.", "Kim hızlı bir yarışalım.", "Let's compare who is faster.")),
      i("笑一笑", "xiào yi xiào", "bir gülümse", "smile a bit", "笑", ex("对着镜头笑一笑。", "Duìzhe jìngtóu xiào yi xiào.", "Objektife bir gülümse.", "Smile a bit at the camera.")),
      i("读一读", "dú yi dú", "bir oku", "read a bit", "读", ex("读一读这段话。", "Dú yi dú zhè duàn huà.", "Bu paragrafı bir oku.", "Read this passage.")),
      i("写一写", "xiě yi xiě", "bir yaz", "write a bit", "写", ex("把名字写一写。", "Bǎ míngzi xiě yi xiě.", "İsmini bir yaz.", "Write the name down.")),
      i("念一念", "niàn yi niàn", "bir sesli oku", "read aloud a bit", "念", ex("把课文念一念。", "Bǎ kèwén niàn yi niàn.", "Metni bir sesli oku.", "Read the text aloud.")),
      i("用一用", "yòng yi yòng", "bir kullan", "use for a bit", "用", ex("我用一用你的笔。", "Wǒ yòng yi yòng nǐ de bǐ.", "Kalemini bir kullanayım.", "Let me use your pen a bit.")),
      i("歇一歇", "xiē yi xiē", "bir dinlen", "rest a bit", "歇", ex("走累了，歇一歇。", "Zǒu lèi le, xiē yi xiē.", "Yürümek yordu, bir dinlen.", "Tired from walking — rest a bit.")),
      i("摸一摸", "mō yi mō", "bir dokun", "touch / feel", "摸", ex("摸一摸布料。", "Mō yi mō bùliào.", "Kumaşa bir dokun.", "Feel the fabric.")),
      i("转一转", "zhuàn yi zhuàn", "bir gez / dön", "stroll / turn around", "转", ex("在商场转一转。", "Zài shāngchǎng zhuàn yi zhuàn.", "AVM'de bir gez.", "Stroll around the mall.")),
      i("算一算", "suàn yi suàn", "bir hesapla", "calculate a bit", "算", ex("算一算一共多少钱。", "Suàn yi suàn yīgòng duōshǎo qián.", "Toplam ne kadar bir hesapla.", "Work out the total.")),
      i("查一查", "chá yi chá", "bir kontrol et / araştır", "check / look up", "查", ex("查一查词典。", "Chá yi chá cídiǎn.", "Sözlüğe bir bak.", "Look it up in the dictionary.")),
      i("改一改", "gǎi yi gǎi", "bir düzelt / değiştir", "revise / change a bit", "改", ex("把作业改一改。", "Bǎ zuòyè gǎi yi gǎi.", "Ödevi bir düzelt.", "Revise the homework a bit.")),
      i("换一换", "huàn yi huàn", "bir değiştir", "change / swap", "换", ex("换一换衣服。", "Huàn yi huàn yīfu.", "Kıyafetini bir değiştir.", "Change clothes.")),
      i("洗一洗", "xǐ yi xǐ", "bir yıka", "wash a bit", "洗", ex("把手洗一洗。", "Bǎ shǒu xǐ yi xǐ.", "Ellerini bir yıka.", "Wash your hands.")),
      i("买一买", "mǎi yi mǎi", "bir al / alışveriş yap", "buy a bit / shop", "买", ex("去超市买一买。", "Qù chāoshì mǎi yi mǎi.", "Markete gidip bir şeyler al.", "Go buy a few things at the supermarket.")),
      i("选一选", "xuǎn yi xuǎn", "bir seç", "choose a bit", "选", ex("自己选一选。", "Zìjǐ xuǎn yi xuǎn.", "Kendin bir seç.", "Choose for yourself.")),
      i("学一学", "xué yi xué", "bir öğren", "learn a bit", "学", ex("学一学这个词。", "Xué yi xué zhège cí.", "Bu kelimeyi bir öğren.", "Learn this word.")),
      i("教一教", "jiāo yi jiāo", "bir öğret", "teach a bit", "教", ex("教一教我怎么用。", "Jiāo yi jiāo wǒ zěnme yòng.", "Nasıl kullanılır bir öğret.", "Teach me how to use it.")),
      i("练一练", "liàn yi liàn", "bir pratik yap", "practice a bit", "练", ex("再练一练发音。", "Zài liàn yi liàn fāyīn.", "Telaffuzu bir daha çalış.", "Practice the pronunciation again.")),
      i("帮一帮", "bāng yi bāng", "bir yardım et", "help a bit", "帮", ex("帮一帮我吧。", "Bāng yi bāng wǒ ba.", "Bana bir yardım et.", "Help me a bit.")),
      i("猜一猜", "cāi yi cāi", "bir tahmin et", "guess", "猜", ex("猜一猜我是谁。", "Cāi yi cāi wǒ shì shéi.", "Kim olduğumu bir tahmin et.", "Guess who I am.")),
      i("敲一敲", "qiāo yi qiāo", "bir tıkla / vur", "knock a bit", "敲", ex("敲一敲门。", "Qiāo yi qiāo mén.", "Kapıyı bir çal.", "Knock on the door.")),
      i("推一推", "tuī yi tuī", "bir it", "push a bit", "推", ex("推一推门。", "Tuī yi tuī mén.", "Kapıyı bir it.", "Give the door a push.")),
      i("拉一拉", "lā yi lā", "bir çek", "pull a bit", "拉", ex("拉一拉抽屉。", "Lā yi lā chōuti.", "Çekmeceyi bir çek.", "Pull the drawer.")),
      i("量一量", "liáng yi liáng", "bir ölç", "measure a bit", "量", ex("量一量身高。", "Liáng yi liáng shēngāo.", "Boyunu bir ölç.", "Measure the height.")),
      i("称一称", "chēng yi chēng", "bir tart", "weigh a bit", "称", ex("称一称多重。", "Chēng yi chēng duō zhòng.", "Kaç kilo bir tart.", "Weigh how heavy it is.")),
      i("唱一唱", "chàng yi chàng", "bir şarkı söyle", "sing a bit", "唱", ex("一起唱一唱。", "Yīqǐ chàng yi chàng.", "Birlikte bir söyleyelim.", "Let's sing a bit together.")),
      i("跳一跳", "tiào yi tiào", "bir zıpla / dans et", "jump / dance a bit", "跳", ex("跟着音乐跳一跳。", "Gēnzhe yīnyuè tiào yi tiào.", "Müziğe uyup bir zıpla.", "Jump along with the music.")),
      i("跑一跑", "pǎo yi pǎo", "bir koş", "run a bit", "跑", ex("去外面跑一跑。", "Qù wàimiàn pǎo yi pǎo.", "Dışarı çıkıp bir koş.", "Go outside and run a bit.")),
      i("等一等", "děng yi děng", "bir bekle", "wait a moment", "等", ex("你等一等我。", "Nǐ děng yi děng wǒ.", "Beni bir bekle.", "Wait for me a moment.")),
    ],
  },
  {
    id: "aa",
    pattern: "AA",
    titleTr: "AA · bak / düşün (kısa)",
    titleEn: "AA · look / think (short)",
    tipTr:
      "Tek heceli fiil iki kez yazılır: 看 → 看看. İkinci hece çoğu zaman hafif (轻声). A一A ile anlam yakın; günlük konuşmada çok yaygın.",
    tipEn:
      "Repeat a one-syllable verb: 看 → 看看. The second syllable is often neutral tone. Close in meaning to A一A; very common in speech.",
    emoji: "🔁",
    accent: "#2563eb",
    items: [
      i("看看", "kànkan", "bak / bir bak", "take a look", "看", ex("让我看看。", "Ràng wǒ kànkan.", "Bir bakayım.", "Let me take a look.")),
      i("想想", "xiǎngxiang", "düşün / bir düşün", "think a bit", "想", ex("我想想再说。", "Wǒ xiǎngxiang zài shuō.", "Düşünüp sonra söylerim.", "I'll think, then say.")),
      i("试试", "shìshi", "dene", "try", "试", ex("你试试这件衣服。", "Nǐ shìshi zhè jiàn yīfu.", "Bu elbiseyi dene.", "Try this outfit.")),
      i("听听", "tīngting", "dinle", "listen", "听", ex("听听音乐放松一下。", "Tīngting yīnyuè fàngsōng yīxià.", "Müzik dinleyip rahatla.", "Listen to music and relax.")),
      i("说说", "shuōshuo", "söyle / anlat", "talk about", "说", ex("跟我说说吧。", "Gēn wǒ shuōshuo ba.", "Bana anlat bakalım.", "Talk to me about it.")),
      i("讲讲", "jiǎngjiang", "anlat / açıkla", "explain / tell", "讲", ex("给我讲讲。", "Gěi wǒ jiǎngjiang.", "Bana anlat.", "Tell me about it.")),
      i("问问", "wènwen", "sor", "ask", "问", ex("问问路人。", "Wènwen lùrén.", "Yoldan geçenlere sor.", "Ask a passerby.")),
      i("谈谈", "tántan", "konuş / sohbet et", "chat", "谈", ex("我们谈谈心。", "Wǒmen tántan xīn.", "Samimi bir konuşalım.", "Let's have a heart-to-heart.")),
      i("等等", "děngdeng", "bekle", "wait", "等", ex("等等我！", "Děngdeng wǒ!", "Beni bekle!", "Wait for me!")),
      i("走走", "zǒuzou", "yürü / gezin", "walk around", "走", ex("出去走走。", "Chūqù zǒuzou.", "Dışarı çıkıp gezin.", "Go out for a walk.")),
      i("坐坐", "zuòzuo", "otur", "sit", "坐", ex("进来坐坐。", "Jìnlái zuòzuo.", "Gir otur.", "Come in and sit.")),
      i("玩玩", "wánwan", "oyna", "play", "玩", ex("周末出去玩玩。", "Zhōumò chūqù wánwan.", "Hafta sonu dışarı çıkıp eğlen.", "Go out and have fun on the weekend.")),
      i("尝尝", "chángchang", "tadına bak", "taste", "尝", ex("尝尝我做的菜。", "Chángchang wǒ zuò de cài.", "Yaptığım yemeğin tadına bak.", "Taste the dish I made.")),
      i("闻闻", "wénwen", "kokla", "smell", "闻", ex("闻闻这花。", "Wénwen zhè huā.", "Bu çiçeği kokla.", "Smell this flower.")),
      i("找找", "zhǎozhao", "ara", "look for", "找", ex("找找看。", "Zhǎozhao kàn.", "Bir ara bakalım.", "Have a look for it.")),
      i("比比", "bǐbi", "karşılaştır", "compare", "比", ex("比比谁高。", "Bǐbi shéi gāo.", "Kim uzun bir karşılaştır.", "Compare who is taller.")),
      i("用用", "yòngyong", "kullan (kısa)", "use briefly", "用", ex("我用用你的电脑。", "Wǒ yòngyong nǐ de diànnǎo.", "Bilgisayarını biraz kullanayım.", "Let me use your computer briefly.")),
      i("读读", "dúdú", "oku (kısa)", "read a bit", "读", ex("读读这本书。", "Dúdú zhè běn shū.", "Bu kitabı bir oku.", "Read this book a bit.")),
      i("写写", "xiěxie", "yaz (kısa)", "write a bit", "写", ex("写写日记。", "Xiěxie rìjì.", "Günlük yaz.", "Write in a diary a bit.")),
      i("念念", "niànnian", "sesli oku", "read aloud", "念", ex("念念课文。", "Niànnian kèwén.", "Metni sesli oku.", "Read the text aloud.")),
      i("笑笑", "xiàoxiao", "gülümse", "smile", "笑", ex("笑笑就不疼了。", "Xiàoxiao jiù bù téng le.", "Gülümse, acı geçer.", "Smile and it won't hurt.")),
      i("歇歇", "xiēxie", "dinlen", "rest", "歇", ex("先歇歇再走。", "Xiān xiēxie zài zǒu.", "Önce dinlen, sonra yürü.", "Rest first, then go.")),
      i("摸摸", "mōmo", "dokun", "touch", "摸", ex("摸摸看。", "Mōmo kàn.", "Dokun bakalım.", "Feel it.")),
      i("转转", "zhuànzhuan", "gez / dön", "stroll around", "转", ex("到处转转。", "Dàochù zhuànzhuan.", "Etrafta bir gez.", "Stroll around.")),
      i("算算", "suànsuan", "hesapla", "calculate", "算", ex("算算多少钱。", "Suànsuan duōshǎo qián.", "Ne kadar hesapla.", "Work out how much.")),
      i("查查", "cháchá", "kontrol et / bak", "check / look up", "查", ex("查查手机。", "Cháchá shǒujī.", "Telefona bir bak.", "Check your phone.")),
      i("改改", "gǎigai", "düzelt / değiştir", "revise / change", "改", ex("改改这个句子。", "Gǎigai zhège jùzi.", "Bu cümleyi düzelt.", "Revise this sentence.")),
      i("换换", "huànhuan", "değiştir", "change / swap", "换", ex("换换心情。", "Huànhuan xīnqíng.", "Havanı değiştir.", "Change your mood.")),
      i("洗洗", "xǐxi", "yıka", "wash", "洗", ex("洗洗手。", "Xǐxi shǒu.", "Ellerini yıka.", "Wash your hands.")),
      i("买买", "mǎimai", "al / alışveriş yap", "buy / shop", "买", ex("去买买东西。", "Qù mǎimai dōngxi.", "Alışverişe git.", "Go buy some things.")),
      i("选选", "xuǎnxuan", "seç", "choose", "选", ex("自己选选。", "Zìjǐ xuǎnxuan.", "Kendin seç.", "Choose yourself.")),
      i("学学", "xuéxue", "öğren", "learn", "学", ex("学学中文。", "Xuéxue Zhōngwén.", "Çince öğren.", "Learn some Chinese.")),
      i("教教", "jiāojiāo", "öğret", "teach", "教", ex("教教我。", "Jiāojiāo wǒ.", "Bana öğret.", "Teach me.")),
      i("练练", "liànlian", "pratik yap", "practice", "练", ex("练练口语。", "Liànlian kǒuyǔ.", "Konuşma pratiği yap.", "Practice speaking.")),
      i("帮帮", "bāngbang", "yardım et", "help", "帮", ex("帮帮我！", "Bāngbang wǒ!", "Yardım et!", "Help me!")),
      i("猜猜", "cāicai", "tahmin et", "guess", "猜", ex("猜猜看。", "Cāicai kàn.", "Tahmin et bakalım.", "Have a guess.")),
      i("唱唱", "chàngchang", "şarkı söyle", "sing", "唱", ex("唱唱歌放松。", "Chàngchang gē fàngsōng.", "Şarkı söyleyip rahatla.", "Sing and relax.")),
      i("跳跳", "tiàotiao", "zıpla / dans et", "jump / dance", "跳", ex("跳跳更开心。", "Tiàotiao gèng kāixīn.", "Zıpla, daha mutlu olursun.", "Jump and feel happier.")),
      i("跑跑", "pǎopao", "koş", "run", "跑", ex("去跑跑步。", "Qù pǎopao bù.", "Biraz koşuya çık.", "Go for a run.")),
      i("催催", "cuīcui", "acele ettir / hatırlat", "urge / remind", "催", ex("催催他一下。", "Cuīcui tā yīxià.", "Ona biraz acele ettir.", "Give him a nudge.")),
    ],
  },
  {
    id: "abab",
    pattern: "ABAB",
    titleTr: "ABAB · iki heceli fiiller",
    titleEn: "ABAB · two-syllable verbs",
    tipTr:
      "İki heceli fiillerde bütün kelime tekrarlanır: 休息 → 休息休息. Ortaya 一 konmaz (×休息一休息).",
    tipEn:
      "For two-syllable verbs, repeat the whole word: 休息 → 休息休息. Do not insert 一 (×休息一休息).",
    emoji: "💤",
    accent: "#7c3aed",
    items: [
      i("休息休息", "xiūxi xiūxi", "biraz dinlen", "rest a little", "休息", ex("你累了，休息休息吧。", "Nǐ lèi le, xiūxi xiūxi ba.", "Yoruldun, biraz dinlen.", "You're tired — rest a little.")),
      i("讨论讨论", "tǎolùn tǎolùn", "biraz tartış", "discuss a bit", "讨论", ex("我们讨论讨论这个问题。", "Wǒmen tǎolùn tǎolùn zhège wèntí.", "Bu sorunu bir konuşalım.", "Let's discuss this problem.")),
      i("研究研究", "yánjiū yánjiū", "biraz incele", "look into / study a bit", "研究", ex("我研究研究再说。", "Wǒ yánjiū yánjiū zài shuō.", "İnceleyip sonra söylerim.", "I'll look into it, then say.")),
      i("介绍介绍", "jièshào jièshào", "biraz tanıt", "introduce a bit", "介绍", ex("请介绍介绍你的朋友。", "Qǐng jièshào jièshào nǐ de péngyou.", "Arkadaşını biraz tanıt.", "Please introduce your friend.")),
      i("考虑考虑", "kǎolǜ kǎolǜ", "biraz düşün (önemle)", "consider a bit", "考虑", ex("让我考虑考虑。", "Ràng wǒ kǎolǜ kǎolǜ.", "Bir düşüneyim.", "Let me consider it.")),
      i("准备准备", "zhǔnbèi zhǔnbèi", "biraz hazırlan", "prepare a bit", "准备", ex("先准备准备行李。", "Xiān zhǔnbèi zhǔnbèi xíngli.", "Önce bavulu hazırla.", "Prepare the luggage a bit first.")),
      i("练习练习", "liànxí liànxí", "biraz pratik yap", "practice a bit", "练习", ex("每天练习练习口语。", "Měitiān liànxí liànxí kǒuyǔ.", "Her gün konuşma pratiği yap.", "Practice speaking a bit every day.")),
      i("了解了解", "liǎojiě liǎojiě", "biraz öğren / tanı", "get to know a bit", "了解", ex("先了解了解情况。", "Xiān liǎojiě liǎojiě qíngkuàng.", "Önce durumu biraz öğren.", "First get to know the situation.")),
      i("检查检查", "jiǎnchá jiǎnchá", "biraz kontrol et", "check a bit", "检查", ex("检查检查作业。", "Jiǎnchá jiǎnchá zuòyè.", "Ödevi bir kontrol et.", "Check the homework.")),
      i("整理整理", "zhěnglǐ zhěnglǐ", "biraz düzenle", "tidy up a bit", "整理", ex("整理整理房间。", "Zhěnglǐ zhěnglǐ fángjiān.", "Odayı bir düzenle.", "Tidy up the room a bit.")),
      i("商量商量", "shāngliang shāngliang", "biraz danış / konuş", "discuss / consult", "商量", ex("我们商量商量。", "Wǒmen shāngliang shāngliang.", "Bir danışalım.", "Let's discuss it.")),
      i("学习学习", "xuéxí xuéxí", "biraz çalış / öğren", "study a bit", "学习", ex("向他学习学习。", "Xiàng tā xuéxí xuéxí.", "Ondan biraz öğren.", "Learn from him a bit.")),
      i("复习复习", "fùxí fùxí", "biraz tekrar et", "review a bit", "复习", ex("考试前复习复习。", "Kǎoshì qián fùxí fùxí.", "Sınavdan önce biraz tekrar et.", "Review a bit before the exam.")),
      i("收拾收拾", "shōushi shōushi", "biraz topla / düzelt", "tidy / pack up", "收拾", ex("收拾收拾桌子。", "Shōushi shōushi zhuōzi.", "Masayı bir topla.", "Tidy up the table.")),
      i("运动运动", "yùndòng yùndòng", "biraz spor yap", "exercise a bit", "运动", ex("周末运动运动。", "Zhōumò yùndòng yùndòng.", "Hafta sonu biraz spor yap.", "Exercise a bit on the weekend.")),
      i("认识认识", "rènshi rènshi", "biraz tanış", "get acquainted", "认识", ex("大家认识认识。", "Dàjiā rènshi rènshi.", "Herkes birbirini tanılsın.", "Everyone get to know each other.")),
      i("解释解释", "jiěshì jiěshì", "biraz açıkla", "explain a bit", "解释", ex("给我解释解释。", "Gěi wǒ jiěshì jiěshì.", "Bana biraz açıkla.", "Explain it to me a bit.")),
      i("打听打听", "dǎting dǎting", "biraz soruştur", "ask around", "打听", ex("打听打听消息。", "Dǎting dǎting xiāoxi.", "Haberi bir soruştur.", "Ask around for news.")),
      i("照顾照顾", "zhàogu zhàogu", "biraz bak / ilgilen", "look after a bit", "照顾", ex("照顾照顾孩子。", "Zhàogu zhàogu háizi.", "Çocuğa biraz bak.", "Look after the child a bit.")),
      i("放松放松", "fàngsōng fàngsōng", "biraz rahatla", "relax a bit", "放松", ex("听听音乐放松放松。", "Tīngting yīnyuè fàngsōng fàngsōng.", "Müzik dinleyip rahatla.", "Listen to music and relax.")),
      i("比较比较", "bǐjiào bǐjiào", "biraz karşılaştır", "compare a bit", "比较", ex("比较比较价格。", "Bǐjiào bǐjiào jiàgé.", "Fiyatları bir karşılaştır.", "Compare the prices.")),
      i("分析分析", "fēnxī fēnxī", "biraz analiz et", "analyze a bit", "分析", ex("分析分析原因。", "Fēnxī fēnxī yuányīn.", "Sebebi bir analiz et.", "Analyze the reason a bit.")),
      i("体验体验", "tǐyàn tǐyàn", "biraz dene / yaşa", "experience a bit", "体验", ex("去体验体验生活。", "Qù tǐyàn tǐyàn shēnghuó.", "Hayatı bir deneyimle.", "Go experience life a bit.")),
      i("感受感受", "gǎnshòu gǎnshòu", "biraz hisset", "feel / experience", "感受", ex("感受感受气氛。", "Gǎnshòu gǎnshòu qìfēn.", "Atmosferi bir hisset.", "Feel the atmosphere.")),
      i("清点清点", "qīngdiǎn qīngdiǎn", "biraz say / kontrol et", "check / inventory", "清点", ex("清点清点人数。", "Qīngdiǎn qīngdiǎn rénshù.", "Kişi sayısını bir kontrol et.", "Check the headcount.")),
    ],
  },
  {
    id: "aab",
    pattern: "AAB",
    titleTr: "AAB · 散散步 tipi",
    titleEn: "AAB · take a walk type",
    tipTr:
      "Fiil + nesne kalıplarında (离合词) sadece fiil kısmı tekrarlanır: 散步 → 散散步. Anlam: kısa süre / hafif eylem.",
    tipEn:
      "For verb–object words (separable verbs), only the verb part repeats: 散步 → 散散步. Means a short / light action.",
    emoji: "🚶",
    accent: "#ea580c",
    items: [
      i("散散步", "sànsan bù", "biraz yürüyüş yap", "take a short walk", "散步", ex("晚饭后散散步。", "Wǎnfàn hòu sànsan bù.", "Akşam yemeğinden sonra biraz yürü.", "Take a short walk after dinner.")),
      i("散散心", "sànsan xīn", "biraz moral topla / gez", "cheer up / clear the mind", "散心", ex("出去散散心。", "Chūqù sànsan xīn.", "Dışarı çıkıp moral topla.", "Go out and clear your mind.")),
      i("洗洗澡", "xǐxi zǎo", "biraz duş al", "take a shower", "洗澡", ex("回去洗洗澡。", "Huíqù xǐxi zǎo.", "Eve gidip duş al.", "Go home and take a shower.")),
      i("洗洗脸", "xǐxi liǎn", "yüzünü bir yıka", "wash one's face", "洗脸", ex("先洗洗脸。", "Xiān xǐxi liǎn.", "Önce yüzünü yıka.", "Wash your face first.")),
      i("洗洗手", "xǐxi shǒu", "ellerini bir yıka", "wash one's hands", "洗手", ex("吃饭前洗洗手。", "Chīfàn qián xǐxi shǒu.", "Yemekten önce ellerini yıka.", "Wash your hands before eating.")),
      i("洗洗衣服", "xǐxi yīfu", "çamaşır bir yıka", "do some laundry", "洗衣服", ex("周末洗洗衣服。", "Zhōumò xǐxi yīfu.", "Hafta sonu çamaşır yıka.", "Do some laundry on the weekend.")),
      i("睡睡觉", "shuìshui jiào", "biraz uyu / kestir", "sleep a bit / nap", "睡觉", ex("中午睡睡觉。", "Zhōngwǔ shuìshui jiào.", "Öğlen biraz uyu.", "Nap at noon.")),
      i("帮帮忙", "bāngbang máng", "biraz yardım et", "help out a bit", "帮忙", ex("请帮帮忙。", "Qǐng bāngbang máng.", "Lütfen yardım et.", "Please help out a bit.")),
      i("见见面", "jiànjian miàn", "biraz görüş", "meet up briefly", "见面", ex("我们见见面吧。", "Wǒmen jiànjian miàn ba.", "Bir görüşelim.", "Let's meet up.")),
      i("聊聊天", "liáoliao tiān", "biraz sohbet et", "chat a bit", "聊天", ex("晚上聊聊天。", "Wǎnshang liáoliao tiān.", "Akşam biraz sohbet edelim.", "Chat a bit in the evening.")),
      i("跳跳舞", "tiàotiao wǔ", "biraz dans et", "dance a bit", "跳舞", ex("周末跳跳舞。", "Zhōumò tiàotiao wǔ.", "Hafta sonu biraz dans et.", "Dance a bit on the weekend.")),
      i("唱唱歌", "chàngchang gē", "biraz şarkı söyle", "sing a bit", "唱歌", ex("一起唱唱歌。", "Yīqǐ chàngchang gē.", "Birlikte biraz şarkı söyleyelim.", "Sing a bit together.")),
      i("理理发", "lǐli fà", "saç kestir", "get a haircut", "理发", ex("去理理发。", "Qù lǐli fà.", "Saç kestirmeye git.", "Go get a haircut.")),
      i("梳梳头", "shūshu tóu", "saçı bir tara", "comb one's hair", "梳头", ex("出门前梳梳头。", "Chūmén qián shūshu tóu.", "Çıkmadan önce saçını tara.", "Comb your hair before going out.")),
      i("刷刷牙", "shuāshua yá", "dişlerini bir fırçala", "brush one's teeth", "刷牙", ex("早晚刷刷牙。", "Zǎowǎn shuāshua yá.", "Sabah akşam dişlerini fırçala.", "Brush your teeth morning and night.")),
      i("点点头", "diǎndian tóu", "başını salla (evet)", "nod one's head", "点头", ex("他点点头同意了。", "Tā diǎndian tóu tóngyì le.", "Başını sallayıp kabul etti.", "He nodded in agreement.")),
      i("摇摇头", "yáoyao tóu", "başını salla (hayır)", "shake one's head", "摇头", ex("他摇摇头说不行。", "Tā yáoyao tóu shuō bù xíng.", "Başını sallayıp olmaz dedi.", "He shook his head and said no.")),
      i("下下棋", "xiàxia qí", "biraz satranç / go oyna", "play chess a bit", "下棋", ex("跟爷爷下下棋。", "Gēn yéye xiàxia qí.", "Dedeyle biraz satranç oyna.", "Play chess with grandpa a bit.")),
      i("打打球", "dǎda qiú", "biraz top oyna", "play ball a bit", "打球", ex("下午打打球。", "Xiàwǔ dǎda qiú.", "Öğleden sonra biraz top oyna.", "Play ball a bit in the afternoon.")),
      i("跑跑步", "pǎopao bù", "biraz koşu yap", "jog a bit", "跑步", ex("早上跑跑步。", "Zǎoshang pǎopao bù.", "Sabah biraz koş.", "Jog a bit in the morning.")),
      i("游游泳", "yóuyou yǒng", "biraz yüz", "swim a bit", "游泳", ex("夏天游游泳。", "Xiàtiān yóuyou yǒng.", "Yazın biraz yüz.", "Swim a bit in summer.")),
      i("开开车", "kāikai chē", "biraz araba sür", "drive a bit", "开车", ex("周末开开车。", "Zhōumò kāikai chē.", "Hafta sonu biraz araba sür.", "Drive a bit on the weekend.")),
      i("看看书", "kànkan shū", "biraz kitap oku", "read a bit", "看书", ex("晚上看看书。", "Wǎnshang kànkan shū.", "Akşam biraz kitap oku.", "Read a bit in the evening.")),
      i("看看报", "kànkan bào", "biraz gazete oku", "read the paper a bit", "看报", ex("早上看看报。", "Zǎoshang kànkan bào.", "Sabah gazete oku.", "Read the paper in the morning.")),
      i("吃吃饭", "chīchi fàn", "biraz yemek ye", "have a meal", "吃饭", ex("一起吃吃饭。", "Yīqǐ chīchi fàn.", "Birlikte yemek yiyelim.", "Have a meal together.")),
      i("喝喝酒", "hēhe jiǔ", "biraz içki iç", "have a drink", "喝酒", ex("晚上喝喝酒。", "Wǎnshang hēhe jiǔ.", "Akşam biraz içelim.", "Have a drink in the evening.")),
      i("握握手", "wòwo shǒu", "el sıkış", "shake hands", "握手", ex("来，握握手。", "Lái, wòwo shǒu.", "Gel, el sıkışalım.", "Come, let's shake hands.")),
      i("鼓鼓掌", "gǔgu zhǎng", "alkışla", "applaud / clap", "鼓掌", ex("大家鼓鼓掌。", "Dàjiā gǔgu zhǎng.", "Herkes alkışlasın.", "Everyone give a round of applause.")),
      i("过过瘾", "guòguo yǐn", "keyfini çıkar / doyur", "satisfy a craving", "过瘾", ex("打打球过过瘾。", "Dǎda qiú guòguo yǐn.", "Top oynayıp keyfini çıkar.", "Play ball and get your fill.")),
      i("出出气", "chūchu qì", "öfke at / rahatla", "vent / let off steam", "出气", ex("大声喊喊出出气。", "Dàshēng hǎnhan chūchu qì.", "Yüksek sesle bağırıp öfke at.", "Shout and let off steam.")),
    ],
  },
  {
    id: "a-le-a",
    pattern: "A了A",
    titleTr: "A了A · yaptı (kısa)",
    titleEn: "A了A · did briefly (past)",
    tipTr:
      "Geçmişte kısa bir eylem: 看了看 = kısa bir bakış attı. Ortada 了 vardır; 看一看’teki 一 yoktur.",
    tipEn:
      "Past brief action: 看了看 = took a quick look. Uses 了 in the middle; no 一 like in 看一看.",
    emoji: "⏱️",
    accent: "#be123c",
    items: [
      i("看了看", "kànle kàn", "kısa bir bakış attı", "took a quick look", "看", ex("他看了看表。", "Tā kànle kàn biǎo.", "Saatine kısa bir baktı.", "He glanced at his watch.")),
      i("想了想", "xiǎngle xiǎng", "kısa düşündü", "thought for a moment", "想", ex("他想了想，点了点头。", "Tā xiǎngle xiǎng, diǎndian tóu.", "Bir düşündü, başını salladı.", "He thought a moment, then nodded.")),
      i("笑了笑", "xiàole xiào", "gülümsedi (kısa)", "smiled briefly", "笑", ex("她笑了笑，没说话。", "Tā xiàole xiào, méi shuōhuà.", "Gülümsedi, konuşmadı.", "She smiled and said nothing.")),
      i("说了说", "shuōle shuō", "kısa konuştu / anlattı", "said / talked briefly", "说", ex("他把事情说了说。", "Tā bǎ shìqing shuōle shuō.", "Olayı kısaca anlattı.", "He talked about it briefly.")),
      i("听了听", "tīngle tīng", "kulak verdi (kısa)", "listened briefly", "听", ex("我听了听外面的声音。", "Wǒ tīngle tīng wàimiàn de shēngyīn.", "Dışarıdaki sese kulak verdim.", "I listened to the sound outside.")),
      i("问了问", "wènle wèn", "kısa sordu", "asked briefly", "问", ex("他问了问路。", "Tā wènle wèn lù.", "Yolu sordu.", "He asked for directions.")),
      i("试了试", "shìle shì", "denedi (kısa)", "tried briefly", "试", ex("他试了试新鞋。", "Tā shìle shì xīn xié.", "Yeni ayakkabıyı denedi.", "He tried the new shoes.")),
      i("尝了尝", "chángle cháng", "tadına baktı", "tasted briefly", "尝", ex("她尝了尝汤。", "Tā chángle cháng tāng.", "Çorbanın tadına baktı.", "She tasted the soup.")),
      i("摸了摸", "mōle mō", "dokundu (kısa)", "touched briefly", "摸", ex("他摸了摸口袋。", "Tā mōle mō kǒudài.", "Cebine dokundu.", "He patted his pocket.")),
      i("找了找", "zhǎole zhǎo", "aradı (kısa)", "searched briefly", "找", ex("我找了找钥匙。", "Wǒ zhǎole zhǎo yàoshi.", "Anahtarı aradım.", "I looked for the keys.")),
      i("等了等", "děngle děng", "bekledi (kısa)", "waited a bit", "等", ex("他等了等又走了。", "Tā děngle děng yòu zǒu le.", "Biraz bekleyip yine gitti.", "He waited a bit and left again.")),
      i("走了走", "zǒule zǒu", "biraz yürüdü", "walked a bit", "走", ex("在公园走了走。", "Zài gōngyuán zǒule zǒu.", "Parkta biraz yürüdü.", "Walked a bit in the park.")),
      i("坐了坐", "zuòle zuò", "biraz oturdu", "sat a while", "坐", ex("在沙发上坐了坐。", "Zài shāfā shàng zuòle zuò.", "Kanepede biraz oturdu.", "Sat on the sofa a while.")),
      i("摇了摇头", "yáole yáo tóu", "başını hayır diye salladı", "shook one's head", "摇头", ex("他摇了摇头。", "Tā yáole yáo tóu.", "Başını hayır diye salladı.", "He shook his head.")),
      i("点了点头", "diǎnle diǎn tóu", "başını evet diye salladı", "nodded", "点头", ex("老师点了点头。", "Lǎoshī diǎnle diǎn tóu.", "Öğretmen başını salladı.", "The teacher nodded.")),
      i("指了指", "zhǐle zhǐ", "işaret etti", "pointed", "指", ex("他指了指那边。", "Tā zhǐle zhǐ nàbiān.", "Oraya işaret etti.", "He pointed over there.")),
      i("耸了耸肩", "sǒngle sǒng jiān", "omuz silkti", "shrugged", "耸肩", ex("他耸了耸肩。", "Tā sǒngle sǒng jiān.", "Omuz silkti.", "He shrugged.")),
      i("拍了拍", "pāile pāi", "hafifçe vurdu / sıvazladı", "patted", "拍", ex("他拍了拍我的肩。", "Tā pāile pāi wǒ de jiān.", "Omzuma hafifçe vurdu.", "He patted my shoulder.")),
    ],
  },
  {
    id: "aabb",
    pattern: "AABB",
    titleTr: "AABB · sürekli / canlı eylem",
    titleEn: "AABB · ongoing / lively actions",
    tipTr:
      "İki fiil veya fiil unsuru AABB olur: 说说笑笑. Kısa deneme değil; sürekli, canlı veya alışkanlık anlamı verir. Sıfat AABB (高高兴兴) ile karıştırma.",
    tipEn:
      "Two verbs form AABB: 说说笑笑. Not a brief try — it suggests ongoing, lively, or habitual action. Don’t confuse with adjective AABB (高高兴兴).",
    emoji: "🎉",
    accent: "#db2777",
    items: [
      i("说说笑笑", "shuōshuo xiàoxiao", "konuşup gülmek", "talking and laughing", undefined, ex("大家说说笑笑很开心。", "Dàjiā shuōshuo xiàoxiao hěn kāixīn.", "Herkes konuşup gülerek mutlu.", "Everyone is happy talking and laughing.")),
      i("打打闹闹", "dǎda nàonao", "şakalaşıp gürültü yapmak", "roughhousing / frolicking", undefined, ex("孩子们打打闹闹。", "Háizimen dǎda nàonao.", "Çocuklar şakalaşıyor.", "The kids are roughhousing.")),
      i("蹦蹦跳跳", "bèngbeng tiàotiao", "zıplaya zıplaya", "bouncing / hopping along", undefined, ex("她蹦蹦跳跳地回家。", "Tā bèngbeng tiàotiao de huí jiā.", "Zıplaya zıplaya eve gitti.", "She hopped home.")),
      i("来来往往", "láilai wǎngwǎng", "gelip giden", "coming and going", undefined, ex("街上人来来往往。", "Jiē shàng rén láilai wǎngwǎng.", "Sokakta insanlar gelip gidiyor.", "People come and go on the street.")),
      i("进进出出", "jìnjin chūchū", "girip çıkan", "going in and out", undefined, ex("他进进出出很忙。", "Tā jìnjin chūchū hěn máng.", "Girip çıkarak çok meşgul.", "He's busy going in and out.")),
      i("走走停停", "zǒuzou tíngtíng", "yürüyüp durmak", "stop-and-go walking", undefined, ex("路上走走停停。", "Lù shàng zǒuzou tíngtíng.", "Yolda yürüyüp duruyor.", "Walking stop-and-go on the road.")),
      i("拉拉扯扯", "lāla chěche", "çekiştirmek", "pulling and tugging", undefined, ex("别拉拉扯扯。", "Bié lāla chěche.", "Çekiştirme.", "Don't pull and tug.")),
      i("躲躲藏藏", "duǒduo cángcang", "saklanmak / gizlenmek", "hiding / sneaking", undefined, ex("他躲躲藏藏不敢出来。", "Tā duǒduo cángcang bù gǎn chūlái.", "Saklanıyor, çıkmaya cesaret edemiyor.", "He's hiding and dare not come out.")),
      i("摇摇摆摆", "yáoyao bǎibai", "sallanarak yürümek", "swaggering / swaying", undefined, ex("鸭子摇摇摆摆地走。", "Yāzi yáoyao bǎibai de zǒu.", "Ördek sallanarak yürüyor.", "The duck waddles along.")),
      i("嘀嘀咕咕", "dīdi gūgu", "fısıldaşmak / mırıldanmak", "whispering / murmuring", undefined, ex("他们在旁边嘀嘀咕咕。", "Tāmen zài pángbiān dīdi gūgu.", "Yan tarafta fısıldaşıyorlar.", "They're whispering nearby.")),
      i("吵吵闹闹", "chǎochao nàonao", "gürültü patırtı", "noisy / clamoring", undefined, ex("别吵吵闹闹。", "Bié chǎochao nàonao.", "Gürültü yapma.", "Don't make a racket.")),
      i("哭哭啼啼", "kūkū títí", "ağlaya sızlamak", "weeping and wailing", undefined, ex("孩子哭哭啼啼要糖。", "Háizi kūkū títí yào táng.", "Çocuk ağlayarak şeker istiyor.", "The child cries for candy.")),
    ],
  },
  {
    id: "a-lai-a-qu",
    pattern: "A来A去",
    titleTr: "A来A去 · gelip gitmek",
    titleEn: "A来A去 · back and forth",
    tipTr:
      "A来A去: eylemin tekrar tekrar / bir o yana bir bu yana yapıldığını gösterir. 想来想去 = düşünüp durmak.",
    tipEn:
      "A来A去 shows an action done repeatedly or back and forth. 想来想去 = keep thinking it over.",
    emoji: "↔️",
    accent: "#0891b2",
    items: [
      i("想来想去", "xiǎnglái xiǎngqù", "düşünüp durmak", "think back and forth", "想", ex("想来想去还是不去。", "Xiǎnglái xiǎngqù háishì bú qù.", "Düşünüp durdum, yine de gitmem.", "Thinking it over, I still won't go.")),
      i("看来看去", "kànlai kànqù", "bakıp durmak", "look this way and that", "看", ex("看来看去选不出来。", "Kànlai kànqù xuǎn bù chūlái.", "Bakıp durdum, seçemedim.", "Looking around, I still can't choose.")),
      i("说来说去", "shuōlai shuōqù", "söyleyip durmak", "talk back and forth", "说", ex("说来说去还是那句话。", "Shuōlai shuōqù háishì nà jù huà.", "Söyleyip durduk, yine aynı cümle.", "Talking and talking — still the same point.")),
      i("走来走去", "zǒulai zǒuqù", "bir aşağı bir yukarı yürümek", "walk back and forth", "走", ex("他在房间里走来走去。", "Tā zài fángjiān li zǒulai zǒuqù.", "Odada bir aşağı bir yukarı yürüyor.", "He's walking back and forth in the room.")),
      i("跑来跑去", "pǎolai pǎoqù", "koşturup durmak", "run back and forth", "跑", ex("孩子们跑来跑去。", "Háizimen pǎolai pǎoqù.", "Çocuklar koşturuyor.", "The kids are running around.")),
      i("飞来飞去", "fēilai fēiqù", "uçuşup durmak", "fly back and forth", "飞", ex("蝴蝶飞来飞去。", "Húdié fēilai fēiqù.", "Kelebek uçuşuyor.", "Butterflies fly back and forth.")),
      i("找来找去", "zhǎolai zhǎoqù", "arıp durmak", "search high and low", "找", ex("找来找去找不到。", "Zhǎolai zhǎoqù zhǎo bú dào.", "Arayıp durdum, bulamadım.", "Searching high and low — still can't find it.")),
      i("问来问去", "wènlai wènqù", "sorup durmak", "ask around repeatedly", "问", ex("问来问去也没人知道。", "Wènlai wènqù yě méi rén zhīdào.", "Sorup durdum, kimse bilmiyor.", "Asking around — still nobody knows.")),
      i("听来听去", "tīnglai tīngqù", "dinleyip durmak", "keep listening around", "听", ex("听来听去还是这首歌。", "Tīnglai tīngqù háishì zhè shǒu gē.", "Dinleyip durdum, yine bu şarkı.", "Listening around — still this song.")),
      i("忙来忙去", "mánglai mángqù", "koşturup meşgul olmak", "busy rushing about", "忙", ex("一天忙来忙去。", "Yī tiān mánglai mángqù.", "Bütün gün koşturdum.", "Busy rushing about all day.")),
      i("比来比去", "bǐlai bǐqù", "karşılaştırıp durmak", "compare back and forth", "比", ex("比来比去还是这个好。", "Bǐlai bǐqù háishì zhège hǎo.", "Karşılaştırıp durdum, yine bu iyi.", "Comparing back and forth — this is still better.")),
      i("挑来挑去", "tiāolai tiāoqù", "seçip eleyip durmak", "pick and choose endlessly", "挑", ex("挑来挑去选中了这个。", "Tiāolai tiāoqù xuǎnzhòng le zhège.", "Seçip eleyip bunu seçtim.", "Picking and choosing — settled on this one.")),
    ],
  },
];

/** Aynı hanzi iki kez yazılmışsa ilkini tut */
function dedupeItems(items: RedupItem[]): RedupItem[] {
  const seen = new Set<string>();
  return items.filter((it) => {
    if (seen.has(it.hanzi)) return false;
    seen.add(it.hanzi);
    return true;
  });
}

for (const g of REDUP_GROUPS) {
  g.items = dedupeItems(g.items);
}

export function redupTotalCount() {
  return REDUP_GROUPS.reduce((n, g) => n + g.items.length, 0);
}
