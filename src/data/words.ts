import { SECOND_EXAMPLES, type Example } from "./secondExamples";

export type Level = 1 | 2 | 3 | 4 | 5 | 6;

export interface Word {
  id: string;
  hanzi: string;
  pinyin: string;
  turkish: string;
  level: Level;
  category: string;
  exampleHanzi: string;
  examplePinyin: string;
  exampleTurkish: string;
  example2Hanzi?: string;
  example2Pinyin?: string;
  example2Turkish?: string;
  /** Tüm örnek cümleler (tam HSK sözlüğünde 0-2 adet) */
  examples?: Example[];
  /** İngilizce anlam (fotoğraf araması ve ek bilgi için) */
  english?: string;
  /** Fotoğraf arama sorgusu (somut isimler) */
  photo?: string;
}

/** Kelimenin tüm örnek cümlelerini döndür (en az 2) */
export function getExamples(w: Word): Example[] {
  if (w.examples) return w.examples;
  const list: Example[] = [
    { hanzi: w.exampleHanzi, pinyin: w.examplePinyin, turkish: w.exampleTurkish },
  ];
  if (w.example2Hanzi && w.example2Pinyin && w.example2Turkish) {
    list.push({ hanzi: w.example2Hanzi, pinyin: w.example2Pinyin, turkish: w.example2Turkish });
  }
  return list;
}

export const CATEGORIES = [
  "Tümü",
  "Temel",
  "Günlük Hayat",
  "Yemek & İçmek",
  "Aile & İnsanlar",
  "Seyahat",
  "Alışveriş",
  "İş & Okul",
  "Sayı & Zaman",
  "Doğa & Hayvan",
  "Duygu & Sıfat",
  "İsim",
  "Fiil",
  "Sıfat",
  "Zarf",
  "Zamir",
  "Sayı",
  "Ölçü sözcüğü",
  "Bağlaç",
  "Edat",
  "Deyim",
  "Zaman",
  "Diğer",
] as const;

