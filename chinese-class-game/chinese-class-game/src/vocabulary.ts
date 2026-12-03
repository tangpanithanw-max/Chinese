export type Word = { no:number; hanzi:string; pinyin:string; thai:string; emoji:string };
// ลำดับข้อสอบยึดเลข 1–300 จากไฟล์คำศัพท์ ไม่สุ่มลำดับคำถาม
export const vocabulary: Word[] = [
  {
    "no": 1,
    "hanzi": "八",
    "pinyin": "bā",
    "thai": "แปด",
    "emoji": "8️⃣"
  },
  {
    "no": 2,
    "hanzi": "吧",
    "pinyin": "ba",
    "thai": "เถอะ, สิ (คำลงท้าย)",
    "emoji": "🀄"
  },
  {
    "no": 3,
    "hanzi": "爸爸",
    "pinyin": "bàba",
    "thai": "พ่อ",
    "emoji": "👨"
  },
  {
    "no": 4,
    "hanzi": "白天",
    "pinyin": "báitiān",
    "thai": "เวลากลางวัน",
    "emoji": "☀️"
  },
  {
    "no": 5,
    "hanzi": "百",
    "pinyin": "bǎi",
    "thai": "หนึ่งร้อย",
    "emoji": "💯"
  },
  {
    "no": 6,
    "hanzi": "半",
    "pinyin": "bàn",
    "thai": "ครึ่ง",
    "emoji": "🀄"
  },
  {
    "no": 7,
    "hanzi": "包子",
    "pinyin": "bāozi",
    "thai": "ซาลาเปา",
    "emoji": "🥟"
  },
  {
    "no": 8,
    "hanzi": "杯子",
    "pinyin": "bēizi",
    "thai": "แก้ว",
    "emoji": "🥛"
  },
  {
    "no": 9,
    "hanzi": "本",
    "pinyin": "běn",
    "thai": "ลักษณนามของหนังสือ",
    "emoji": "📚"
  },
  {
    "no": 10,
    "hanzi": "边",
    "pinyin": "biān",
    "thai": "ด้าน, ข้าง",
    "emoji": "🀄"
  },
  {
    "no": 11,
    "hanzi": "病",
    "pinyin": "bìng",
    "thai": "ป่วย, โรค",
    "emoji": "🤒"
  },
  {
    "no": 12,
    "hanzi": "不",
    "pinyin": "bù",
    "thai": "ไม่",
    "emoji": "🚫"
  },
  {
    "no": 13,
    "hanzi": "不客气",
    "pinyin": "bú kèqi",
    "thai": "ไม่เป็นไร, ด้วยความยินดี",
    "emoji": "💬"
  },
  {
    "no": 14,
    "hanzi": "不要",
    "pinyin": "búyào",
    "thai": "อย่า, ไม่ต้องการ",
    "emoji": "🙅"
  },
  {
    "no": 15,
    "hanzi": "朋友",
    "pinyin": "péngyou",
    "thai": "เพื่อน",
    "emoji": "🧑‍🤝‍🧑"
  },
  {
    "no": 16,
    "hanzi": "便宜",
    "pinyin": "piányi",
    "thai": "ราคาถูก",
    "emoji": "💰"
  },
  {
    "no": 17,
    "hanzi": "漂亮",
    "pinyin": "piàoliang",
    "thai": "สวย",
    "emoji": "✨"
  },
  {
    "no": 18,
    "hanzi": "苹果",
    "pinyin": "píngguǒ",
    "thai": "แอปเปิล",
    "emoji": "🍎"
  },
  {
    "no": 19,
    "hanzi": "妈妈",
    "pinyin": "māma",
    "thai": "แม่",
    "emoji": "👩"
  },
  {
    "no": 20,
    "hanzi": "吗",
    "pinyin": "ma",
    "thai": "ไหม (คำถาม)",
    "emoji": "🀄"
  },
  {
    "no": 21,
    "hanzi": "买",
    "pinyin": "mǎi",
    "thai": "ซื้อ",
    "emoji": "🛒"
  },
  {
    "no": 22,
    "hanzi": "卖",
    "pinyin": "mài",
    "thai": "ขาย",
    "emoji": "🏷️"
  },
  {
    "no": 23,
    "hanzi": "忙",
    "pinyin": "máng",
    "thai": "ยุ่ง",
    "emoji": "🏃"
  },
  {
    "no": 24,
    "hanzi": "猫",
    "pinyin": "māo",
    "thai": "แมว",
    "emoji": "🐱"
  },
  {
    "no": 25,
    "hanzi": "没关系",
    "pinyin": "méi guānxi",
    "thai": "ไม่เป็นไร",
    "emoji": "💬"
  },
  {
    "no": 26,
    "hanzi": "没事",
    "pinyin": "méishì",
    "thai": "ไม่มีอะไร, ไม่เป็นไร",
    "emoji": "💬"
  },
  {
    "no": 27,
    "hanzi": "没有",
    "pinyin": "méiyǒu",
    "thai": "ไม่มี",
    "emoji": "❌"
  },
  {
    "no": 28,
    "hanzi": "妹妹",
    "pinyin": "mèimei",
    "thai": "น้องสาว",
    "emoji": "👧"
  },
  {
    "no": 29,
    "hanzi": "们",
    "pinyin": "men",
    "thai": "คำแสดงพหูพจน์",
    "emoji": "🀄"
  },
  {
    "no": 30,
    "hanzi": "米饭",
    "pinyin": "mǐfàn",
    "thai": "ข้าวสวย",
    "emoji": "🍚"
  },
  {
    "no": 31,
    "hanzi": "面包",
    "pinyin": "miànbāo",
    "thai": "ขนมปัง",
    "emoji": "🍞"
  },
  {
    "no": 32,
    "hanzi": "面条儿",
    "pinyin": "miàntiáor",
    "thai": "บะหมี่, เส้นก๋วยเตี๋ยว",
    "emoji": "🍜"
  },
  {
    "no": 33,
    "hanzi": "明年",
    "pinyin": "míngnián",
    "thai": "ปีหน้า",
    "emoji": "🕒"
  },
  {
    "no": 34,
    "hanzi": "明天",
    "pinyin": "míngtiān",
    "thai": "พรุ่งนี้",
    "emoji": "📅"
  },
  {
    "no": 35,
    "hanzi": "名字",
    "pinyin": "míngzi",
    "thai": "ชื่อ",
    "emoji": "📛"
  },
  {
    "no": 36,
    "hanzi": "饭",
    "pinyin": "fàn",
    "thai": "อาหาร, ข้าว",
    "emoji": "🍚"
  },
  {
    "no": 37,
    "hanzi": "饭店",
    "pinyin": "fàndiàn",
    "thai": "ร้านอาหาร, โรงแรม",
    "emoji": "🍽️"
  },
  {
    "no": 38,
    "hanzi": "房间",
    "pinyin": "fángjiān",
    "thai": "ห้อง",
    "emoji": "🛏️"
  },
  {
    "no": 39,
    "hanzi": "非常",
    "pinyin": "fēicháng",
    "thai": "มาก, อย่างยิ่ง",
    "emoji": "🀄"
  },
  {
    "no": 40,
    "hanzi": "飞机",
    "pinyin": "fēijī",
    "thai": "เครื่องบิน",
    "emoji": "✈️"
  },
  {
    "no": 41,
    "hanzi": "分",
    "pinyin": "fēn",
    "thai": "นาที, คะแนน",
    "emoji": "🀄"
  },
  {
    "no": 42,
    "hanzi": "分钟",
    "pinyin": "fēnzhōng",
    "thai": "นาที",
    "emoji": "⏱️"
  },
  {
    "no": 43,
    "hanzi": "打电话",
    "pinyin": "dǎ diànhuà",
    "thai": "โทรศัพท์",
    "emoji": "📱"
  },
  {
    "no": 44,
    "hanzi": "大",
    "pinyin": "dà",
    "thai": "ใหญ่",
    "emoji": "🐘"
  },
  {
    "no": 45,
    "hanzi": "大家",
    "pinyin": "dàjiā",
    "thai": "ทุกคน",
    "emoji": "👥"
  },
  {
    "no": 46,
    "hanzi": "大学",
    "pinyin": "dàxué",
    "thai": "มหาวิทยาลัย",
    "emoji": "🎓"
  },
  {
    "no": 47,
    "hanzi": "大学生",
    "pinyin": "dàxuéshēng",
    "thai": "นักศึกษามหาวิทยาลัย",
    "emoji": "🎓"
  },
  {
    "no": 48,
    "hanzi": "到",
    "pinyin": "dào",
    "thai": "ถึง",
    "emoji": "🀄"
  },
  {
    "no": 49,
    "hanzi": "的",
    "pinyin": "de",
    "thai": "ของ (คำช่วย)",
    "emoji": "🀄"
  },
  {
    "no": 50,
    "hanzi": "第",
    "pinyin": "dì",
    "thai": "ที่",
    "emoji": "🀄"
  },
  {
    "no": 51,
    "hanzi": "弟弟",
    "pinyin": "dìdi",
    "thai": "น้องชาย",
    "emoji": "👦"
  },
  {
    "no": 52,
    "hanzi": "点",
    "pinyin": "diǎn",
    "thai": "โมง, จุด, เล็กน้อย",
    "emoji": "🕒"
  },
  {
    "no": 53,
    "hanzi": "店",
    "pinyin": "diàn",
    "thai": "ร้าน",
    "emoji": "🏪"
  },
  {
    "no": 54,
    "hanzi": "电话",
    "pinyin": "diànhuà",
    "thai": "โทรศัพท์",
    "emoji": "📱"
  },
  {
    "no": 55,
    "hanzi": "电脑",
    "pinyin": "diànnǎo",
    "thai": "คอมพิวเตอร์",
    "emoji": "💻"
  },
  {
    "no": 56,
    "hanzi": "电视",
    "pinyin": "diànshì",
    "thai": "โทรทัศน์",
    "emoji": "📺"
  },
  {
    "no": 57,
    "hanzi": "电影",
    "pinyin": "diànyǐng",
    "thai": "ภาพยนตร์",
    "emoji": "🎬"
  },
  {
    "no": 58,
    "hanzi": "电影院",
    "pinyin": "diànyǐngyuàn",
    "thai": "โรงภาพยนตร์",
    "emoji": "🎦"
  },
  {
    "no": 59,
    "hanzi": "东西",
    "pinyin": "dōngxi",
    "thai": "สิ่งของ",
    "emoji": "📦"
  },
  {
    "no": 60,
    "hanzi": "都",
    "pinyin": "dōu",
    "thai": "ทั้งหมด",
    "emoji": "🀄"
  },
  {
    "no": 61,
    "hanzi": "读",
    "pinyin": "dú",
    "thai": "อ่าน",
    "emoji": "📖"
  },
  {
    "no": 62,
    "hanzi": "读书",
    "pinyin": "dúshū",
    "thai": "อ่านหนังสือ, เรียนหนังสือ",
    "emoji": "📖"
  },
  {
    "no": 63,
    "hanzi": "对",
    "pinyin": "duì",
    "thai": "ถูกต้อง, ต่อ, กับ",
    "emoji": "✅"
  },
  {
    "no": 64,
    "hanzi": "对不起",
    "pinyin": "duìbuqǐ",
    "thai": "ขอโทษ",
    "emoji": "💬"
  },
  {
    "no": 65,
    "hanzi": "多",
    "pinyin": "duō",
    "thai": "มาก",
    "emoji": "➕"
  },
  {
    "no": 66,
    "hanzi": "多少",
    "pinyin": "duōshao",
    "thai": "เท่าไร, จำนวนเท่าไร",
    "emoji": "🀄"
  },
  {
    "no": 67,
    "hanzi": "他",
    "pinyin": "tā",
    "thai": "เขา (ผู้ชาย)",
    "emoji": "👨"
  },
  {
    "no": 68,
    "hanzi": "它",
    "pinyin": "tā",
    "thai": "มัน",
    "emoji": "🀄"
  },
  {
    "no": 69,
    "hanzi": "她",
    "pinyin": "tā",
    "thai": "เธอ (ผู้หญิง)",
    "emoji": "👩"
  },
  {
    "no": 70,
    "hanzi": "他们",
    "pinyin": "tāmen",
    "thai": "พวกเขา (ผู้ชายหรือรวมชายหญิง)",
    "emoji": "👥"
  },
  {
    "no": 71,
    "hanzi": "它们",
    "pinyin": "tāmen",
    "thai": "พวกมัน",
    "emoji": "🀄"
  },
  {
    "no": 72,
    "hanzi": "她们",
    "pinyin": "tāmen",
    "thai": "พวกเธอ",
    "emoji": "👭"
  },
  {
    "no": 73,
    "hanzi": "太",
    "pinyin": "tài",
    "thai": "เกินไป, มาก",
    "emoji": "🀄"
  },
  {
    "no": 74,
    "hanzi": "天",
    "pinyin": "tiān",
    "thai": "วัน, ท้องฟ้า",
    "emoji": "🕒"
  },
  {
    "no": 75,
    "hanzi": "天气",
    "pinyin": "tiānqì",
    "thai": "สภาพอากาศ",
    "emoji": "🌤️"
  },
  {
    "no": 76,
    "hanzi": "听",
    "pinyin": "tīng",
    "thai": "ฟัง",
    "emoji": "👂"
  },
  {
    "no": 77,
    "hanzi": "听见",
    "pinyin": "tīngjiàn",
    "thai": "ได้ยิน",
    "emoji": "👂"
  },
  {
    "no": 78,
    "hanzi": "同学",
    "pinyin": "tóngxué",
    "thai": "เพื่อนร่วมชั้น",
    "emoji": "🧑‍🎓"
  },
  {
    "no": 79,
    "hanzi": "哪",
    "pinyin": "nǎ",
    "thai": "ไหน",
    "emoji": "❓"
  },
  {
    "no": 80,
    "hanzi": "哪个",
    "pinyin": "nǎge",
    "thai": "อันไหน",
    "emoji": "❓"
  },
  {
    "no": 81,
    "hanzi": "哪里",
    "pinyin": "nǎlǐ",
    "thai": "ที่ไหน",
    "emoji": "📍"
  },
  {
    "no": 82,
    "hanzi": "哪儿",
    "pinyin": "nǎr",
    "thai": "ที่ไหน",
    "emoji": "📍"
  },
  {
    "no": 83,
    "hanzi": "哪些",
    "pinyin": "nǎxiē",
    "thai": "อันไหนบ้าง",
    "emoji": "❓"
  },
  {
    "no": 84,
    "hanzi": "那",
    "pinyin": "nà",
    "thai": "นั่น",
    "emoji": "🀄"
  },
  {
    "no": 85,
    "hanzi": "那边",
    "pinyin": "nàbiān",
    "thai": "ทางโน้น",
    "emoji": "🀄"
  },
  {
    "no": 86,
    "hanzi": "那个",
    "pinyin": "nàge",
    "thai": "อันนั้น",
    "emoji": "🀄"
  },
  {
    "no": 87,
    "hanzi": "那里",
    "pinyin": "nàlǐ",
    "thai": "ที่นั่น",
    "emoji": "📍"
  },
  {
    "no": 88,
    "hanzi": "那儿",
    "pinyin": "nàr",
    "thai": "ที่นั่น",
    "emoji": "📍"
  },
  {
    "no": 89,
    "hanzi": "那些",
    "pinyin": "nàxiē",
    "thai": "เหล่านั้น",
    "emoji": "🀄"
  },
  {
    "no": 90,
    "hanzi": "男",
    "pinyin": "nán",
    "thai": "ผู้ชาย, เพศชาย",
    "emoji": "👨"
  },
  {
    "no": 91,
    "hanzi": "男朋友",
    "pinyin": "nánpéngyou",
    "thai": "แฟนผู้ชาย",
    "emoji": "👨"
  },
  {
    "no": 92,
    "hanzi": "呢",
    "pinyin": "ne",
    "thai": "ล่ะ (คำลงท้าย)",
    "emoji": "🀄"
  },
  {
    "no": 93,
    "hanzi": "能",
    "pinyin": "néng",
    "thai": "สามารถ",
    "emoji": "💪"
  },
  {
    "no": 94,
    "hanzi": "你",
    "pinyin": "nǐ",
    "thai": "คุณ, เธอ",
    "emoji": "👉"
  },
  {
    "no": 95,
    "hanzi": "你好",
    "pinyin": "nǐ hǎo",
    "thai": "สวัสดี",
    "emoji": "👋"
  },
  {
    "no": 96,
    "hanzi": "你们",
    "pinyin": "nǐmen",
    "thai": "พวกคุณ",
    "emoji": "👥"
  },
  {
    "no": 97,
    "hanzi": "年",
    "pinyin": "nián",
    "thai": "ปี",
    "emoji": "🕒"
  },
  {
    "no": 98,
    "hanzi": "您",
    "pinyin": "nín",
    "thai": "คุณ (คำสุภาพ)",
    "emoji": "👥"
  },
  {
    "no": 99,
    "hanzi": "牛奶",
    "pinyin": "niúnǎi",
    "thai": "นมวัว",
    "emoji": "🥛"
  },
  {
    "no": 100,
    "hanzi": "女",
    "pinyin": "nǚ",
    "thai": "ผู้หญิง, เพศหญิง",
    "emoji": "👩"
  },
  {
    "no": 101,
    "hanzi": "女儿",
    "pinyin": "nǚ ér",
    "thai": "ลูกสาว",
    "emoji": "👧"
  },
  {
    "no": 102,
    "hanzi": "女朋友",
    "pinyin": "nǚpéngyou",
    "thai": "แฟนผู้หญิง",
    "emoji": "👩"
  },
  {
    "no": 103,
    "hanzi": "女士",
    "pinyin": "nǚshì",
    "thai": "สุภาพสตรี",
    "emoji": "👩"
  },
  {
    "no": 104,
    "hanzi": "来",
    "pinyin": "lái",
    "thai": "มา",
    "emoji": "🀄"
  },
  {
    "no": 105,
    "hanzi": "老师",
    "pinyin": "lǎoshī",
    "thai": "ครู, อาจารย์",
    "emoji": "👩‍🏫"
  },
  {
    "no": 106,
    "hanzi": "了",
    "pinyin": "le",
    "thai": "แล้ว (คำช่วย)",
    "emoji": "🀄"
  },
  {
    "no": 107,
    "hanzi": "冷",
    "pinyin": "lěng",
    "thai": "หนาว, เย็น",
    "emoji": "🥶"
  },
  {
    "no": 108,
    "hanzi": "里",
    "pinyin": "lǐ",
    "thai": "ข้างใน",
    "emoji": "🀄"
  },
  {
    "no": 109,
    "hanzi": "两",
    "pinyin": "liǎng",
    "thai": "สอง",
    "emoji": "2️⃣"
  },
  {
    "no": 110,
    "hanzi": "零",
    "pinyin": "líng",
    "thai": "ศูนย์",
    "emoji": "0️⃣"
  },
  {
    "no": 111,
    "hanzi": "六",
    "pinyin": "liù",
    "thai": "หก",
    "emoji": "6️⃣"
  },
  {
    "no": 112,
    "hanzi": "高兴",
    "pinyin": "gāoxìng",
    "thai": "ดีใจ",
    "emoji": "😊"
  },
  {
    "no": 113,
    "hanzi": "歌",
    "pinyin": "gē",
    "thai": "เพลง",
    "emoji": "🎵"
  },
  {
    "no": 114,
    "hanzi": "哥哥",
    "pinyin": "gēge",
    "thai": "พี่ชาย",
    "emoji": "👦"
  },
  {
    "no": 115,
    "hanzi": "个",
    "pinyin": "gè",
    "thai": "ลักษณนามทั่วไป",
    "emoji": "🀄"
  },
  {
    "no": 116,
    "hanzi": "给",
    "pinyin": "gěi",
    "thai": "ให้",
    "emoji": "🎁"
  },
  {
    "no": 117,
    "hanzi": "公司",
    "pinyin": "gōngsī",
    "thai": "บริษัท",
    "emoji": "🏢"
  },
  {
    "no": 118,
    "hanzi": "工作",
    "pinyin": "gōngzuò",
    "thai": "ทำงาน, งาน",
    "emoji": "💼"
  },
  {
    "no": 119,
    "hanzi": "狗",
    "pinyin": "gǒu",
    "thai": "สุนัข",
    "emoji": "🐶"
  },
  {
    "no": 120,
    "hanzi": "贵",
    "pinyin": "guì",
    "thai": "แพง",
    "emoji": "💰"
  },
  {
    "no": 121,
    "hanzi": "国",
    "pinyin": "guó",
    "thai": "ประเทศ",
    "emoji": "🀄"
  },
  {
    "no": 122,
    "hanzi": "开",
    "pinyin": "kāi",
    "thai": "เปิด",
    "emoji": "🔓"
  },
  {
    "no": 123,
    "hanzi": "开车",
    "pinyin": "kāichē",
    "thai": "ขับรถ",
    "emoji": "🚗"
  },
  {
    "no": 124,
    "hanzi": "看",
    "pinyin": "kàn",
    "thai": "ดู, มอง",
    "emoji": "👀"
  },
  {
    "no": 125,
    "hanzi": "看病",
    "pinyin": "kànbìng",
    "thai": "ไปหาหมอ",
    "emoji": "🩺"
  },
  {
    "no": 126,
    "hanzi": "看见",
    "pinyin": "kànjiàn",
    "thai": "มองเห็น",
    "emoji": "👀"
  },
  {
    "no": 127,
    "hanzi": "可以",
    "pinyin": "kěyǐ",
    "thai": "สามารถ, ได้",
    "emoji": "✅"
  },
  {
    "no": 128,
    "hanzi": "课",
    "pinyin": "kè",
    "thai": "บทเรียน, วิชา",
    "emoji": "🏫"
  },
  {
    "no": 129,
    "hanzi": "口",
    "pinyin": "kǒu",
    "thai": "ปาก, ลักษณนามสมาชิกในครอบครัว",
    "emoji": "🏠"
  },
  {
    "no": 130,
    "hanzi": "块",
    "pinyin": "kuài",
    "thai": "ก้อน, ชิ้น, หยวน (ภาษาพูด)",
    "emoji": "💰"
  },
  {
    "no": 131,
    "hanzi": "还",
    "pinyin": "hái",
    "thai": "ยัง, อีก",
    "emoji": "🀄"
  },
  {
    "no": 132,
    "hanzi": "孩子",
    "pinyin": "háizi",
    "thai": "เด็ก, ลูก",
    "emoji": "🧒"
  },
  {
    "no": 133,
    "hanzi": "汉语",
    "pinyin": "Hànyǔ",
    "thai": "ภาษาจีน",
    "emoji": "🇨🇳"
  },
  {
    "no": 134,
    "hanzi": "汉字",
    "pinyin": "Hànzì",
    "thai": "อักษรจีน",
    "emoji": "🀄"
  },
  {
    "no": 135,
    "hanzi": "好",
    "pinyin": "hǎo",
    "thai": "ดี",
    "emoji": "🀄"
  },
  {
    "no": 136,
    "hanzi": "好吃",
    "pinyin": "hǎochī",
    "thai": "อร่อย",
    "emoji": "😋"
  },
  {
    "no": 137,
    "hanzi": "好看",
    "pinyin": "hǎokàn",
    "thai": "สวย, น่าดู",
    "emoji": "😍"
  },
  {
    "no": 138,
    "hanzi": "好听",
    "pinyin": "hǎotīng",
    "thai": "ไพเราะ",
    "emoji": "🎶"
  },
  {
    "no": 139,
    "hanzi": "好玩儿",
    "pinyin": "hǎowánr",
    "thai": "สนุก",
    "emoji": "🎡"
  },
  {
    "no": 140,
    "hanzi": "号",
    "pinyin": "hào",
    "thai": "หมายเลข, วันที่",
    "emoji": "🕒"
  },
  {
    "no": 141,
    "hanzi": "喝",
    "pinyin": "hē",
    "thai": "ดื่ม",
    "emoji": "🥤"
  },
  {
    "no": 142,
    "hanzi": "和",
    "pinyin": "hé",
    "thai": "และ",
    "emoji": "🀄"
  },
  {
    "no": 143,
    "hanzi": "很",
    "pinyin": "hěn",
    "thai": "มาก",
    "emoji": "🀄"
  },
  {
    "no": 144,
    "hanzi": "后",
    "pinyin": "hòu",
    "thai": "หลัง, ภายหลัง",
    "emoji": "🀄"
  },
  {
    "no": 145,
    "hanzi": "回",
    "pinyin": "huí",
    "thai": "กลับ",
    "emoji": "↩️"
  },
  {
    "no": 146,
    "hanzi": "会",
    "pinyin": "huì",
    "thai": "สามารถ, เป็น",
    "emoji": "🀄"
  },
  {
    "no": 147,
    "hanzi": "火车",
    "pinyin": "huǒchē",
    "thai": "รถไฟ",
    "emoji": "🚆"
  },
  {
    "no": 148,
    "hanzi": "鸡蛋",
    "pinyin": "jīdàn",
    "thai": "ไข่ไก่",
    "emoji": "🥚"
  },
  {
    "no": 149,
    "hanzi": "几",
    "pinyin": "jǐ",
    "thai": "กี่, เท่าไร",
    "emoji": "🔢"
  },
  {
    "no": 150,
    "hanzi": "家",
    "pinyin": "jiā",
    "thai": "บ้าน, ครอบครัว",
    "emoji": "🏠"
  },
  {
    "no": 151,
    "hanzi": "家人",
    "pinyin": "jiārén",
    "thai": "สมาชิกในครอบครัว",
    "emoji": "🏠"
  },
  {
    "no": 152,
    "hanzi": "见",
    "pinyin": "jiàn",
    "thai": "พบ, เห็น",
    "emoji": "🀄"
  },
  {
    "no": 153,
    "hanzi": "件",
    "pinyin": "jiàn",
    "thai": "ลักษณนามของสิ่งของ, เสื้อผ้า",
    "emoji": "🀄"
  },
  {
    "no": 154,
    "hanzi": "饺子",
    "pinyin": "jiǎozi",
    "thai": "เกี๊ยว",
    "emoji": "🥟"
  },
  {
    "no": 155,
    "hanzi": "叫",
    "pinyin": "jiào",
    "thai": "เรียก, ชื่อว่า",
    "emoji": "📣"
  },
  {
    "no": 156,
    "hanzi": "姐姐",
    "pinyin": "jiějie",
    "thai": "พี่สาว",
    "emoji": "👧"
  },
  {
    "no": 157,
    "hanzi": "今年",
    "pinyin": "jīnnián",
    "thai": "ปีนี้",
    "emoji": "🕒"
  },
  {
    "no": 158,
    "hanzi": "今天",
    "pinyin": "jīntiān",
    "thai": "วันนี้",
    "emoji": "🕒"
  },
  {
    "no": 159,
    "hanzi": "九",
    "pinyin": "jiǔ",
    "thai": "เก้า",
    "emoji": "9️⃣"
  },
  {
    "no": 160,
    "hanzi": "觉得",
    "pinyin": "juéde",
    "thai": "รู้สึก, คิดว่า",
    "emoji": "🤔"
  },
  {
    "no": 161,
    "hanzi": "七",
    "pinyin": "qī",
    "thai": "เจ็ด",
    "emoji": "7️⃣"
  },
  {
    "no": 162,
    "hanzi": "起床",
    "pinyin": "qǐchuáng",
    "thai": "ตื่นนอน, ลุกจากเตียง",
    "emoji": "⏰"
  },
  {
    "no": 163,
    "hanzi": "千",
    "pinyin": "qiān",
    "thai": "หนึ่งพัน",
    "emoji": "🀄"
  },
  {
    "no": 164,
    "hanzi": "前",
    "pinyin": "qián",
    "thai": "ข้างหน้า, ก่อน",
    "emoji": "🀄"
  },
  {
    "no": 165,
    "hanzi": "钱",
    "pinyin": "qián",
    "thai": "เงิน",
    "emoji": "💰"
  },
  {
    "no": 166,
    "hanzi": "请",
    "pinyin": "qǐng",
    "thai": "เชิญ, กรุณา",
    "emoji": "🙏"
  },
  {
    "no": 167,
    "hanzi": "请问",
    "pinyin": "qǐngwèn",
    "thai": "ขอถามหน่อย",
    "emoji": "🀄"
  },
  {
    "no": 168,
    "hanzi": "去",
    "pinyin": "qù",
    "thai": "ไป",
    "emoji": "➡️"
  },
  {
    "no": 169,
    "hanzi": "去年",
    "pinyin": "qùnián",
    "thai": "ปีที่แล้ว",
    "emoji": "🕒"
  },
  {
    "no": 170,
    "hanzi": "喜欢",
    "pinyin": "xǐhuan",
    "thai": "ชอบ",
    "emoji": "❤️"
  },
  {
    "no": 171,
    "hanzi": "下",
    "pinyin": "xià",
    "thai": "ลง, ข้างล่าง",
    "emoji": "⬇️"
  },
  {
    "no": 172,
    "hanzi": "下雨",
    "pinyin": "xiàyǔ",
    "thai": "ฝนตก",
    "emoji": "🌧️"
  },
  {
    "no": 173,
    "hanzi": "下班",
    "pinyin": "xiàbān",
    "thai": "เลิกงาน",
    "emoji": "🕔"
  },
  {
    "no": 174,
    "hanzi": "下课",
    "pinyin": "xiàkè",
    "thai": "เลิกเรียน",
    "emoji": "🏫"
  },
  {
    "no": 175,
    "hanzi": "下午",
    "pinyin": "xiàwǔ",
    "thai": "ตอนบ่าย",
    "emoji": "🌇"
  },
  {
    "no": 176,
    "hanzi": "先生",
    "pinyin": "xiānsheng",
    "thai": "คุณผู้ชาย, นาย",
    "emoji": "🤵"
  },
  {
    "no": 177,
    "hanzi": "现在",
    "pinyin": "xiànzài",
    "thai": "ตอนนี้",
    "emoji": "⏰"
  },
  {
    "no": 178,
    "hanzi": "想",
    "pinyin": "xiǎng",
    "thai": "คิด, อยาก",
    "emoji": "💭"
  },
  {
    "no": 179,
    "hanzi": "小",
    "pinyin": "xiǎo",
    "thai": "เล็ก",
    "emoji": "🐜"
  },
  {
    "no": 180,
    "hanzi": "小朋友",
    "pinyin": "xiǎopéngyǒu",
    "thai": "เด็ก ๆ",
    "emoji": "🧒"
  },
  {
    "no": 181,
    "hanzi": "小时",
    "pinyin": "xiǎoshí",
    "thai": "ชั่วโมง",
    "emoji": "🕒"
  },
  {
    "no": 182,
    "hanzi": "小学",
    "pinyin": "xiǎoxué",
    "thai": "โรงเรียนประถม",
    "emoji": "🏫"
  },
  {
    "no": 183,
    "hanzi": "小学生",
    "pinyin": "xiǎoxuéshēng",
    "thai": "นักเรียนประถม",
    "emoji": "🏫"
  },
  {
    "no": 184,
    "hanzi": "些",
    "pinyin": "xiē",
    "thai": "บางส่วน, เล็กน้อย",
    "emoji": "🀄"
  },
  {
    "no": 185,
    "hanzi": "写",
    "pinyin": "xiě",
    "thai": "เขียน",
    "emoji": "✍️"
  },
  {
    "no": 186,
    "hanzi": "谢谢",
    "pinyin": "xièxie",
    "thai": "ขอบคุณ",
    "emoji": "🙏"
  },
  {
    "no": 187,
    "hanzi": "新",
    "pinyin": "xīn",
    "thai": "ใหม่",
    "emoji": "🆕"
  },
  {
    "no": 188,
    "hanzi": "星期",
    "pinyin": "xīngqī",
    "thai": "สัปดาห์",
    "emoji": "🗓️"
  },
  {
    "no": 189,
    "hanzi": "星期日",
    "pinyin": "xīngqīrì",
    "thai": "วันอาทิตย์",
    "emoji": "🕒"
  },
  {
    "no": 190,
    "hanzi": "星期天",
    "pinyin": "xīngqītiān",
    "thai": "วันอาทิตย์",
    "emoji": "🕒"
  },
  {
    "no": 191,
    "hanzi": "休息",
    "pinyin": "xiūxi",
    "thai": "พักผ่อน",
    "emoji": "😴"
  },
  {
    "no": 192,
    "hanzi": "学",
    "pinyin": "xué",
    "thai": "เรียน",
    "emoji": "🏫"
  },
  {
    "no": 193,
    "hanzi": "学生",
    "pinyin": "xuéshēng",
    "thai": "นักเรียน",
    "emoji": "🏫"
  },
  {
    "no": 194,
    "hanzi": "学习",
    "pinyin": "xuéxí",
    "thai": "เรียนรู้, ศึกษา",
    "emoji": "🏫"
  },
  {
    "no": 195,
    "hanzi": "学校",
    "pinyin": "xuéxiào",
    "thai": "โรงเรียน",
    "emoji": "🏫"
  },
  {
    "no": 196,
    "hanzi": "雪",
    "pinyin": "xuě",
    "thai": "หิมะ",
    "emoji": "❄️"
  },
  {
    "no": 197,
    "hanzi": "热",
    "pinyin": "rè",
    "thai": "ร้อน",
    "emoji": "🥵"
  },
  {
    "no": 198,
    "hanzi": "人",
    "pinyin": "rén",
    "thai": "คน",
    "emoji": "👥"
  },
  {
    "no": 199,
    "hanzi": "认识",
    "pinyin": "rènshi",
    "thai": "รู้จัก",
    "emoji": "🤝"
  },
  {
    "no": 200,
    "hanzi": "日",
    "pinyin": "rì",
    "thai": "วัน, วันที่",
    "emoji": "🕒"
  },
  {
    "no": 201,
    "hanzi": "再",
    "pinyin": "zài",
    "thai": "อีกครั้ง",
    "emoji": "🔁"
  },
  {
    "no": 202,
    "hanzi": "在",
    "pinyin": "zài",
    "thai": "อยู่ที่, กำลัง",
    "emoji": "📍"
  },
  {
    "no": 203,
    "hanzi": "再见",
    "pinyin": "zàijiàn",
    "thai": "ลาก่อน",
    "emoji": "👋"
  },
  {
    "no": 204,
    "hanzi": "早",
    "pinyin": "zǎo",
    "thai": "เช้า, เร็ว",
    "emoji": "🕒"
  },
  {
    "no": 205,
    "hanzi": "早饭",
    "pinyin": "zǎofàn",
    "thai": "อาหารเช้า",
    "emoji": "🥣"
  },
  {
    "no": 206,
    "hanzi": "早上",
    "pinyin": "zǎoshang",
    "thai": "ตอนเช้า",
    "emoji": "🕒"
  },
  {
    "no": 207,
    "hanzi": "怎么",
    "pinyin": "zěnme",
    "thai": "อย่างไร",
    "emoji": "❓"
  },
  {
    "no": 208,
    "hanzi": "怎么样",
    "pinyin": "zěnmeyàng",
    "thai": "เป็นอย่างไร",
    "emoji": "❓"
  },
  {
    "no": 209,
    "hanzi": "找",
    "pinyin": "zhǎo",
    "thai": "หา",
    "emoji": "🔍"
  },
  {
    "no": 210,
    "hanzi": "这",
    "pinyin": "zhè",
    "thai": "นี้",
    "emoji": "👉"
  },
  {
    "no": 211,
    "hanzi": "这边",
    "pinyin": "zhèbiān",
    "thai": "ทางนี้",
    "emoji": "🀄"
  },
  {
    "no": 212,
    "hanzi": "这个",
    "pinyin": "zhège",
    "thai": "อันนี้",
    "emoji": "👉"
  },
  {
    "no": 213,
    "hanzi": "这里",
    "pinyin": "zhèlǐ",
    "thai": "ที่นี่",
    "emoji": "📍"
  },
  {
    "no": 214,
    "hanzi": "这儿",
    "pinyin": "zhèr",
    "thai": "ที่นี่",
    "emoji": "📍"
  },
  {
    "no": 215,
    "hanzi": "这些",
    "pinyin": "zhèxiē",
    "thai": "เหล่านี้",
    "emoji": "🀄"
  },
  {
    "no": 216,
    "hanzi": "真",
    "pinyin": "zhēn",
    "thai": "จริง, จริง ๆ",
    "emoji": "🀄"
  },
  {
    "no": 217,
    "hanzi": "正在",
    "pinyin": "zhèngzài",
    "thai": "กำลัง",
    "emoji": "🀄"
  },
  {
    "no": 218,
    "hanzi": "只",
    "pinyin": "zhī",
    "thai": "ตัว, ลักษณนามสัตว์บางชนิด",
    "emoji": "🀄"
  },
  {
    "no": 219,
    "hanzi": "知道",
    "pinyin": "zhīdào",
    "thai": "รู้",
    "emoji": "💡"
  },
  {
    "no": 220,
    "hanzi": "中国",
    "pinyin": "Zhōngguó",
    "thai": "ประเทศจีน",
    "emoji": "🇨🇳"
  },
  {
    "no": 221,
    "hanzi": "中文",
    "pinyin": "Zhōngwén",
    "thai": "ภาษาจีน",
    "emoji": "🇨🇳"
  },
  {
    "no": 222,
    "hanzi": "中午",
    "pinyin": "zhōngwǔ",
    "thai": "ตอนเที่ยง",
    "emoji": "🌞"
  },
  {
    "no": 223,
    "hanzi": "中学",
    "pinyin": "zhōngxué",
    "thai": "โรงเรียนมัธยม",
    "emoji": "🏫"
  },
  {
    "no": 224,
    "hanzi": "中学生",
    "pinyin": "zhōngxuéshēng",
    "thai": "นักเรียนมัธยม",
    "emoji": "🏫"
  },
  {
    "no": 225,
    "hanzi": "住",
    "pinyin": "zhù",
    "thai": "อาศัยอยู่",
    "emoji": "🏠"
  },
  {
    "no": 226,
    "hanzi": "桌子",
    "pinyin": "zhuōzi",
    "thai": "โต๊ะ",
    "emoji": "🀄"
  },
  {
    "no": 227,
    "hanzi": "字",
    "pinyin": "zì",
    "thai": "ตัวอักษร",
    "emoji": "🔤"
  },
  {
    "no": 228,
    "hanzi": "昨天",
    "pinyin": "zuótiān",
    "thai": "เมื่อวาน",
    "emoji": "📆"
  },
  {
    "no": 229,
    "hanzi": "坐",
    "pinyin": "zuò",
    "thai": "นั่ง",
    "emoji": "🪑"
  },
  {
    "no": 230,
    "hanzi": "做",
    "pinyin": "zuò",
    "thai": "ทำ",
    "emoji": "🛠️"
  },
  {
    "no": 231,
    "hanzi": "做饭",
    "pinyin": "zuòfàn",
    "thai": "ทำอาหาร",
    "emoji": "🍜"
  },
  {
    "no": 232,
    "hanzi": "菜",
    "pinyin": "cài",
    "thai": "ผัก, กับข้าว",
    "emoji": "🍜"
  },
  {
    "no": 233,
    "hanzi": "茶",
    "pinyin": "chá",
    "thai": "ชา",
    "emoji": "🍵"
  },
  {
    "no": 234,
    "hanzi": "唱",
    "pinyin": "chàng",
    "thai": "ร้องเพลง",
    "emoji": "🎤"
  },
  {
    "no": 235,
    "hanzi": "超市",
    "pinyin": "chāoshì",
    "thai": "ซูเปอร์มาร์เก็ต",
    "emoji": "🛒"
  },
  {
    "no": 236,
    "hanzi": "车",
    "pinyin": "chē",
    "thai": "รถ",
    "emoji": "🚗"
  },
  {
    "no": 237,
    "hanzi": "吃",
    "pinyin": "chī",
    "thai": "กิน",
    "emoji": "🍽️"
  },
  {
    "no": 238,
    "hanzi": "出租车",
    "pinyin": "chūzūchē",
    "thai": "รถแท็กซี่",
    "emoji": "🚕"
  },
  {
    "no": 239,
    "hanzi": "穿",
    "pinyin": "chuān",
    "thai": "สวมใส่",
    "emoji": "👕"
  },
  {
    "no": 240,
    "hanzi": "三",
    "pinyin": "sān",
    "thai": "สาม",
    "emoji": "3️⃣"
  },
  {
    "no": 241,
    "hanzi": "商店",
    "pinyin": "shāngdiàn",
    "thai": "ร้านค้า",
    "emoji": "🏬"
  },
  {
    "no": 242,
    "hanzi": "上",
    "pinyin": "shàng",
    "thai": "บน, ขึ้น",
    "emoji": "⬆️"
  },
  {
    "no": 243,
    "hanzi": "上班",
    "pinyin": "shàngbān",
    "thai": "ไปทำงาน",
    "emoji": "💼"
  },
  {
    "no": 244,
    "hanzi": "上课",
    "pinyin": "shàngkè",
    "thai": "เข้าเรียน",
    "emoji": "🏫"
  },
  {
    "no": 245,
    "hanzi": "上午",
    "pinyin": "shàngwǔ",
    "thai": "ตอนเช้า",
    "emoji": "🕒"
  },
  {
    "no": 246,
    "hanzi": "上学",
    "pinyin": "shàngxué",
    "thai": "ไปโรงเรียน",
    "emoji": "🏫"
  },
  {
    "no": 247,
    "hanzi": "少",
    "pinyin": "shǎo",
    "thai": "น้อย",
    "emoji": "➖"
  },
  {
    "no": 248,
    "hanzi": "谁",
    "pinyin": "shéi",
    "thai": "ใคร",
    "emoji": "❓"
  },
  {
    "no": 249,
    "hanzi": "什么",
    "pinyin": "shénme",
    "thai": "อะไร",
    "emoji": "❓"
  },
  {
    "no": 250,
    "hanzi": "生病",
    "pinyin": "shēngbìng",
    "thai": "เจ็บป่วย",
    "emoji": "🤒"
  },
  {
    "no": 251,
    "hanzi": "十",
    "pinyin": "shí",
    "thai": "สิบ",
    "emoji": "🔟"
  },
  {
    "no": 252,
    "hanzi": "时候",
    "pinyin": "shíhou",
    "thai": "เวลา, ช่วงเวลา",
    "emoji": "🕒"
  },
  {
    "no": 253,
    "hanzi": "时间",
    "pinyin": "shíjiān",
    "thai": "เวลา",
    "emoji": "🕒"
  },
  {
    "no": 254,
    "hanzi": "事",
    "pinyin": "shì",
    "thai": "เรื่อง, ธุระ",
    "emoji": "🀄"
  },
  {
    "no": 255,
    "hanzi": "是",
    "pinyin": "shì",
    "thai": "เป็น, คือ, ใช่",
    "emoji": "🀄"
  },
  {
    "no": 256,
    "hanzi": "手机",
    "pinyin": "shǒujī",
    "thai": "โทรศัพท์มือถือ",
    "emoji": "📱"
  },
  {
    "no": 257,
    "hanzi": "书",
    "pinyin": "shū",
    "thai": "หนังสือ",
    "emoji": "📚"
  },
  {
    "no": 258,
    "hanzi": "书店",
    "pinyin": "shūdiàn",
    "thai": "ร้านหนังสือ",
    "emoji": "📚"
  },
  {
    "no": 259,
    "hanzi": "水",
    "pinyin": "shuǐ",
    "thai": "น้ำ",
    "emoji": "💧"
  },
  {
    "no": 260,
    "hanzi": "水果",
    "pinyin": "shuǐguǒ",
    "thai": "ผลไม้",
    "emoji": "🍎"
  },
  {
    "no": 261,
    "hanzi": "睡",
    "pinyin": "shuì",
    "thai": "นอน",
    "emoji": "😴"
  },
  {
    "no": 262,
    "hanzi": "睡觉",
    "pinyin": "shuìjiào",
    "thai": "นอนหลับ",
    "emoji": "🛌"
  },
  {
    "no": 263,
    "hanzi": "说",
    "pinyin": "shuō",
    "thai": "พูด",
    "emoji": "🗣️"
  },
  {
    "no": 264,
    "hanzi": "说话",
    "pinyin": "shuōhuà",
    "thai": "พูดคุย",
    "emoji": "💬"
  },
  {
    "no": 265,
    "hanzi": "四",
    "pinyin": "sì",
    "thai": "สี่",
    "emoji": "4️⃣"
  },
  {
    "no": 266,
    "hanzi": "岁",
    "pinyin": "suì",
    "thai": "อายุ (ปี)",
    "emoji": "🕒"
  },
  {
    "no": 267,
    "hanzi": "外",
    "pinyin": "wài",
    "thai": "ข้างนอก, ต่างประเทศ",
    "emoji": "🀄"
  },
  {
    "no": 268,
    "hanzi": "外边",
    "pinyin": "wàibian",
    "thai": "ด้านนอก",
    "emoji": "🀄"
  },
  {
    "no": 269,
    "hanzi": "玩",
    "pinyin": "wán",
    "thai": "เล่น",
    "emoji": "🎮"
  },
  {
    "no": 270,
    "hanzi": "晚",
    "pinyin": "wǎn",
    "thai": "สาย, ช้า",
    "emoji": "🀄"
  },
  {
    "no": 271,
    "hanzi": "晚饭",
    "pinyin": "wǎnfàn",
    "thai": "อาหารเย็น",
    "emoji": "🍜"
  },
  {
    "no": 272,
    "hanzi": "晚上",
    "pinyin": "wǎnshang",
    "thai": "ตอนกลางคืน",
    "emoji": "🕒"
  },
  {
    "no": 273,
    "hanzi": "喂",
    "pinyin": "wèi",
    "thai": "ฮัลโหล (ใช้รับโทรศัพท์)",
    "emoji": "📱"
  },
  {
    "no": 274,
    "hanzi": "问",
    "pinyin": "wèn",
    "thai": "ถาม",
    "emoji": "🙋"
  },
  {
    "no": 275,
    "hanzi": "问题",
    "pinyin": "wèntí",
    "thai": "คำถาม, ปัญหา",
    "emoji": "❓"
  },
  {
    "no": 276,
    "hanzi": "我",
    "pinyin": "wǒ",
    "thai": "ฉัน",
    "emoji": "🙋"
  },
  {
    "no": 277,
    "hanzi": "我们",
    "pinyin": "wǒmen",
    "thai": "พวกเรา",
    "emoji": "👨‍👩‍👧"
  },
  {
    "no": 278,
    "hanzi": "五",
    "pinyin": "wǔ",
    "thai": "ห้า",
    "emoji": "5️⃣"
  },
  {
    "no": 279,
    "hanzi": "午饭",
    "pinyin": "wǔfàn",
    "thai": "อาหารกลางวัน",
    "emoji": "🍜"
  },
  {
    "no": 280,
    "hanzi": "要",
    "pinyin": "yào",
    "thai": "ต้องการ, จะ",
    "emoji": "🀄"
  },
  {
    "no": 281,
    "hanzi": "也",
    "pinyin": "yě",
    "thai": "ก็, ด้วย",
    "emoji": "🀄"
  },
  {
    "no": 282,
    "hanzi": "一",
    "pinyin": "yī",
    "thai": "หนึ่ง",
    "emoji": "1️⃣"
  },
  {
    "no": 283,
    "hanzi": "衣服",
    "pinyin": "yīfu",
    "thai": "เสื้อผ้า",
    "emoji": "👚"
  },
  {
    "no": 284,
    "hanzi": "医生",
    "pinyin": "yīshēng",
    "thai": "แพทย์",
    "emoji": "👨‍⚕️"
  },
  {
    "no": 285,
    "hanzi": "医院",
    "pinyin": "yīyuàn",
    "thai": "โรงพยาบาล",
    "emoji": "🏥"
  },
  {
    "no": 286,
    "hanzi": "一半",
    "pinyin": "yíbàn",
    "thai": "ครึ่งหนึ่ง",
    "emoji": "🀄"
  },
  {
    "no": 287,
    "hanzi": "一下",
    "pinyin": "yíxià",
    "thai": "สักหน่อย, แป๊บหนึ่ง",
    "emoji": "🀄"
  },
  {
    "no": 288,
    "hanzi": "椅子",
    "pinyin": "yǐzi",
    "thai": "เก้าอี้",
    "emoji": "🪑"
  },
  {
    "no": 289,
    "hanzi": "一点儿",
    "pinyin": "yìdiǎnr",
    "thai": "เล็กน้อย",
    "emoji": "🀄"
  },
  {
    "no": 290,
    "hanzi": "一些",
    "pinyin": "yìxiē",
    "thai": "บางส่วน, จำนวนหนึ่ง",
    "emoji": "🀄"
  },
  {
    "no": 291,
    "hanzi": "有",
    "pinyin": "yǒu",
    "thai": "มี",
    "emoji": "🀄"
  },
  {
    "no": 292,
    "hanzi": "有的",
    "pinyin": "yǒude",
    "thai": "บางคน, บางสิ่ง",
    "emoji": "👥"
  },
  {
    "no": 293,
    "hanzi": "有点儿",
    "pinyin": "yǒudiǎnr",
    "thai": "ค่อนข้าง, เล็กน้อย",
    "emoji": "🀄"
  },
  {
    "no": 294,
    "hanzi": "有些",
    "pinyin": "yǒuxiē",
    "thai": "บางส่วน",
    "emoji": "🀄"
  },
  {
    "no": 295,
    "hanzi": "雨",
    "pinyin": "yǔ",
    "thai": "ฝน",
    "emoji": "🌧️"
  },
  {
    "no": 296,
    "hanzi": "元",
    "pinyin": "yuán",
    "thai": "หยวน",
    "emoji": "💰"
  },
  {
    "no": 297,
    "hanzi": "月",
    "pinyin": "yuè",
    "thai": "เดือน, พระจันทร์",
    "emoji": "🕒"
  },
  {
    "no": 298,
    "hanzi": "爱",
    "pinyin": "ài",
    "thai": "รัก, ชอบ",
    "emoji": "❤️"
  },
  {
    "no": 299,
    "hanzi": "儿子",
    "pinyin": "érzi",
    "thai": "ลูกชาย",
    "emoji": "👦"
  },
  {
    "no": 300,
    "hanzi": "二",
    "pinyin": "èr",
    "thai": "สอง",
    "emoji": "2️⃣"
  }
];
export const sets = Array.from({length:6},(_,i)=>({id:i+1,title:`ชุดที่ ${i+1}`,from:i*50+1,to:(i+1)*50}));
