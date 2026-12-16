// Kalıp kuralları — ölçü sözcüğü tarzı: formül + vurgulu örnekler

export interface PatternItem {
  hanzi: string;
  pinyin: string;
  tr: string;
  en: string;
  /** Sarı dairede vurgulanacak parça (量词 / 的 / 比 …) */
  highlight: string;
  tipTr: string;
  tipEn: string;
  emoji: string;
}

export interface PatternGroup {
  id: string;
  /** Mühür (en fazla 4 karakter) */
  seal: string;
  titleTr: string;
  titleEn: string;
  tipTr: string;
  tipEn: string;
  emoji: string;
  accent: string;
  formula: string;
  formulaTr: string;
  formulaEn: string;
  items: PatternItem[];
}

function p(
  hanzi: string,
  pinyin: string,
  tr: string,
  en: string,
  highlight: string,
  tipTr: string,
  tipEn: string,
  emoji: string,
): PatternItem {
  return { hanzi, pinyin, tr, en, highlight, tipTr, tipEn, emoji };
}

export const PATTERN_RULES: PatternGroup[] = [
  {
    id: "measure",
    seal: "量词",
    titleTr: "Yaygın ölçü sözcükleri",
    titleEn: "Common measure words",
    tipTr:
      "Sayıdan sonra isimden önce ölçü sözcüğü gelir: 一 + 量词 + isim. Çoğu isimde zorunlu.",
    tipEn:
      "A measure word sits between number and noun: 一 + 量词 + noun. Required for most nouns.",
    emoji: "📏",
    accent: "#ca8a04",
    formula: "一 + 量词 + 名词",
    formulaTr: "bir + ölçü sözcüğü + isim",
    formulaEn: "one + measure word + noun",
    items: [
      p("一只猫", "yī zhī māo", "bir kedi", "one cat", "只", "Hayvanlar (kedi, köpek, kuş…)", "Animals (cats, dogs, birds…)", "🐱"),
      p("一朵花", "yī duǒ huā", "bir çiçek", "one flower", "朵", "Çiçekler, bulutlar", "Flowers, clouds", "🌸"),
      p("一本书", "yī běn shū", "bir kitap", "one book", "本", "Kitap, defter (ciltli)", "Books, notebooks", "📕"),
      p("一辆车", "yī liàng chē", "bir araba", "one car", "辆", "Araçlar", "Vehicles", "🚗"),
      p("一个苹果", "yī ge píngguǒ", "bir elma", "one apple", "个", "Genel ölçü", "General MW", "🍎"),
      p("一座山", "yī zuò shān", "bir dağ", "one mountain", "座", "Büyük sabit yapılar", "Large fixed things", "⛰️"),
      p("一支笔", "yī zhī bǐ", "bir kalem", "one pen", "支", "Uzun ince sert şeyler", "Long thin rigid things", "🖊️"),
      p("一个人", "yī ge rén", "bir kişi", "one person", "个", "Kişi için 个", "People use 个", "👤"),
      p("一条鱼", "yī tiáo yú", "bir balık", "one fish", "条", "Uzun ince esnek", "Long thin flexible", "🐟"),
      p("一部手机", "yī bù shǒujī", "bir telefon", "one phone", "部", "Cihaz / film", "Devices / films", "📱"),
      p("一个饺子", "yī ge jiǎozi", "bir mantı", "one dumpling", "个", "Genel — yiyecek", "General — food", "🥟"),
      p("一张床", "yī zhāng chuáng", "bir yatak", "one bed", "张", "Düz yüzeyler", "Flat surfaces", "🛏️"),
      p("一只鸟", "yī zhī niǎo", "bir kuş", "one bird", "只", "Kuş / bazı hayvanlar", "Birds / some animals", "🐦"),
      p("一件衣服", "yī jiàn yīfu", "bir parça giysi", "one piece of clothing", "件", "Giysi / mesele", "Clothes / matters", "👕"),
      p("一杯茶", "yī bēi chá", "bir fincan çay", "one cup of tea", "杯", "Kap ölçüleri", "Container MWs", "🍵"),
    ],
  },
  {
    id: "de-di-de",
    seal: "的地得",
    titleTr: "的 · 地 · 得",
    titleEn: "的 · 地 · 得",
    tipTr:
      "Hepsi “de” okunur ama yazımı farklı: 的 sahiplik/sıfat, 地 zarf (fiilden önce), 得 sonuç/derece (fiilden sonra).",
    tipEn:
      "All read “de” but differ in writing: 的 possession/adj, 地 adverb (before verb), 得 result/degree (after verb).",
    emoji: "✍️",
    accent: "#db2777",
    formula: "的 / 地 / 得",
    formulaTr: "sahiplik · zarf · sonuç",
    formulaEn: "possession · adverb · result",
    items: [
      p("我的书", "wǒ de shū", "benim kitabım", "my book", "的", "Sahiplik: X的Y", "Possession: X的Y", "📕"),
      p("红色的花", "hóngsè de huā", "kırmızı çiçek", "red flower", "的", "Sıfat + 的 + isim", "Adj + 的 + noun", "🌹"),
      p("慢慢地走", "mànmàn de zǒu", "yavaş yavaş yürü", "walk slowly", "地", "Zarf + 地 + fiil", "Adv + 地 + verb", "🚶"),
      p("高兴地说", "gāoxìng de shuō", "sevinçle söyle", "say happily", "地", "Nasıl yapılır → 地", "How → 地", "💬"),
      p("跑得快", "pǎo de kuài", "hızlı koşar", "run fast", "得", "Fiil + 得 + derece", "Verb + 得 + degree", "🏃"),
      p("说得很好", "shuō de hěn hǎo", "çok iyi söylüyor", "speak very well", "得", "Sonuç / değerlendirme", "Result / evaluation", "👍"),
      p("写得清楚", "xiě de qīngchǔ", "net yazar", "write clearly", "得", "Fiilden sonra 得", "得 after the verb", "✏️"),
      p("她的朋友", "tā de péngyou", "onun arkadaşı", "her/his friend", "的", "Kişi + 的 + isim", "Person + 的 + noun", "👥"),
      p("安静地听", "ānjìng de tīng", "sessizce dinle", "listen quietly", "地", "Durum zarfı + 地", "Manner + 地", "👂"),
      p("唱得好听", "chàng de hǎotīng", "güzel söylüyor", "sing nicely", "得", "Fiil + 得 + sıfat", "Verb + 得 + adj", "🎤"),
    ],
  },
  {
    id: "bi",
    seal: "比较",
    titleTr: "比 ile karşılaştırma",
    titleEn: "Comparisons with 比",
    tipTr: "A 比 B + sıfat → A, B’den daha … 否定: A 没有 B + sıfat.",
    tipEn: "A 比 B + adj → A is more … than B. Negative: A 没有 B + adj.",
    emoji: "⚖️",
    accent: "#2563eb",
    formula: "A 比 B + 形容词",
    formulaTr: "A, B’den daha …",
    formulaEn: "A is more … than B",
    items: [
      p("我比他高", "wǒ bǐ tā gāo", "ben ondan uzunum", "I am taller than him", "比", "A 比 B + sıfat", "A 比 B + adj", "📏"),
      p("今天比昨天冷", "jīntiān bǐ zuótiān lěng", "bugün dünden soğuk", "today is colder than yesterday", "比", "Zaman karşılaştırması", "Time comparison", "❄️"),
      p("汉语比英语难", "Hànyǔ bǐ Yīngyǔ nán", "Çince İngilizceden zor", "Chinese is harder than English", "比", "Konu karşılaştırması", "Topic comparison", "📚"),
      p("她比我忙", "tā bǐ wǒ máng", "o benden meşgul", "she is busier than me", "比", "Kişi + 比 + kişi", "Person + 比 + person", "😵"),
      p("这个比那个贵", "zhège bǐ nàge guì", "bu ondan pahalı", "this is more expensive than that", "比", "Nesne karşılaştırması", "Object comparison", "💰"),
      p("跑得比我快", "pǎo de bǐ wǒ kuài", "benden hızlı koşuyor", "runs faster than me", "比", "Fiil + 得 + 比", "Verb + 得 + 比", "🏃"),
      p("我没有他高", "wǒ méiyǒu tā gāo", "ben o kadar uzun değilim", "I am not as tall as him", "没有", "Olumsuz: 没有 + sıfat", "Negative: 没有 + adj", "🙅"),
      p("一点儿也不比你差", "yīdiǎnr yě bù bǐ nǐ chà", "senden hiç aşağı değil", "not worse than you at all", "比", "bù 比 — eşit/değil", "bù 比 — not inferior", "💪"),
      p("一年比一年好", "yī nián bǐ yī nián hǎo", "yıl yılından iyi", "better year by year", "比", "Tekrarlayan karşılaştırma", "Progressive comparison", "📈"),
      p("他比以前瘦了", "tā bǐ yǐqián shòu le", "eskisinden zayıf", "he is thinner than before", "比", "比 + 以前", "比 + before", "👤"),
    ],
  },
  {
    id: "hui-neng-keyi",
    seal: "会能可",
    titleTr: "会 · 能 · 可以",
    titleEn: "会 · 能 · 可以",
    tipTr:
      "Hepsi “yapabilir” gibi gelir: 会 öğrenilmiş beceri, 能 fiziksel/koşul imkânı, 可以 izin / mümkün.",
    tipEn:
      "All can mean “can”: 会 learned skill, 能 physical/conditional ability, 可以 permission / possibility.",
    emoji: "🔑",
    accent: "#059669",
    formula: "会 / 能 / 可以 + 动词",
    formulaTr: "beceri · imkân · izin",
    formulaEn: "skill · ability · permission",
    items: [
      p("我会说汉语", "wǒ huì shuō Hànyǔ", "Çince konuşabilirim", "I can speak Chinese", "会", "Öğrenilmiş beceri", "Learned skill", "🗣️"),
      p("他会开车", "tā huì kāichē", "araba kullanabilir", "he can drive", "会", "Beceri 会", "Skill 会", "🚗"),
      p("我会游泳", "wǒ huì yóuyǒng", "yüzebilirim", "I can swim", "会", "Spor / yetenek", "Sport / ability", "🏊"),
      p("我能看见", "wǒ néng kànjiàn", "görebiliyorum", "I can see (it)", "能", "Fiziksel / koşul imkânı", "Physical / situational ability", "👀"),
      p("今天能来吗", "jīntiān néng lái ma", "bugün gelebilir misin", "can you come today", "能", "Mümkün mü?", "Is it possible?", "📅"),
      p("我不能吃辣", "wǒ bù néng chī là", "acı yiyemem", "I can't eat spicy", "能", "Olumsuz 不能", "Negative 不能", "🌶️"),
      p("可以进来吗", "kěyǐ jìnlái ma", "girebilir miyim", "may I come in", "可以", "İzin sorma", "Ask permission", "🚪"),
      p("你可以坐这儿", "nǐ kěyǐ zuò zhèr", "buraya oturabilirsin", "you may sit here", "可以", "İzin verme", "Give permission", "💺"),
      p("这里可以拍照", "zhèlǐ kěyǐ pāizhào", "burada fotoğraf çekilebilir", "photos are allowed here", "可以", "Kural / mümkün", "Rule / allowed", "📷"),
      p("不会就学", "bú huì jiù xué", "bilmiyorsan öğren", "if you can't, then learn", "会", "不会 = bilmiyorum (beceri)", "不会 = don't know how", "📖"),
    ],
  },
  {
    id: "le",
    seal: "了字",
    titleTr: "了 — değişim / tamamlanma",
    titleEn: "了 — change / completion",
    tipTr:
      "了 çoğu zaman “oldu / tamamlandı / değişti” der. Fiilden sonra veya cümle sonunda gelir; her geçmiş zaman 了 değildir.",
    tipEn:
      "了 often marks “done / completed / changed.” After a verb or at sentence end — not every past tense needs 了.",
    emoji: "✅",
    accent: "#ea580c",
    formula: "动词 + 了 / 句子 + 了",
    formulaTr: "tamamlandı veya değişti",
    formulaEn: "completed or changed",
    items: [
      p("我吃了", "wǒ chī le", "yedim", "I ate / I've eaten", "了", "Fiil + 了", "Verb + 了", "🍜"),
      p("他来了", "tā lái le", "geldi", "he came / he's here", "了", "Varış / değişim", "Arrival / change", "👋"),
      p("下雨了", "xià yǔ le", "yağmur yağmaya başladı", "it started raining", "了", "Yeni durum", "New situation", "🌧️"),
      p("我二十岁了", "wǒ èrshí suì le", "yirmi yaşındayım (oldum)", "I'm twenty now", "了", "Değişim: yaş", "Change: age", "🎂"),
      p("太贵了", "tài guì le", "çok pahalı", "too expensive", "了", "太…了 abartı", "太…了 exaggeration", "💸"),
      p("好了", "hǎo le", "tamam / hazır", "OK / ready / done", "了", "Hazır / bitti", "Ready / finished", "👌"),
      p("我看完了", "wǒ kàn wán le", "bitirdim (okumayı/izlemeyi)", "I've finished watching/reading", "了", "结果 + 了", "Result + 了", "📺"),
      p("他走了", "tā zǒu le", "gitti", "he left", "了", "Ayrılış", "Departure", "🚪"),
      p("我懂了", "wǒ dǒng le", "anladım", "I get it now", "了", "Anlama değişimi", "Understanding change", "💡"),
      p("别说了", "bié shuō le", "konuşma artık", "stop talking", "了", "Durdurma / yeter", "Stop / enough", "🤫"),
    ],
  },
  {
    id: "questions",
    seal: "疑问",
    titleTr: "吗 · 呢 · 吧",
    titleEn: "吗 · 呢 · 吧",
    tipTr:
      "Soru ve yumuşak üslup ekleri: 吗 evet/hayır sorusu, 呢 “peki ya…?”, 吧 yumuşak öneri / varsayım.",
    tipEn:
      "Sentence particles: 吗 yes/no question, 呢 “what about…?”, 吧 soft suggestion / assumption.",
    emoji: "❓",
    accent: "#7c3aed",
    formula: "句子 + 吗 / 呢 / 吧",
    formulaTr: "soru · peki ya · öneri",
    formulaEn: "question · what about · suggestion",
    items: [
      p("你好吗", "nǐ hǎo ma", "nasılsın", "how are you", "吗", "Evet/hayır sorusu", "Yes/no question", "🙂"),
      p("你是学生吗", "nǐ shì xuésheng ma", "öğrenci misin", "are you a student", "吗", "是…吗", "是…吗", "🎓"),
      p("他呢", "tā ne", "ya o?", "what about him", "呢", "Peki ya X?", "What about X?", "👉"),
      p("我的书呢", "wǒ de shū ne", "kitabım nerede / ya kitabım", "where's my book / and my book", "呢", "Nerede / devam", "Where / follow-up", "📕"),
      p("我们走吧", "wǒmen zǒu ba", "hadi gidelim", "let's go", "吧", "Öneri", "Suggestion", "🚶"),
      p("挺好的吧", "tǐng hǎo de ba", "oldukça iyi, değil mi", "pretty good, right", "吧", "Varsayım / yumuşak", "Assumption / soft", "😊"),
      p("你叫什么名字", "nǐ jiào shénme míngzi", "adın ne", "what's your name", "什么", "Ne? 什么", "What? 什么", "🏷️"),
      p("这是谁的", "zhè shì shéi de", "bu kimin", "whose is this", "谁", "Kim? 谁", "Who? 谁", "👤"),
      p("你在哪儿", "nǐ zài nǎr", "neredesisin", "where are you", "哪儿", "Nerede? 哪儿/哪里", "Where? 哪儿/哪里", "📍"),
      p("为什么学汉语", "wèishénme xué Hànyǔ", "neden Çince öğreniyorsun", "why learn Chinese", "为什么", "Neden? 为什么", "Why? 为什么", "🤔"),
    ],
  },
  {
    id: "zai-you",
    seal: "在有",
    titleTr: "在 · 有",
    titleEn: "在 · 有",
    tipTr:
      "在 konum (“…da/de”), 有 varlık (“var / sahip”). 桌子上有书 = masanın üstünde kitap var.",
    tipEn:
      "在 = location (“at/in/on”), 有 = existence/possession (“there is / have”). 桌子上有书 = there is a book on the table.",
    emoji: "📍",
    accent: "#0891b2",
    formula: "在 + 地方 / 地方 + 有 + 东西",
    formulaTr: "konum · varlık",
    formulaEn: "location · existence",
    items: [
      p("我在家", "wǒ zài jiā", "evdeyim", "I am at home", "在", "Kişi + 在 + yer", "Person + 在 + place", "🏠"),
      p("书在桌子上", "shū zài zhuōzi shàng", "kitap masanın üstünde", "the book is on the table", "在", "Nesne + 在 + konum", "Object + 在 + place", "📕"),
      p("他在北京", "tā zài Běijīng", "o Pekin'de", "he is in Beijing", "在", "Şehir / ülke", "City / country", "🏙️"),
      p("我有一个哥哥", "wǒ yǒu yí ge gēge", "bir abim var", "I have an older brother", "有", "Sahip olma", "Possession", "👨"),
      p("桌子上有书", "zhuōzi shàng yǒu shū", "masada kitap var", "there is a book on the table", "有", "Yer + 有 + nesne", "Place + 有 + thing", "📦"),
      p("这里有人吗", "zhèlǐ yǒu rén ma", "burada kimse var mı", "is there anyone here", "有", "Varlık sorusu", "Existence question", "🙋"),
      p("我没有车", "wǒ méiyǒu chē", "arabam yok", "I don't have a car", "有", "Olumsuz 没有", "Negative 没有", "🚫"),
      p("猫在椅子下", "māo zài yǐzi xià", "kedi sandalyenin altında", "the cat is under the chair", "在", "下 / 上 / 里", "下 / 上 / 里", "🐱"),
      p("时间有限", "shíjiān yǒuxiàn", "zaman sınırlı", "time is limited", "有", "有 + sıfat kalıpları", "有 + adj patterns", "⏰"),
      p("他不在", "tā bú zài", "o burada değil", "he is not here / not in", "在", "不在 = yok / dışarıda", "不在 = not here", "🙈"),
    ],
  },
];

export function patternRulesTotalCount() {
  return PATTERN_RULES.reduce((n, g) => n + g.items.length, 0);
}