export const WORDS: Word[] = [
  // HSK 1 - Temel
  { id: "w001", hanzi: "你好", pinyin: "nǐ hǎo", turkish: "merhaba", level: 1, category: "Temel", exampleHanzi: "你好，我是艾莉。", examplePinyin: "Nǐ hǎo, wǒ shì Àilì.", exampleTurkish: "Merhaba, ben Elif." },
  { id: "w002", hanzi: "谢谢", pinyin: "xièxie", turkish: "teşekkür ederim", level: 1, category: "Temel", exampleHanzi: "谢谢你的帮助！", examplePinyin: "Xièxie nǐ de bāngzhù!", exampleTurkish: "Yardımın için teşekkürler!" },
  { id: "w003", hanzi: "再见", pinyin: "zài jiàn", turkish: "hoşça kal / görüşürüz", level: 1, category: "Temel", exampleHanzi: "再见，明天见！", examplePinyin: "Zài jiàn, míngtiān jiàn!", exampleTurkish: "Görüşürüz, yarın görüşürüz!" },
  { id: "w004", hanzi: "我", pinyin: "wǒ", turkish: "ben", level: 1, category: "Temel", exampleHanzi: "我是学生。", examplePinyin: "Wǒ shì xuésheng.", exampleTurkish: "Ben öğrenciyim." },
  { id: "w005", hanzi: "你", pinyin: "nǐ", turkish: "sen", level: 1, category: "Temel", exampleHanzi: "你好吗？", examplePinyin: "Nǐ hǎo ma?", exampleTurkish: "Nasılsın?" },
  { id: "w006", hanzi: "他", pinyin: "tā", turkish: "o (erkek)", level: 1, category: "Temel", exampleHanzi: "他是医生。", examplePinyin: "Tā shì yīshēng.", exampleTurkish: "O bir doktordur." },
  { id: "w007", hanzi: "不", pinyin: "bù", turkish: "değil / hayır", level: 1, category: "Temel", exampleHanzi: "我不吃肉。", examplePinyin: "Wǒ bù chī ròu.", exampleTurkish: "Ben et yemiyorum." },
  { id: "w008", hanzi: "是", pinyin: "shì", turkish: "dir / -dır", level: 1, category: "Temel", exampleHanzi: "这是我的家。", examplePinyin: "Zhè shì wǒ de jiā.", exampleTurkish: "Bu benim evim." },
  { id: "w009", hanzi: "的", pinyin: "de", turkish: "nin / -nın (aitlik)", level: 1, category: "Temel", exampleHanzi: "我的书。", examplePinyin: "Wǒ de shū.", exampleTurkish: "Benim kitabım." },
  { id: "w010", hanzi: "了", pinyin: "le", turkish: "di (geçmiş zaman)", level: 1, category: "Temel", exampleHanzi: "我吃饭了。", examplePinyin: "Wǒ chī fàn le.", exampleTurkish: "Yemek yedim." },
  { id: "w011", hanzi: "人", pinyin: "rén", turkish: "insan / kişi", level: 1, category: "Temel", exampleHanzi: "这个人很好。", examplePinyin: "Zhège rén hěn hǎo.", exampleTurkish: "Bu kişi çok iyi." },
  { id: "w012", hanzi: "大", pinyin: "dà", turkish: "büyük", level: 1, category: "Duygu & Sıfat", exampleHanzi: "大房子。", examplePinyin: "Dà fángzi.", exampleTurkish: "Büyük ev." },
  { id: "w013", hanzi: "小", pinyin: "xiǎo", turkish: "küçük", level: 1, category: "Duygu & Sıfat", exampleHanzi: "小猫很可爱。", examplePinyin: "Xiǎo māo hěn kě'ài.", exampleTurkish: "Küçük kedi çok sevimli." },
  { id: "w014", hanzi: "好", pinyin: "hǎo", turkish: "iyi / güzel", level: 1, category: "Duygu & Sıfat", exampleHanzi: "今天天气好。", examplePinyin: "Jīntiān tiānqì hǎo.", exampleTurkish: "Bugün hava güzel." },
  { id: "w015", hanzi: "多", pinyin: "duō", turkish: "çok", level: 1, category: "Temel", exampleHanzi: "多谢！", examplePinyin: "Duō xiè!", exampleTurkish: "Çok teşekkürler!" },
  { id: "w016", hanzi: "少", pinyin: "shǎo", turkish: "az / daha az", level: 1, category: "Temel", exampleHanzi: "我少吃糖。", examplePinyin: "Wǒ shǎo chī táng.", exampleTurkish: "Az şeker yerim." },
  { id: "w017", hanzi: "中国", pinyin: "Zhōngguó", turkish: "Çin", level: 1, category: "Temel", exampleHanzi: "我爱中国。", examplePinyin: "Wǒ ài Zhōngguó.", exampleTurkish: "Çin'i seviyorum." },
  { id: "w018", hanzi: "土耳其", pinyin: "Tǔěrqí", turkish: "Türkiye", level: 1, category: "Temel", exampleHanzi: "我是土耳其人。", examplePinyin: "Wǒ shì Tǔěrqí rén.", exampleTurkish: "Ben Türkiyeliyim." },
  { id: "w019", hanzi: "北京", pinyin: "Běijīng", turkish: "Pekin", level: 1, category: "Seyahat", exampleHanzi: "北京很大。", examplePinyin: "Běijīng hěn dà.", exampleTurkish: "Pekin çok büyük." },
  { id: "w020", hanzi: "水", pinyin: "shuǐ", turkish: "su", level: 1, category: "Yemek & İçmek", exampleHanzi: "我要水。", examplePinyin: "Wǒ yào shuǐ.", exampleTurkish: "Su istiyorum." },

  // HSK 1 - Günlük / Yemek / Aile
  { id: "w021", hanzi: "吃", pinyin: "chī", turkish: "yemek (fiil)", level: 1, category: "Yemek & İçmek", exampleHanzi: "我们吃面条。", examplePinyin: "Wǒmen chī miàntiáo.", exampleTurkish: "Biz erişte yiyoruz." },
  { id: "w022", hanzi: "喝", pinyin: "hē", turkish: "içmek", level: 1, category: "Yemek & İçmek", exampleHanzi: "我想喝茶。", examplePinyin: "Wǒ xiǎng hē chá.", exampleTurkish: "Çay içmek istiyorum." },
  { id: "w023", hanzi: "茶", pinyin: "chá", turkish: "çay", level: 1, category: "Yemek & İçmek", exampleHanzi: "中国茶很有名。", examplePinyin: "Zhōngguó chá hěn yǒumíng.", exampleTurkish: "Çin çayı çok ünlüdür." },
  { id: "w024", hanzi: "米饭", pinyin: "mǐfàn", turkish: "pilav / pişmiş pirinç", level: 1, category: "Yemek & İçmek", exampleHanzi: "我要米饭。", examplePinyin: "Wǒ yào mǐfàn.", exampleTurkish: "Pilav istiyorum." },
  { id: "w025", hanzi: "朋友", pinyin: "péngyou", turkish: "arkadaş", level: 1, category: "Aile & İnsanlar", exampleHanzi: "他是我的朋友。", examplePinyin: "Tā shì wǒ de péngyou.", exampleTurkish: "O benim arkadaşım." },
  { id: "w026", hanzi: "爸爸", pinyin: "bàba", turkish: "baba", level: 1, category: "Aile & İnsanlar", exampleHanzi: "爸爸很好。", examplePinyin: "Bàba hěn hǎo.", exampleTurkish: "Babam çok iyidir." },
  { id: "w027", hanzi: "妈妈", pinyin: "māma", turkish: "anne", level: 1, category: "Aile & İnsanlar", exampleHanzi: "妈妈做饭很好吃。", examplePinyin: "Māma zuò fàn hěn hǎochī.", exampleTurkish: "Annem yemek çok güzel yapar." },
  { id: "w028", hanzi: "儿子", pinyin: "érzi", turkish: "oğul", level: 1, category: "Aile & İnsanlar", exampleHanzi: "我有一个儿子。", examplePinyin: "Wǒ yǒu yí ge érzi.", exampleTurkish: "Bir oğlum var." },
  { id: "w029", hanzi: "女儿", pinyin: "nǚér", turkish: "kız çocuk", level: 1, category: "Aile & İnsanlar", exampleHanzi: "她是我的女儿。", examplePinyin: "Tā shì wǒ de nǚér.", exampleTurkish: "O benim kızım." },
  { id: "w030", hanzi: "爱", pinyin: "ài", turkish: "sevmek / aşk", level: 1, category: "Duygu & Sıfat", exampleHanzi: "我爱你。", examplePinyin: "Wǒ ài nǐ.", exampleTurkish: "Seni seviyorum." },
  { id: "w031", hanzi: "喜欢", pinyin: "xǐhuān", turkish: "sevmek / hoşlanmak", level: 1, category: "Duygu & Sıfat", exampleHanzi: "我喜欢音乐。", examplePinyin: "Wǒ xǐhuān yīnyuè.", exampleTurkish: "Müzik seviyorum." },
  { id: "w032", hanzi: "工作", pinyin: "gōngzuò", turkish: "iş / çalışmak", level: 1, category: "İş & Okul", exampleHanzi: "我去工作。", examplePinyin: "Wǒ qù gōngzuò.", exampleTurkish: "İşe gidiyorum." },
  { id: "w033", hanzi: "学生", pinyin: "xuésheng", turkish: "öğrenci", level: 1, category: "İş & Okul", exampleHanzi: "我是学生。", examplePinyin: "Wǒ shì xuésheng.", exampleTurkish: "Ben öğrenciyim." },
  { id: "w034", hanzi: "老师", pinyin: "lǎoshī", turkish: "öğretmen", level: 1, category: "İş & Okul", exampleHanzi: "老师很好。", examplePinyin: "Lǎoshī hěn hǎo.", exampleTurkish: "Öğretmen çok iyidir." },
  { id: "w035", hanzi: "医生", pinyin: "yīshēng", turkish: "doktor", level: 1, category: "İş & Okul", exampleHanzi: "他是医生。", examplePinyin: "Tā shì yīshēng.", exampleTurkish: "O doktordur." },
  { id: "w036", hanzi: "学校", pinyin: "xuéxiào", turkish: "okul", level: 1, category: "İş & Okul", exampleHanzi: "我去学校。", examplePinyin: "Wǒ qù xuéxiào.", exampleTurkish: "Okula gidiyorum." },
  { id: "w037", hanzi: "家", pinyin: "jiā", turkish: "ev / aile", level: 1, category: "Günlük Hayat", exampleHanzi: "我家很大。", examplePinyin: "Wǒ jiā hěn dà.", exampleTurkish: "Benim evim çok büyük." },
  { id: "w038", hanzi: "去", pinyin: "qù", turkish: "gitmek", level: 1, category: "Günlük Hayat", exampleHanzi: "我去市场。", examplePinyin: "Wǒ qù shìchǎng.", exampleTurkish: "Pazara gidiyorum." },
  { id: "w039", hanzi: "来", pinyin: "lái", turkish: "gelmek", level: 1, category: "Günlük Hayat", exampleHanzi: "他明天来。", examplePinyin: "Tā míngtiān lái.", exampleTurkish: "O yarın gelecek." },
  { id: "w040", hanzi: "看", pinyin: "kàn", turkish: "bakmak / izlemek", level: 1, category: "Günlük Hayat", exampleHanzi: "我想看电影。", examplePinyin: "Wǒ xiǎng kàn diànyǐng.", exampleTurkish: "Film izlemek istiyorum." },

  // HSK 2
  { id: "w041", hanzi: "时间", pinyin: "shíjiān", turkish: "zaman / vakit", level: 2, category: "Sayı & Zaman", exampleHanzi: "现在几点？", examplePinyin: "Xiànzài jǐ diǎn?", exampleTurkish: "Şimdi saat kaç?" },
  { id: "w042", hanzi: "今天", pinyin: "jīntiān", turkish: "bugün", level: 2, category: "Sayı & Zaman", exampleHanzi: "今天很热。", examplePinyin: "Jīntiān hěn rè.", exampleTurkish: "Bugün çok sıcak." },
  { id: "w043", hanzi: "明天", pinyin: "míngtiān", turkish: "yarın", level: 2, category: "Sayı & Zaman", exampleHanzi: "明天见！", examplePinyin: "Míngtiān jiàn!", exampleTurkish: "Yarın görüşürüz!" },
  { id: "w044", hanzi: "昨天", pinyin: "zuótiān", turkish: "dün", level: 2, category: "Sayı & Zaman", exampleHanzi: "昨天我很忙。", examplePinyin: "Zuótiān wǒ hěn máng.", exampleTurkish: "Dün çok meşguldüm." },
  { id: "w045", hanzi: "现在", pinyin: "xiànzài", turkish: "şimdi", level: 2, category: "Sayı & Zaman", exampleHanzi: "我现在吃饭。", examplePinyin: "Wǒ xiànzài chīfàn.", exampleTurkish: "Şimdi yemek yiyorum." },
  { id: "w046", hanzi: "已经", pinyin: "yǐjīng", turkish: "çoktan / şimdiden", level: 2, category: "Sayı & Zaman", exampleHanzi: "我已经吃饭了。", examplePinyin: "Wǒ yǐjīng chī fàn le.", exampleTurkish: "Ben çoktan yemek yedim." },
  { id: "w047", hanzi: "想", pinyin: "xiǎng", turkish: "istemek / düşünmek", level: 2, category: "Duygu & Sıfat", exampleHanzi: "我想喝水。", examplePinyin: "Wǒ xiǎng hē shuǐ.", exampleTurkish: "Su içmek istiyorum." },
  { id: "w048", hanzi: "要", pinyin: "yào", turkish: "istemek / lazım", level: 2, category: "Günlük Hayat", exampleHanzi: "我要这个。", examplePinyin: "Wǒ yào zhège.", exampleTurkish: "Bunu istiyorum." },
  { id: "w049", hanzi: "可以", pinyin: "kěyǐ", turkish: "yapabilir / olur", level: 2, category: "Günlük Hayat", exampleHanzi: "你可以吗？", examplePinyin: "Nǐ kěyǐ ma?", exampleTurkish: "Yapabilir misin?" },
  { id: "w050", hanzi: "很", pinyin: "hěn", turkish: "çok (derece bildireci)", level: 2, category: "Temel", exampleHanzi: "今天很冷。", examplePinyin: "Jīntiān hěn lěng.", exampleTurkish: "Bugün çok soğuk." },
  { id: "w051", hanzi: "太", pinyin: "tài", turkish: "aşırı / fazla", level: 2, category: "Temel", exampleHanzi: "太好了！", examplePinyin: "Tài hǎo le!", exampleTurkish: "Harika! (fazla iyi)" },
  { id: "w052", hanzi: "非常", pinyin: "fēicháng", turkish: "çok / son derece", level: 2, category: "Temel", exampleHanzi: "我非常喜欢你。", examplePinyin: "Wǒ fēicháng xǐhuān nǐ.", exampleTurkish: "Seni çok seviyorum." },
  { id: "w053", hanzi: "因为", pinyin: "yīnwèi", turkish: "çünkü", level: 2, category: "Temel", exampleHanzi: "因为我很累。", examplePinyin: "Yīnwèi wǒ hěn lèi.", exampleTurkish: "Çünkü çok yorgunum." },
  { id: "w054", hanzi: "所以", pinyin: "suǒyǐ", turkish: "bu yüzden", level: 2, category: "Temel", exampleHanzi: "所以我不去。", examplePinyin: "Suǒyǐ wǒ bú qù.", exampleTurkish: "Bu yüzden gitmiyorum." },
  { id: "w055", hanzi: "但是", pinyin: "dànshì", turkish: "ama / fakat", level: 2, category: "Temel", exampleHanzi: "我想去，但是很贵。", examplePinyin: "Wǒ xiǎng qù, dànshì hěn guì.", exampleTurkish: "Gitmek istiyorum ama çok pahalı." },
  { id: "w056", hanzi: "如果", pinyin: "rúguǒ", turkish: "eğer / -se", level: 2, category: "Temel", exampleHanzi: "如果下雨，我不去。", examplePinyin: "Rúguǒ xià yǔ, wǒ bú qù.", exampleTurkish: "Yağmur yağarsa gitmem." },
  { id: "w057", hanzi: "车", pinyin: "chē", turkish: "araba", level: 2, category: "Seyahat", exampleHanzi: "我开车去。", examplePinyin: "Wǒ kāi chē qù.", exampleTurkish: "Arabayla gidiyorum." },
  { id: "w058", hanzi: "飞机", pinyin: "fēijī", turkish: "uçak", level: 2, category: "Seyahat", exampleHanzi: "飞机几点飞？", examplePinyin: "Fēijī jǐ diǎn fēi?", exampleTurkish: "Uçak kaçta kalkıyor?" },
  { id: "w059", hanzi: "火车", pinyin: "huǒchē", turkish: "tren", level: 2, category: "Seyahat", exampleHanzi: "火车很方便。", examplePinyin: "Huǒchē hěn fāngbiàn.", exampleTurkish: "Tren çok rahat." },
  { id: "w060", hanzi: "车站", pinyin: "chēzhàn", turkish: "istasyon / otogar", level: 2, category: "Seyahat", exampleHanzi: "车站在哪里？", examplePinyin: "Chēzhàn zài nǎlǐ?", exampleTurkish: "İstasyon nerede?" },
  { id: "w061", hanzi: "医院", pinyin: "yīyuàn", turkish: "hastane", level: 2, category: "Temel", exampleHanzi: "我去医院。", examplePinyin: "Wǒ qù yīyuàn.", exampleTurkish: "Hastaneye gidiyorum." },
  { id: "w062", hanzi: "药店", pinyin: "yàodiàn", turkish: "eczane", level: 2, category: "Günlük Hayat", exampleHanzi: "药店在哪里？", examplePinyin: "Yàodiàn zài nǎlǐ?", exampleTurkish: "Eczane nerede?" },
  { id: "w063", hanzi: "银行", pinyin: "yínháng", turkish: "banka", level: 2, category: "Alışveriş", exampleHanzi: "银行在那边。", examplePinyin: "Yínháng zài nà biān.", exampleTurkish: "Banka o tarafta." },
  { id: "w064", hanzi: "市场", pinyin: "shìchǎng", turkish: "pazar / market", level: 2, category: "Alışveriş", exampleHanzi: "我去市场买菜。", examplePinyin: "Wǒ qù shìchǎng mǎi cài.", exampleTurkish: "Pazardan sebze almaya gidiyorum." },
  { id: "w065", hanzi: "商店", pinyin: "shāngdiàn", turkish: "mağaza / dükkân", level: 2, category: "Alışveriş", exampleHanzi: "商店开门了。", examplePinyin: "Shāngdiàn kāimén le.", exampleTurkish: "Mağaza açıldı." },
  { id: "w066", hanzi: "贵", pinyin: "guì", turkish: "pahalı", level: 2, category: "Alışveriş", exampleHanzi: "这个太贵了。", examplePinyin: "Zhège tài guì le.", exampleTurkish: "Bu çok pahalı." },
  { id: "w067", hanzi: "便宜", pinyin: "piányi", turkish: "ucuz", level: 2, category: "Alışveriş", exampleHanzi: "这里便宜。", examplePinyin: "Zhèlǐ piányi.", exampleTurkish: "Burası ucuz." },
  { id: "w068", hanzi: "好吃", pinyin: "hǎochī", turkish: "lezzetli / tasty", level: 2, category: "Yemek & İçmek", exampleHanzi: "这个很好吃。", examplePinyin: "Zhège hěn hǎochī.", exampleTurkish: "Bu çok lezzetli." },
  { id: "w069", hanzi: "好喝", pinyin: "hǎohē", turkish: "içimi güzel", level: 2, category: "Yemek & İçmek", exampleHanzi: "茶很好喝。", examplePinyin: "Chá hěn hǎohē.", exampleTurkish: "Çay çok güzel." },
  { id: "w070", hanzi: "饱", pinyin: "bǎo", turkish: "doygun / tok", level: 2, category: "Yemek & İçmek", exampleHanzi: "我吃饱了。", examplePinyin: "Wǒ chī bǎo le.", exampleTurkish: "Doydum." },

  // HSK 3
  { id: "w071", hanzi: "快乐", pinyin: "kuàilè", turkish: "mutlu / neşe", level: 3, category: "Duygu & Sıfat", exampleHanzi: "生日快乐！", examplePinyin: "Shēngrì kuàilè!", exampleTurkish: "İyi ki doğdun!" },
  { id: "w072", hanzi: "难过", pinyin: "nán guò", turkish: "üzgün", level: 3, category: "Duygu & Sıfat", exampleHanzi: "我有点难过。", examplePinyin: "Wǒ yǒudiǎn nán guò.", exampleTurkish: "Biraz üzgünüm." },
  { id: "w073", hanzi: "开心", pinyin: "kāixīn", turkish: "neşeli / mutlu", level: 3, category: "Duygu & Sıfat", exampleHanzi: "我很开心。", examplePinyin: "Wǒ hěn kāixīn.", exampleTurkish: "Çok mutluyum." },
  { id: "w074", hanzi: "生气", pinyin: "shēng qì", turkish: "kızgın", level: 3, category: "Duygu & Sıfat", exampleHanzi: "他生气了。", examplePinyin: "Tā shēng qì le.", exampleTurkish: "O kızdı." },
  { id: "w075", hanzi: "紧张", pinyin: "jǐnzhāng", turkish: "gergin / heyecanlı", level: 3, category: "Duygu & Sıfat", exampleHanzi: "考试前我很紧张。", examplePinyin: "Kǎoshì qián wǒ hěn jǐnzhāng.", exampleTurkish: "Sınavdan önce çok gerginim." },
  { id: "w076", hanzi: "容易", pinyin: "róngyì", turkish: "kolay", level: 3, category: "Duygu & Sıfat", exampleHanzi: "这本书容易。", examplePinyin: "Zhě běn shū róngyì.", exampleTurkish: "Bu kitap kolay." },
  { id: "w077", hanzi: "难", pinyin: "nán", turkish: "zor", level: 3, category: "Duygu & Sıfat", exampleHanzi: "中文很难。", examplePinyin: "Zhōngwén hěn nán.", exampleTurkish: "Çince çok zor." },
  { id: "w078", hanzi: "重要", pinyin: "zhòngyào", turkish: "önemli", level: 3, category: "Temel", exampleHanzi: "健康很重要。", examplePinyin: "Jiànkāng hěn zhòngyào.", exampleTurkish: "Sağlık çok önemli." },
  { id: "w079", hanzi: "决定", pinyin: "juédìng", turkish: "karar vermek", level: 3, category: "Temel", exampleHanzi: "我决定学习中文。", examplePinyin: "Wǒ juédìng xuéxí Zhōngwén.", exampleTurkish: "Çince öğrenmeye karar verdim." },
  { id: "w080", hanzi: "开始", pinyin: "kāishǐ", turkish: "başlamak", level: 3, category: "Temel", exampleHanzi: "我们开始吧。", examplePinyin: "Wǒmen kāishǐ ba.", exampleTurkish: "Hadi başlayalım." },
  { id: "w081", hanzi: "结束", pinyin: "jiéshù", turkish: "bitmek / sona ermek", level: 3, category: "Temel", exampleHanzi: "电影结束了。", examplePinyin: "Diànyǐng jiéshù le.", exampleTurkish: "Film bitti." },
  { id: "w082", hanzi: "旅游", pinyin: "lǚyóu", turkish: "seyahat etmek", level: 3, category: "Seyahat", exampleHanzi: "我想去旅游。", examplePinyin: "Wǒ xiǎng qù lǚyóu.", exampleTurkish: "Seyahate gitmek istiyorum." },
  { id: "w083", hanzi: "度假", pinyin: "dù jià", turkish: "tatil yapmak", level: 3, category: "Seyahat", exampleHanzi: "我们在度假。", examplePinyin: "Wǒmen zài dù jià.", exampleTurkish: "Tatildeyiz." },
  { id: "w084", hanzi: "酒店", pinyin: "jiǔdiàn", turkish: "otel", level: 3, category: "Seyahat", exampleHanzi: "酒店在哪里？", examplePinyin: "Jiǔdiàn zài nǎlǐ?", exampleTurkish: "Otel nerede?" },
  { id: "w085", hanzi: "护照", pinyin: "hùzhào", turkish: "pasaport", level: 3, category: "Seyahat", exampleHanzi: "请出示护照。", examplePinyin: "Qǐng chūshì hùzhào.", exampleTurkish: "Lütfen pasaport gösterin." },
  { id: "w086", hanzi: "天气", pinyin: "tiānqì", turkish: "hava (durumu)", level: 3, category: "Doğa & Hayvan", exampleHanzi: "今天天气好。", examplePinyin: "Jīntiān tiānqì hǎo.", exampleTurkish: "Bugün hava güzel." },
  { id: "w087", hanzi: "下雨", pinyin: "xià yǔ", turkish: "yağmur yağmak", level: 3, category: "Doğa & Hayvan", exampleHanzi: "外面下雨了。", examplePinyin: "Wàimiàn xià yǔ le.", exampleTurkish: "Dışarıda yağmur yağdı." },
  { id: "w088", hanzi: "下雪", pinyin: "xià xuě", turkish: "kar yağmak", level: 3, category: "Doğa & Hayvan", exampleHanzi: "冬天会下雪。", examplePinyin: "Dōngtiān huì xià xuě.", exampleTurkish: "Kışın kar yağar." },
  { id: "w089", hanzi: "太阳", pinyin: "tàiyáng", turkish: "güneş", level: 3, category: "Doğa & Hayvan", exampleHanzi: "太阳很大。", examplePinyin: "Tàiyáng hěn dà.", exampleTurkish: "Güneş çok büyük." },
  { id: "w090", hanzi: "月亮", pinyin: "yuèliang", turkish: "ay", level: 3, category: "Doğa & Hayvan", exampleHanzi: "月亮很美。", examplePinyin: "Yuèliang hěn měi.", exampleTurkish: "Ay çok güzel." },
  { id: "w091", hanzi: "狗", pinyin: "gǒu", turkish: "köpek", level: 3, category: "Doğa & Hayvan", exampleHanzi: "狗很忠诚。", examplePinyin: "Gǒu hěn zhōngchéng.", exampleTurkish: "Köpek çok sadıktır." },
  { id: "w092", hanzi: "猫", pinyin: "māo", turkish: "kedi", level: 3, category: "Doğa & Hayvan", exampleHanzi: "猫在睡觉。", examplePinyin: "Māo zài shuìjiào.", exampleTurkish: "Kedi uyuyor." },
  { id: "w093", hanzi: "鸟", pinyin: "niǎo", turkish: "kuş", level: 3, category: "Doğa & Hayvan", exampleHanzi: "鸟在唱歌。", examplePinyin: "Niǎo zài chàng gē.", exampleTurkish: "Kuş şarkı söylüyor." },
  { id: "w094", hanzi: "鱼", pinyin: "yú", turkish: "balık", level: 3, category: "Doğa & Hayvan", exampleHanzi: "我喜欢吃鱼。", examplePinyin: "Wǒ xǐhuān chī yú.", exampleTurkish: "Balık yemeyi severim." },
  { id: "w095", hanzi: "花", pinyin: "huā", turkish: "çiçek", level: 3, category: "Doğa & Hayvan", exampleHanzi: "花很香。", examplePinyin: "Huā hěn xiāng.", exampleTurkish: "Çiçek çok kokulu." },
  { id: "w096", hanzi: "树", pinyin: "shù", turkish: "ağaç", level: 3, category: "Doğa & Hayvan", exampleHanzi: "树很高。", examplePinyin: "Shù hěn gāo.", exampleTurkish: "Ağaç çok yüksek." },
  { id: "w097", hanzi: "山", pinyin: "shān", turkish: "dağ", level: 3, category: "Doğa & Hayvan", exampleHanzi: "山很好看。", examplePinyin: "Shān hěn hǎokàn.", exampleTurkish: "Dağ çok güzel görünüyor." },
  { id: "w098", hanzi: "河", pinyin: "hé", turkish: "nehir", level: 3, category: "Doğa & Hayvan", exampleHanzi: "河水很清。", examplePinyin: "Hé shuǐ hěn qīng.", exampleTurkish: "Nehir suyu çok berrak." },
  { id: "w099", hanzi: "海", pinyin: "hǎi", turkish: "deniz", level: 3, category: "Doğa & Hayvan", exampleHanzi: "我想去海边。", examplePinyin: "Wǒ xiǎng qù hǎi biān.", exampleTurkish: "Denize gitmek istiyorum." },
  { id: "w100", hanzi: "学习", pinyin: "xuéxí", turkish: "öğrenmek / ders çalışmak", level: 3, category: "İş & Okul", exampleHanzi: "我学习中文。", examplePinyin: "Wǒ xuéxí Zhōngwén.", exampleTurkish: "Çince öğreniyorum." },
  { id: "w101", hanzi: "考试", pinyin: "kǎoshì", turkish: "sınav", level: 3, category: "İş & Okul", exampleHanzi: "明天有考试。", examplePinyin: "Míngtiān yǒu kǎoshì.", exampleTurkish: "Yarın sınav var." },
  { id: "w102", hanzi: "作业", pinyin: "zuòyè", turkish: "ödev", level: 3, category: "İş & Okul", exampleHanzi: "我写作业。", examplePinyin: "Wǒ xiě zuòyè.", exampleTurkish: "Ödev yazıyorum." },
  { id: "w103", hanzi: "问题", pinyin: "wèntí", turkish: "soru / problem", level: 3, category: "İş & Okul", exampleHanzi: "有什么问题？", examplePinyin: "Yǒu shénme wèntí?", exampleTurkish: "Ne sorun var?" },
  { id: "w104", hanzi: "回答", pinyin: "huídá", turkish: "cevaplamak", level: 3, category: "İş & Okul", exampleHanzi: "请回答问题。", examplePinyin: "Qǐng huídá wèntí.", exampleTurkish: "Lütfen soruyu cevapla." },
  { id: "w105", hanzi: "电脑", pinyin: "diànnǎo", turkish: "bilgisayar", level: 3, category: "İş & Okul", exampleHanzi: "我的电脑很新。", examplePinyin: "Wǒ de diànnǎo hěn xīn.", exampleTurkish: "Bilgisayarım çok yeni." },
  { id: "w106", hanzi: "手机", pinyin: "shǒujī", turkish: "cep telefonu", level: 3, category: "Günlük Hayat", exampleHanzi: "我的手机没电了。", examplePinyin: "Wǒ de shǒujī méi diàn le.", exampleTurkish: "Telefonumun şarjı bitti." },
  { id: "w107", hanzi: "钱", pinyin: "qián", turkish: "para", level: 3, category: "Alışveriş", exampleHanzi: "我没有钱。", examplePinyin: "Wǒ méiyǒu qián.", exampleTurkish: "Param yok." },
  { id: "w108", hanzi: "价格", pinyin: "jiàgé", turkish: "fiyat", level: 3, category: "Alışveriş", exampleHanzi: "这个价格是多少？", examplePinyin: "Zhège jiàgé shì duōshao?", exampleTurkish: "Bunun fiyatı ne kadar?" },
  { id: "w109", hanzi: "咖啡", pinyin: "kāfēi", turkish: "kahve", level: 3, category: "Yemek & İçmek", exampleHanzi: "我早上喝咖啡。", examplePinyin: "Wǒ zǎoshang hē kāfēi.", exampleTurkish: "Sabahları kahve içerim." },
  { id: "w110", hanzi: "饺子", pinyin: "jiǎozi", turkish: "Çin mantısı", level: 3, category: "Yemek & İçmek", exampleHanzi: "饺子很好吃。", examplePinyin: "Jiǎozi hěn hǎochī.", exampleTurkish: "Mantı çok lezzetli." },

  // HSK 4
  { id: "w111", hanzi: "幸福", pinyin: "xìngfú", turkish: "mutluluk / huzur", level: 4, category: "Duygu & Sıfat", exampleHanzi: "家庭幸福。", examplePinyin: "Jiātíng xìngfú.", exampleTurkish: "Aile huzurlu." },
  { id: "w112", hanzi: "成功", pinyin: "chénggōng", turkish: "başarı / başarılı olmak", level: 4, category: "Temel", exampleHanzi: "祝你成功！", examplePinyin: "Zhù nǐ chénggōng!", exampleTurkish: "Başarılar dilerim!" },
  { id: "w113", hanzi: "失败", pinyin: "shībài", turkish: "başarısızlık / yenilgi", level: 4, category: "Temel", exampleHanzi: "失败是成功之母。", examplePinyin: "Shībài shì chénggōng zhī mǔ.", exampleTurkish: "Başarısızlık başarının anasıdır." },
  { id: "w114", hanzi: "努力", pinyin: "nǔlì", turkish: "çaba / gayret etmek", level: 4, category: "İş & Okul", exampleHanzi: "我会努力学习。", examplePinyin: "Wǒ huì nǔlì xuéxí.", exampleTurkish: "Çok çalışacağım." },
  { id: "w115", hanzi: "方便", pinyin: "fāngbiàn", turkish: "kolay / uygun / pratik", level: 4, category: "Günlük Hayat", exampleHanzi: "这很方便。", examplePinyin: "Zhè hěn fāngbiàn.", exampleTurkish: "Bu çok pratik." },
  { id: "w116", hanzi: "麻烦", pinyin: "máfān", turkish: "zahmet / sorun / rahatsızlık", level: 4, category: "Günlük Hayat", exampleHanzi: "麻烦你了。", examplePinyin: "Máfān nǐ le.", exampleTurkish: "Zahmet oldu." },
  { id: "w117", hanzi: "健康", pinyin: "jiànkāng", turkish: "sağlık / sağlıklı", level: 4, category: "Duygu & Sıfat", exampleHanzi: "健康最重要。", examplePinyin: "Jiànkāng zuì zhòngyào.", exampleTurkish: "Sağlık en önemli." },
  { id: "w118", hanzi: "生病", pinyin: "shēng bìng", turkish: "hastalanmak", level: 4, category: "Günlük Hayat", exampleHanzi: "他生病了。", examplePinyin: "Tā shēng bìng le.", exampleTurkish: "O hastalandı." },
  { id: "w119", hanzi: "感觉", pinyin: "gǎnjué", turkish: "his / duygu / hissetmek", level: 4, category: "Duygu & Sıfat", exampleHanzi: "感觉很好。", examplePinyin: "Gǎnjué hěn hǎo.", exampleTurkish: "Çok iyi hissettiriyor." },
  { id: "w120", hanzi: "机会", pinyin: "jīhuì", turkish: "fırsat / şans", level: 4, category: "Temel", exampleHanzi: "这是好机会。", examplePinyin: "Zhè shì hǎo jīhuì.", exampleTurkish: "Bu iyi bir fırsat." },
];

// İkinci örnek cümleleri WORDS'a işle (her kelimede en az 2 cümle)
for (const w of WORDS) {
  const s = SECOND_EXAMPLES[w.id];
  if (s) {
    w.example2Hanzi = s.hanzi;
    w.example2Pinyin = s.pinyin;
    w.example2Turkish = s.turkish;
  }
}

export const LEVEL_LABEL: Record<Level, string> = {
  1: "HSK 1",
  2: "HSK 2",
  3: "HSK 3",
  4: "HSK 4",
  5: "HSK 5",
  6: "HSK 6",
};

export const LEVELS: Level[] = [1, 2, 3, 4, 5, 6];

export function getWordsByLevel(level?: Level | "all", category?: string, query?: string): Word[] {
  let list = WORDS;
  if (level && level !== "all") list = list.filter((w) => w.level === level);
  if (category && category !== "Tümü") list = list.filter((w) => w.category === category);
  if (query) {
    const q = query.toLowerCase().trim();
    list = list.filter(
      (w) =>
        w.hanzi.includes(q) ||
        w.pinyin.toLowerCase().includes(q) ||
        w.turkish.toLowerCase().includes(q)
    );
  }
  return list;
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function pickDistractors(correct: Word, count = 3, pool: Word[] = WORDS): Word[] {
  const others = pool.filter((w) => w.id !== correct.id);
  return shuffle(others).slice(0, count);
}
