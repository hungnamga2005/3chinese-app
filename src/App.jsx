import React, { useState, useEffect, useRef } from 'react';

// ==========================================
// MOCK DATA & KNOWLEDGE BASE FOR 3CHINESE
// ==========================================

const HSK_LESSONS = [
  {
    id: 'hsk1-l1',
    title: 'Bài 1: Chào hỏi căn bản (问候)',
    level: 'HSK 1',
    description: 'Học cách chào hỏi, hỏi tên và tự giới thiệu bản thân cơ bản.',
    dialogue: [
      { speaker: 'A', cn: '你好！你叫什么名字？', py: 'Nǐ hǎo! Nǐ jiào shénme míngzi?', vi: 'Chào bạn! Bạn tên là gì?' },
      { speaker: 'B', cn: '你好！我叫大卫。你呢？', py: 'Nǐ hǎo! Wǒ jiào Dàwèi. Nǐ ne?', vi: 'Chào bạn! Tôi tên là David. Còn bạn?' },
      { speaker: 'A', cn: '我叫小明。很高兴认识你！', py: 'Wǒ jiào Xiǎomíng. Hěn gāoxìng rènshi nǐ!', vi: 'Tôi tên là Tiểu Minh. Rất vui được quen biết bạn!' },
      { speaker: 'B', cn: '我也很高兴认识你！', py: 'Wǒ yě hěn gāoxìng rènshi nǐ!', vi: 'Tôi cũng rất vui được quen biết bạn!' }
    ],
    vocab: [
      { word: '你', pinyin: 'nǐ', meaning: 'Bạn, anh, chị (Ngôi thứ 2 số ít)', radical: '亻 (Nhân đứng)', strokeCount: 7, examples: '你好 (Nǐ hǎo - Chào bạn)' },
      { word: '好', pinyin: 'hǎo', meaning: 'Tốt, đẹp, khoẻ, ngon', radical: '女 (Nữ)', strokeCount: 6, examples: '很好 (Hěn hǎo - Rất tốt)' },
      { word: '叫', pinyin: 'jiào', meaning: 'Gọi, tên là, kêu', radical: '口 (Khẩu)', strokeCount: 5, examples: '我叫大卫 (Wǒ jiào Dàwèi - Tôi tên là David)' },
      { word: '什么', pinyin: 'shénme', meaning: 'Cái gì (Đại từ nghi vấn)', radical: '亻 / 么 (Nhân/Ma)', strokeCount: 4, examples: '这是什么？ (Zhè shì shénme? - Đây là cái gì?)' },
      { word: '名字', pinyin: 'míngzi', meaning: 'Tên, danh tính', radical: '夕 / 宀 (Tịch/Miên)', strokeCount: 6, examples: '起名字 (Qǐ míngzi - Đặt tên)' },
      { word: '高兴', pinyin: 'gāoxìng', meaning: 'Vui vẻ, hân hoan', radical: '高 (Cao)', strokeCount: 10, examples: '很高兴 (Hěn gāoxìng - Rất vui)' },
      { word: '认识', pinyin: 'rènshi', meaning: 'Quen biết, nhận biết', radical: '讠 (Ngôn)', strokeCount: 4, examples: '认识字 (Rènshi zì - Nhận diện chữ)' }
    ],
    grammar: [
      {
        title: '1. Đại từ nghi vấn "什么" (Cái gì)',
        explanation: 'Được dùng để hỏi trong câu. "什么" đứng trước danh từ để làm định ngữ hỏi về tính chất hoặc loại của danh từ đó.',
        structure: 'Chủ ngữ + Động từ + 什么 + (Danh từ)?',
        example: '你叫什么名字？ (Nǐ jiào shénme míngzi?) - Bạn tên là gì?'
      },
      {
        title: '2. Cấu trúc phó từ "也" (Cũng)',
        explanation: '"也" là phó từ chỉ sự đồng điệu hoặc tương tự, luôn đứng trước động từ hoặc tính từ.',
        structure: 'Chủ ngữ + 也 + Động từ/Tính từ',
        example: '我也很高兴。 (Wǒ yě hěn gāoxìng.) - Tôi cũng rất vui.'
      }
    ],
    quiz: [
      {
        type: 'translate',
        question: 'Dịch nghĩa của từ "名字" là gì?',
        options: ['Bạn', 'Tên', 'Vui vẻ', 'Quen biết'],
        correct: 1
      },
      {
        type: 'match',
        question: 'Sắp xếp các từ để tạo thành câu hoàn chỉnh: "叫 / 我 / 小明 / 。"',
        options: ['叫我小明。', '我小明叫。', '我叫小明。', '小明叫我。'],
        correct: 2
      },
      {
        type: 'pinyin',
        question: 'Phiên âm chính xác của chữ "认识" là gì?',
        options: ['rènshí', 'rènshi', 'rēnshī', 'rénshi'],
        correct: 1
      }
    ],
    shadowingSentence: '很高兴认识 nǐ'
  },
  {
    id: 'hsk2-l1',
    title: 'Bài 2: Ăn uống tại nhà hàng (餐馆就餐)',
    level: 'HSK 2',
    locked: true, // For Free levels
    description: 'Học cách gọi món, hỏi giá tiền và các món ăn thông dụng.',
    dialogue: [
      { speaker: 'Bồi bàn', cn: '服务员，我想点菜。', py: 'Fúwùyuán, wǒ xiǎng diǎncài.', vi: 'Phục vụ ơi, tôi muốn gọi món.' },
      { speaker: 'Nhân viên', cn: '好的，您要吃什么？', py: 'Hǎo de, nín yào chī shénme?', vi: 'Dạ vâng, quý khách muốn dùng gì?' },
      { speaker: 'Bồi bàn', cn: '我要一个宫保鸡丁和一碗米饭。', py: 'Wǒ yào yīgè gōngbǎo jīdīng hé yī wǎn mǐfàn.', vi: 'Tôi muốn một phần Gà Cung Bảo và một bát cơm.' },
      { speaker: 'Nhân viên', cn: '还要别的吗？我们这里的茶很好喝。', py: 'Hái yào bié de ma? Wǒmen zhèlǐ de chá hěn hǎohē.', vi: 'Còn cần gì nữa không ạ? Trà ở chỗ chúng em rất ngon.' }
    ],
    vocab: [
      { word: '服务员', pinyin: 'fúwùyuán', meaning: 'Phục vụ, nhân viên', radical: '人', strokeCount: 9, examples: '叫服务员 (gọi phục vụ)' },
      { word: '点菜', pinyin: 'diǎncài', meaning: 'Gọi món ăn', radical: '灬', strokeCount: 9, examples: '点好菜了 (đã gọi xong món)' }
    ],
    grammar: [],
    quiz: [],
    shadowingSentence: '服务员，我想点菜。'
  }
];

const HSKK_PROMPTS = [
  {
    id: 'hskk-1',
    level: 'Sơ cấp',
    topic: 'Giới thiệu bản thân & Gia đình',
    prompt: '请介绍一下你自己和你家（名字、年龄、工作、家里有几口人等）。\nHãy giới thiệu về bản thân và gia đình bạn (Tên, tuổi, công việc, nhà có mấy người, v.v.)',
    suggestedOutline: [
      'Chào hỏi ban giám khảo (各位老师好...)',
      'Giới thiệu tên, tuổi, quốc tịch (我叫... @...岁...)',
      'Giới thiệu gia đình (我家有...口人...)',
      'Sở thích cá nhân (我的爱好是...)'
    ],
    sampleAudioText: '大家好，我叫王小明。我今年二十五岁，我是越南人。我现在在河内工作，是一名软件工程师。我家有四口人：爸爸、妈妈、姐姐和我。我的爱好是听中国音乐和旅行。很高兴能参加今天的考试。',
    sampleTranslation: 'Chào mọi người, tôi tên là Vương Tiểu Minh. Năm nay tôi 25 tuổi, là người Việt Nam. Hiện tôi đang làm việc tại Hà Nội, là một kỹ sư phần mềm. Nhà tôi có 4 người: Bố, mẹ, chị gái và tôi. Sở thích của tôi là nghe nhạc Trung Quốc và đi du lịch. Rất vui được tham gia kỳ thi ngày hôm nay.'
  },
  {
    id: 'hskk-2',
    level: 'Trung cấp',
    topic: 'Mô tả một trải nghiệm du lịch ý nghĩa',
    prompt: '描述一次你最难忘的旅行经历，并说说为什么难忘。\nHãy miêu tả một chuyến du lịch đáng nhớ nhất của bạn và giải thích lý do tại sao.',
    suggestedOutline: [
      'Thời gian và địa điểm chuyến đi (去年夏天，我和朋友一起去...)',
      'Những hoạt động đã trải nghiệm (在那里，เรา chơi... ăn...)',
      'Cảm xúc và lý do không thể quên (这次旅行让我学到了...)'
    ],
    sampleAudioText: '去年夏天，我和我的好朋友们一起去了北京旅行。我们参观了故宫、爬了长城，还品尝了正宗的北京烤鸭。长城非常壮观，让我深切感受到了中国历史的博大精深。虽然每天走很多路很累，但是和朋友们在一起的时光非常快乐，所以这次旅行至今让我难以忘怀。',
    sampleTranslation: 'Mùa hè năm ngoái, tôi cùng những người bạn thân đi du lịch Bắc Kinh. Chúng tôi đã tham quan Cố Cung, leo Vạn Lý Trường Thành, và thưởng thức vịt quay Bắc Kinh chính gốc. Trường Thành rất hùng vĩ, khiến tôi cảm nhận sâu sắc sự rộng lớn và lâu đời của lịch sử Trung Hoa. Mặc dù đi bộ nhiều rất mệt, nhưng thời gian ở bên bạn bè vô cùng hạnh phúc, vì vậy chuyến đi này đến nay vẫn làm tôi không thể quên.'
  },
  {
    id: 'hskk-3',
    level: 'Cao cấp',
    topic: 'Quan điểm về Trí tuệ Nhân tạo đối với Giáo dục',
    prompt: '谈谈你对人工智能（AI）在教育领域应用的看法。它会完全取代老师吗？\nHãy bàn luận về việc ứng dụng Trí tuệ Nhân tạo (AI) trong lĩnh vực giáo dục. Liệu nó có thay thế hoàn toàn giáo viên không?',
    suggestedOutline: [
      'Đặt vấn đề: Sự phát triển bùng nổ của AI (如今AI技术飞速发展...)',
      'Lợi ích của AI trong học tập (个性化学习、海量资源...)',
      'Vai trò không thể thay thế của con người/giáo viên (情感交流、道德引导...)',
      'Kết luận: Sự cộng tác giữa AI và giáo viên (人机协同才是未来趋势...)'
    ],
    sampleAudioText: '我认为人工智能在教育领域的应用是一个不可逆转 der 趋势。一方面，AI能够 provide 更加个性化学习方案，24小时解答疑问，极大提高了学习效率。例如3Chinese平台的AI伴侣。但另一方面，我认为AI无法完全取代人类教师。因为教育不仅是传授知识，更是灵魂的沟通 và hình thành nhân cách. 老师给予学生的鼓励、关怀和道德引导，是冰冷的算法无法模拟的。未来的教育应该是AI作为辅助工具，教师专注于人文关怀的人机协同模式。',
    sampleTranslation: 'Tôi cho rằng ứng dụng AI trong giáo dục là một xu thế tất yếu. Một mặt, AI mang lại lộ trình cá nhân hóa cao, giải đáp thắc mắc 24/7, nâng cao hiệu suất học tập. Nhưng mặt khác, tôi tin AI không thể thay thế hoàn toàn người thầy. Giáo dục không chỉ là truyền thụ tri thức mà còn là thấu hiểu tâm hồn và rèn luyện nhân cách. Sự động viên, chăm sóc và định hướng đạo đức của người thầy là thứ thuật toán lạnh lẽo không thể mô phỏng. Giáo dục tương lai sẽ là mô hình cộng tác, nơi AI là công cụ hỗ trợ và giáo viên tập trung vào yếu tố con người.'
  }
];

const FLASHCARD_DECKS = [
  {
    id: 'deck-1',
    title: 'Giao tiếp Công sở (💼)',
    cards: [
      { id: 'c1-1', cn: '开会', py: 'kāihuì', vi: 'Họp, tổ chức cuộc họp', exCn: '我们下午两点开会。', exVi: 'Chúng ta họp vào lúc 2 giờ chiều.' },
      { id: 'c1-2', cn: '加班', py: 'jiā bān', vi: 'Làm thêm giờ, tăng ca', exCn: '最近项目很忙，经常需要加班。', exVi: 'Gần đây dự án bận rộn, thường xuyên cần tăng ca.' },
      { id: 'c1-3', cn: '发票', py: 'fāpiào', vi: 'Hóa đơn tài chính', exCn: '请帮我开一张发票。', exVi: 'Xin vui lòng xuất giúp tôi một tờ hóa đơn.' },
      { id: 'c1-4', cn: '出差', py: 'chū chāi', vi: 'Đi công tác', exCn: '他下个星期去上海出差。', exVi: 'Tuần sau anh ấy đi công tác Thượng Hải.' },
    ]
  },
  {
    id: 'deck-2',
    title: 'Ẩm thực & Món ăn (🍲)',
    cards: [
      { id: 'c2-1', cn: '菜单', py: 'càidān', vi: 'Thực đơn', exCn: '服务员，请给我看一下菜单。', exVi: 'Phục vụ ơi, vui lòng cho tôi xem thực đơn.' },
      { id: 'c2-2', cn: '买单', py: 'mǎidān', vi: 'Thanh toán tiền, tính tiền', exCn: '老板，买单！', exVi: 'Ông chủ ơi, tính tiền!' },
      { id: 'c2-3', cn: '招牌菜', py: 'zhāopáicài', vi: 'Món tủ, món đặc sản của quán', exCn: '烤鸭是这里的招牌菜。', exVi: 'Vịt quay là món tủ của quán này.' }
    ]
  }
];

const DEFAULT_LEADERBOARD = [
  { rank: 1, name: 'Nguyễn Minh Anh', xp: 5820, streak: 45, level: 'HSK 4', avatar: '🦁' },
  { rank: 2, name: 'Trần Thanh Sơn', xp: 4950, streak: 31, level: 'HSK 3', avatar: '🦊' },
  { rank: 3, name: 'You (Bạn)', xp: 2450, streak: 12, level: 'HSK 2', avatar: '🐼', isUser: true },
  { rank: 4, name: 'Phạm Thu Thảo', xp: 2100, streak: 8, level: 'HSK 1', avatar: '🐱' },
  { rank: 5, name: 'Hoàng Quốc Bảo', xp: 1850, streak: 15, level: 'HSK 3', avatar: '🐨' }
];

export default function App() {
  // Navigation & Core States
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isPro, setIsPro] = useState(false);
  const [onboardingDone, setOnboardingDone] = useState(false);
  const [streak, setStreak] = useState(12);
  const [xp, setXp] = useState(2450);
  const [showPaywallModal, setShowPaywallModal] = useState(false);
  const [paywallReason, setPaywallReason] = useState('');

  // Global Popup Lookup State
  const [lookupWord, setLookupWord] = useState(null);
  const [showLookup, setShowLookup] = useState(false);

  // Feature 1: HSK Learning Path States
  const [currentHskLesson, setCurrentHskLesson] = useState(HSK_LESSONS[0]);
  const [lessonStep, setLessonStep] = useState(0); // 0: Dialogue, 1: Vocab, 2: Shadowing, 3: Grammar, 4: Quiz
  const [quizScore, setQuizScore] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [shadowingScore, setShadowingScore] = useState(null);
  const [shadowingAudioRecorded, setShadowingAudioRecorded] = useState(false);
  const [isRecordingShadowing, setIsRecordingShadowing] = useState(false);

  // Feature 2: HSKK States
  const [selectedHskk, setSelectedHskk] = useState(HSKK_PROMPTS[0]);
  const [isHskkRecording, setIsHskkRecording] = useState(false);
  const [hskkResult, setHskkResult] = useState(null);

  // Feature 4: Smart Flashcards SRS States
  const [flashcardDecks, setFlashcardDecks] = useState(FLASHCARD_DECKS);
  const [activeDeckId, setActiveDeckId] = useState('deck-1');
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  // AI Flashcard Generator
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGeneratingDeck, setIsGeneratingDeck] = useState(false);
  // Custom Flashcard SRS Manual input
  const [customVn, setCustomVn] = useState('');
  const [isGeneratingCustomCard, setIsGeneratingCustomCard] = useState(false);

  // Feature 5: AI Language Partner Chat States
  const [chatMode, setChatMode] = useState('free'); // 'free' or 'roleplay'
  const [selectedRoleplay, setSelectedRoleplay] = useState(null);
  const [chatMessages, setChatMessages] = useState([
    {
      id: 'm1',
      sender: 'ai',
      text: '你好！我是你的3Chinese AI助手。今天想聊点什么呢？我们可以用中文自由聊天，我会帮你纠正语法错误哦！',
      pinyin: 'Nǐ hǎo! Wǒ shì nǐ de Sān Chinese AI zhùshǒu. Jīntiān xiǎng liáo diǎn shénme ne? Wǒmen kěyǐ yòng Zhōngwén zìyóu liáotiān, wǒ huì bāng nǐ jiūzhèng yǔfǎ cuòwù o!',
      translation: 'Xin chào! Tôi là trợ lý AI 3Chinese của bạn. Hôm nay bạn muốn trò chuyện về chủ đề gì nào? Chúng ta có thể chat tự do bằng tiếng Trung, tôi sẽ giúp bạn sửa lỗi ngữ pháp nhé!',
      corrections: null
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [showPinyinInChat, setShowPinyinInChat] = useState(true);
  const [chatCount, setChatCount] = useState(4); // Simulated Free Talk message count (limit 10)

  // Dictionary Lookup Page State
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(null);

  // Leaderboard state
  const [leaderboard, setLeaderboard] = useState(DEFAULT_LEADERBOARD);

  // Notification / Toast
  const [toast, setToast] = useState(null);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  // Triggering the Pro upgrade Paywall
  const triggerPaywall = (reason) => {
    setPaywallReason(reason);
    setShowPaywallModal(true);
  };

  // Dictionary Lookup triggering on click
  const handleCharClick = (char) => {
    // Basic mapping for interactive click lookup anywhere on Chinese text
    const dictionary = {
      '你': { word: '你', pinyin: 'nǐ', meaning: 'Bạn, anh, chị (Ngôi thứ hai)', radical: '亻 (Nhân đứng)', strokeCount: 7, examples: '你好 (chào bạn), 你们 (các bạn)' },
      '好': { word: '好', pinyin: 'hǎo', meaning: 'Tốt, khoẻ, đẹp, xong', radical: '女 (Nữ)', strokeCount: 6, examples: '很好 (rất tốt), 好吃 (ngon miệng)' },
      '叫': { word: '叫', pinyin: 'jiào', meaning: 'Gọi, tên là, ra lệnh', radical: '口 (Khẩu)', strokeCount: 5, examples: '你叫什么 (Bạn tên gì)' },
      '什么': { word: '什么', pinyin: 'shénme', meaning: 'Cái gì (đại từ hỏi)', radical: '亻', strokeCount: 4, examples: '收什么 (gì)' },
      '名字': { word: '名字', pinyin: 'míngzi', meaning: 'Tên, danh tính', radical: '宀', strokeCount: 6, examples: '写名字 (viết tên)' },
      '很高兴': { word: '很高兴', pinyin: 'hěn gāoxìng', meaning: 'Rất vui mừng, hạnh phúc', radical: '高', strokeCount: 10, examples: '很高兴认识你' },
      '认识': { word: '认识', pinyin: 'rènshi', meaning: 'Nhận biết, quen biết', radical: '讠', strokeCount: 4, examples: '不认识 (không quen)' },
      '大卫': { word: '大卫', pinyin: 'Dàwèi', meaning: 'David (Tên riêng)', radical: '大', strokeCount: 3, examples: '大卫先生 (Ngài David)' },
      '小明': { word: '小明', pinyin: 'Xiǎomíng', meaning: 'Tiểu Minh (Tên riêng)', radical: '小', strokeCount: 3, examples: '李小明 (Lý Tiểu Minh)' },
      '服务员': { word: '服务员', pinyin: 'fúwùyuán', meaning: 'Phục vụ viên, bồi bàn', radical: '人', strokeCount: 9, examples: '叫服务员 (gọi phục vụ)' },
      '点菜': { word: '点菜', pinyin: 'diǎncài', meaning: 'Gọi món, chọn món ăn', radical: '灬', strokeCount: 9, examples: '开始点菜 (bắt đầu gọi món)' },
      '开会': { word: '开会', pinyin: 'kāihuì', meaning: 'Họp hành', radical: '廾', strokeCount: 6, examples: '开会中 (đang họp)' },
      '加班': { word: '加班', pinyin: 'jiā bān', meaning: 'Tăng ca, làm thêm giờ', radical: '力', strokeCount: 5, examples: '加班费 (lương tăng ca)' },
      '发票': { word: '发票', pinyin: 'fāpiào', meaning: 'Hóa đơn đỏ, hóa đơn VAT', radical: '癶', strokeCount: 5, examples: '开发票 (xuất hoá đơn)' }
    };

    // Find if the exact character or a substring match exists in the dictionary
    let found = null;
    const cleanChar = char.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()？。！，]/g, "").trim();
    
    if (dictionary[cleanChar]) {
      found = dictionary[cleanChar];
    } else {
      // Fallback search
      for (const key of Object.keys(dictionary)) {
        if (cleanChar.includes(key) || key.includes(cleanChar)) {
          found = dictionary[key];
          break;
        }
      }
    }

    if (found) {
      setLookupWord(found);
      setShowLookup(true);
    } else {
      // Default placeholder if clicked word not mapped
      setLookupWord({
        word: cleanChar || char,
        pinyin: 'Học ngay cùng 3Chinese',
        meaning: 'Bấm cứu từ hoặc lưu vào Flashcard để hỏi AI phân tích chi tiết.',
        radical: 'Hệ thống tự động',
        strokeCount: 5,
        examples: 'Nhấp từ nổi bật trong bài khóa để xem phân tích đầy đủ'
      });
      setShowLookup(true);
    }
  };

  // Add word to Flashcard Collection
  const saveToFlashcard = (wordObj) => {
    const updatedDecks = [...flashcardDecks];
    // Add to first deck or create custom
    const cardExists = updatedDecks[0].cards.some(c => c.cn === wordObj.word);
    if (cardExists) {
      showToast(`Từ "${wordObj.word}" đã có trong Flashcard của bạn rồi!`);
      return;
    }

    updatedDecks[0].cards.push({
      id: `saved-${Date.now()}`,
      cn: wordObj.word,
      py: wordObj.pinyin,
      vi: wordObj.meaning,
      exCn: wordObj.examples || `${wordObj.word} 学习中。`,
      exVi: 'Ví dụ tự động tạo từ bài học.'
    });
    setFlashcardDecks(updatedDecks);
    showToast(`Đã lưu "${wordObj.word}" vào Flashcard cá nhân! 🗂️`);
  };

  // Onboarding Screen component
  const OnboardingScreen = () => {
    const [goal, setGoal] = useState('hsk3');
    const [level, setLevel] = useState('hsk1');
    const [dailyTime, setDailyTime] = useState('15');

    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between p-6">
        <div className="max-w-md mx-auto w-full pt-12 flex-1 flex flex-col justify-center">
          {/* Logo & Intro */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-red-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-red-900/30 mb-4">
              <span className="text-4xl font-bold font-serif">彐</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight">3Chinese</h1>
            <p className="text-red-400 text-sm mt-1 uppercase font-semibold tracking-widest">Học tiếng Trung Chủ Động bằng AI</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
            <h2 className="text-xl font-bold text-center border-b border-slate-800 pb-3">🎯 Thiết lập lộ trình cá nhân hóa</h2>

            {/* Trình độ hiện tại */}
            <div>
              <label className="block text-sm text-slate-400 mb-2 font-medium">Trình độ hiện tại của bạn?</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'hsk1', label: 'Vỡ lòng / HSK 1' },
                  { id: 'hsk2', label: 'Căn bản / HSK 2' },
                  { id: 'hsk3', label: 'Trung cấp / HSK 3' }
                ].map((l) => (
                  <button
                    key={l.id}
                    onClick={() => setLevel(l.id)}
                    className={`p-3 rounded-xl border text-xs font-semibold transition-all duration-200 ${
                      level === l.id 
                        ? 'bg-red-600 border-red-500 text-white shadow-md' 
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Mục tiêu hướng tới */}
            <div>
              <label className="block text-sm text-slate-400 mb-2 font-medium">Mục tiêu HSK mong muốn đạt được?</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'hsk3', label: 'HSK 3.0' },
                  { id: 'hsk4', label: 'HSK 4.0' },
                  { id: 'hsk5', label: 'HSK 5.0' }
                ].map((g) => (
                  <button
                    key={g.id}
                    onClick={() => setGoal(g.id)}
                    className={`p-3 rounded-xl border text-xs font-semibold transition-all duration-200 ${
                      goal === g.id 
                        ? 'bg-red-600 border-red-500 text-white shadow-md' 
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Thời lượng học */}
            <div>
              <label className="block text-sm text-slate-400 mb-2 font-medium">Thời gian cam kết luyện tập mỗi ngày?</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: '10', label: '10 Phút (Nhẹ nhàng)' },
                  { id: '15', label: '15 Phút (Khuyên dùng)' },
                  { id: '30', label: '30 Phút (Bứt phá)' }
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setDailyTime(t.id)}
                    className={`p-3 rounded-xl border text-xs font-semibold transition-all duration-200 ${
                      dailyTime === t.id 
                        ? 'bg-red-600 border-red-500 text-white shadow-md' 
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-md mx-auto w-full pb-8">
          <button
            onClick={() => {
              setOnboardingDone(true);
              setActiveTab('dashboard');
              showToast("Chào mừng đến với 3Chinese! Lộ trình của bạn đã sẵn sàng.");
            }}
            className="w-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold py-4 rounded-2xl shadow-lg shadow-red-900/40 transition-all duration-200 flex items-center justify-center space-x-2"
          >
            <span>Bắt đầu Lộ Trình Học AI</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    );
  };

  // Simulated AI Call: Shadowing Evaluation
  const runShadowingEvaluation = () => {
    setIsRecordingShadowing(true);
    setShadowingAudioRecorded(false);
    
    // Simulate recording for 2.5 seconds
    setTimeout(() => {
      setIsRecordingShadowing(false);
      setShadowingAudioRecorded(true);
      
      // If user is Free, trigger the Paywall. If they close it or stay, they get a basic score.
      // Paywall trigger #1: Pronunciation Shadowing detail
      if (!isPro) {
        triggerPaywall('shadowing');
      }
      
      // Randomly score shadowing between 82 and 97
      const randomScore = Math.floor(Math.random() * 16) + 82;
      setShadowingScore(randomScore);
      setXp(prev => prev + 25);
    }, 2500);
  };

  // Simulated AI Call: HSKK Speaking Evaluation
  const runHskkEvaluation = () => {
    setIsHskkRecording(true);
    setHskkResult(null);

    // Simulate analysis delay
    setTimeout(() => {
      setIsHskkRecording(false);
      setHskkResult({
        pronunciation: Math.floor(Math.random() * 15) + 80,
        grammar: Math.floor(Math.random() * 20) + 75,
        fluency: Math.floor(Math.random() * 15) + 82,
        feedback: 'Giọng điệu tương đối chuẩn xác, các thanh điệu (thanh 1 và thanh 4) rõ ràng. Tuy nhiên, khẩu hình lưỡi của âm đầu "sh" và "r" cần uốn cong hơn nữa. Cấu trúc ngữ pháp sử dụng khá đa dạng.',
        overallScore: Math.floor(Math.random() * 15) + 81
      });
      setXp(prev => prev + 50);
      showToast("Chấm điểm HSKK hoàn tất! 🎉");
    }, 3500);
  };

  // Simulated AI Call: Flashcard Deck Generator
  const generateAIDeck = () => {
    if (!aiPrompt.trim()) return;
    setIsGeneratingDeck(true);

    setTimeout(() => {
      const newDeckId = `ai-deck-${Date.now()}`;
      const simulatedCards = [
        {
          id: `ai-c1-${Date.now()}`,
          cn: '护照',
          py: 'hùzhào',
          vi: 'Hộ chiếu',
          exCn: '请出示您的护照。',
          exVi: 'Vui lòng xuất trình hộ chiếu của bạn.'
        },
        {
          id: `ai-c2-${Date.now()}`,
          cn: '签证',
          py: 'qiānzhèng',
          vi: 'Thị thực, Visa',
          exCn: '我需要办理中国签证。',
          exVi: 'Tôi cần làm visa đi Trung Quốc.'
        },
        {
          id: `ai-c3-${Date.now()}`,
          cn: '酒店预订',
          py: 'jiǔdiàn yùdìng',
          vi: 'Đặt phòng khách sạn',
          exCn: '这是我的酒店预订确认单。',
          exVi: 'Đây là giấy xác nhận đặt phòng khách sạn của tôi.'
        },
        {
          id: `ai-c4-${Date.now()}`,
          cn: '导游',
          py: 'dǎoyóu',
          vi: 'Hướng dẫn viên du lịch',
          exCn: '我们的导游会说越南语。',
          exVi: 'Hướng dẫn viên du lịch của chúng tôi biết nói tiếng Việt.'
        }
      ];

      const newDeck = {
        id: newDeckId,
        title: `🪄 ${aiPrompt.substring(0, 15)}...`,
        cards: simulatedCards
      };

      setFlashcardDecks([newDeck, ...flashcardDecks]);
      setActiveDeckId(newDeckId);
      setActiveCardIndex(0);
      setIsCardFlipped(false);
      setIsGeneratingDeck(false);
      setAiPrompt('');
      showToast(`Đã dùng AI tạo thành công bộ thẻ "${aiPrompt}"!`);
    }, 2500);
  };

  // Simulated AI Flashcard generator from Vietnamese word (SRS manual input)
  const generateCustomFlashcard = () => {
    if (!customVn.trim()) return;
    setIsGeneratingCustomCard(true);

    setTimeout(() => {
      const generatedCards = [
        {
          id: `custom-c1-${Date.now()}`,
          cn: '软件开发',
          py: 'ruǎnjiàn kāifā',
          vi: customVn,
          exCn: '他是做软件开发的。',
          exVi: 'Anh ấy làm về phát triển phần mềm.'
        }
      ];

      // Add to current active deck
      const updatedDecks = flashcardDecks.map(deck => {
        if (deck.id === activeDeckId) {
          return {
            ...deck,
            cards: [...deck.cards, ...generatedCards]
          };
        }
        return deck;
      });

      setFlashcardDecks(updatedDecks);
      setIsGeneratingCustomCard(false);
      setCustomVn('');
      showToast(`AI đã phân tích ngữ cảnh và lưu từ "${customVn}" vào bộ thẻ!`);
    }, 1800);
  };

  // Simulated AI Chatbot Response with Grammar correction
  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    // Check message limit for free tier
    if (!isPro && chatCount >= 10) {
      triggerPaywall('chat-limit');
      return;
    }

    const userMsg = {
      id: `m-user-${Date.now()}`,
      sender: 'user',
      text: inputText,
      pinyin: '',
      translation: ''
    };

    setChatMessages(prev => [...prev, userMsg]);
    setInputText('');
    setChatCount(prev => prev + 1);

    // AI thinking state
    setTimeout(() => {
      // Logic for simulated correction based on common user mistakes
      let correction = null;
      let replyText = '我很赞同你的看法。学习汉语确实很有意思，我们应该每天多说话！';
      let replyPy = 'Wǒ hěn zàntóng nǐ de kànfǎ. Xuéxí hànyǔ quèshí hěn yǒuyìsi, wǒmen yīnggāi měitiān duō shuōhuà!';
      let replyVi = 'Tôi rất đồng ý với quan điểm của bạn. Học tiếng Trung quả thực rất thú vị, chúng ta nên nói chuyện nhiều hơn mỗi ngày!';

      // Analyze user text mock-up
      if (userMsg.text.includes('我想学习') || userMsg.text.toLowerCase().includes('hello') || userMsg.text.toLowerCase().includes('ni hao')) {
        replyText = '你好！听说你想努力学好汉语对吗？你想先从HSK哪个级别开始备考呢？';
        replyPy = 'Nǐ hǎo! Tīng shuō nǐ xiǎng nǔlì xué hǎo hànyǔ duì ma? Nǐ xiǎng xiān cóng HSK nǎge jíbié kāishǐ bèikǎo ne?';
        replyVi = 'Chào bạn! Nghe nói bạn muốn nỗ lực học tốt tiếng Trung đúng không? Bạn muốn chuẩn bị thi từ cấp độ HSK nào trước tiên?';
      } else if (userMsg.text.includes('我有') && userMsg.text.includes('人')) {
        // Grammar error check simulation
        correction = {
          original: userMsg.text,
          corrected: userMsg.text.replace('人', '口人'),
          explanation: 'Trong tiếng Trung, khi nói về số thành viên trong gia đình, lượng từ bắt buộc phải dùng là "口" (kǒu) chứ không dùng "个" hay không có lượng từ.'
        };
        replyText = '你家里真热闹。我希望也能有机会拜访你温馨的家！';
        replyPy = 'Nǐ jiālǐ zhēn rènào. Wǒ xīwàng yě néng yǒu jīhuì bàifǎng nǐ wēnxīn de jiā!';
        replyVi = 'Nhà bạn thật là náo nhiệt. Tôi hy vọng cũng có cơ hội được ghé thăm gia đình ấm cúng của bạn!';
      }

      setChatMessages(prev => [...prev, {
        id: `m-ai-${Date.now()}`,
        sender: 'ai',
        text: replyText,
        pinyin: replyPy,
        translation: replyVi,
        corrections: correction
      }]);

      setXp(prev => prev + 15);
    }, 1500);
  };

  // Interactive dictionary lookup
  const handleDictSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    // Simulate dict search with some sample results
    const results = [
      { word: '学习', pinyin: 'xuéxí', meaning: 'Học tập, nghiên cứu', radical: '子 (Tử) / 羽 (Vũ)', strokeCount: 8, examples: '每天学习中文 (Mỗi ngày học tiếng Trung)' },
      { word: '学校', pinyin: 'xuéxiào', meaning: 'Trường học', radical: '木 (Mộc)', strokeCount: 10, examples: '去学校读书 (Đến trường đi học)' },
      { word: '学生', pinyin: 'xuésheng', meaning: 'Học sinh, sinh viên', radical: '生 (Sinh)', strokeCount: 5, examples: '大学生 (Sinh viên đại học)' }
    ];

    setSearchResults(results.filter(item => 
      item.word.includes(searchQuery) || 
      item.pinyin.toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.meaning.toLowerCase().includes(searchQuery.toLowerCase())
    ));
  };

  if (!onboardingDone) {
    return <OnboardingScreen />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row font-sans">
      
      {/* ==========================================
          SIDEBAR NAVIGATION
          ========================================== */}
      <aside className="w-full md:w-64 bg-slate-900 border-r border-slate-800 p-4 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          {/* Logo Brand Header */}
          <div className="flex items-center space-x-3 px-2 py-3 border-b border-slate-800/60">
            <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center font-bold font-serif text-white shadow-lg shadow-red-900/30">
              <span className="text-xl">彐</span>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-red-500 to-rose-400 bg-clip-text text-transparent">3Chinese</span>
                {isPro && <span className="bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 text-[10px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider">Pro</span>}
              </div>
              <p className="text-[10px] text-slate-400 font-medium tracking-wide">Học tiếng Trung AI Chủ Động</p>
            </div>
          </div>

          {/* Quick User Stats Overview */}
          <div className="bg-slate-950/40 rounded-2xl p-3 border border-slate-800/40 grid grid-cols-2 gap-2 text-center text-xs">
            <div className="bg-slate-900/80 p-2 rounded-xl border border-slate-800">
              <div className="text-amber-500 font-bold flex items-center justify-center space-x-1">
                <span>🔥</span>
                <span>{streak} Ngày</span>
              </div>
              <p className="text-[10px] text-slate-500 mt-0.5">Liên tục</p>
            </div>
            <div className="bg-slate-900/80 p-2 rounded-xl border border-slate-800">
              <div className="text-rose-500 font-bold flex items-center justify-center space-x-1">
                <span>⚡</span>
                <span>{xp} XP</span>
              </div>
              <p className="text-[10px] text-slate-500 mt-0.5">Tích lũy</p>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-1">
            {[
              { id: 'dashboard', label: 'Bảng Điều Khiển', icon: '📊' },
              { id: 'hsk-path', label: 'Lộ Trình HSK Smart', icon: '🎯' },
              { id: 'hskk', label: 'Luyện Nói HSKK (AI)', icon: '🗣️' },
              { id: 'ai-chat', label: 'Trợ Lý Ảo Chatbot', icon: '🤖' },
              { id: 'flashcards', label: 'Thẻ Flashcard SRS', icon: '🗂️' },
              { id: 'dictionary', label: 'Bộ Thủ & Tra Cứu', icon: '🔍' },
              { id: 'premium', label: 'Tài Khoản Premium', icon: '💎' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  // Hide general lookups on tab change
                  setShowLookup(false);
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-150 ${
                  activeTab === item.id 
                    ? 'bg-red-950/40 border-l-4 border-red-600 text-red-100 font-bold shadow-inner' 
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-100'
                }`}
              >
                <span className="text-base">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Upgrade Call-to-Action inside sidebar */}
        {!isPro && (
          <div className="mt-8 bg-gradient-to-b from-slate-900 to-red-950/30 p-4 rounded-2xl border border-red-900/20 text-center">
            <span className="text-xs bg-red-950 border border-red-800/40 text-red-400 px-2.5 py-1 rounded-full font-bold">💎 LÊN ĐỜI PRO</span>
            <p className="text-xs text-slate-400 mt-2">Mở khóa AI Shadowing khẩu hình & Luyện nói HSKK không giới hạn.</p>
            <button
              onClick={() => triggerPaywall('general')}
              className="mt-3 w-full bg-red-600 hover:bg-red-500 text-white font-bold py-2 rounded-xl text-xs shadow-md shadow-red-950/50 transition-all duration-150"
            >
              Nâng Cấp Ngay - $8
            </button>
          </div>
        )}
      </aside>

      {/* ==========================================
          MAIN WORKSPACE
          ========================================== */}
      <main className="flex-1 flex flex-col min-w-0">
        
        {/* Workspace Topbar */}
        <header className="bg-slate-900 border-b border-slate-800/60 py-4 px-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h2 className="text-xl font-bold tracking-tight">
              {activeTab === 'dashboard' && '🔥 Hành Trình Ngày Hôm Nay'}
              {activeTab === 'hsk-path' && '🎯 Lộ Trình HSK Smart Learning'}
              {activeTab === 'hskk' && '🗣️ Chuyên Trang Luyện Nói HSKK'}
              {activeTab === 'ai-chat' && '🤖 Trò Chuyện Tương Tác Với AI'}
              {activeTab === 'flashcards' && '🗂️ Thuật Toán Flashcard Lặp Lại SRS'}
              {activeTab === 'dictionary' && '🔍 Trung Tâm Tra Cứu & Bộ Thủ Chữ Hán'}
              {activeTab === 'premium' && '💎 Đăng Ký Hội Viên Premium'}
            </h2>
          </div>
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => {
                setIsPro(!isPro);
                showToast(`Đã ${!isPro ? "Mở khóa Premium" : "Chuyển về Tài khoản Thường"} để trải nghiệm thử nghiệm!`);
              }}
              className={`text-xs px-3 py-1.5 rounded-full font-bold transition-all duration-150 border ${
                isPro 
                  ? 'bg-amber-500/20 border-amber-500 text-amber-400 hover:bg-amber-500/30' 
                  : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {isPro ? '✨ Đang bật Pro (Hủy/Mở)' : '🎁 Dùng Thử Premium'}
            </button>
            <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold">
              👤
            </div>
          </div>
        </header>

        {/* Content Wrapper */}
        <div className="flex-1 p-6 overflow-y-auto max-w-7xl mx-auto w-full">
          
          {/* ==========================================
              TAB 1: DASHBOARD
              ========================================== */}
          {activeTab === 'dashboard' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Daily Goals Checklists */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Promo Card banner */}
                <div className="bg-gradient-to-r from-red-950/40 via-slate-900 to-slate-900 rounded-3xl p-6 border border-red-900/20 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 rounded-full blur-2xl pointer-events-none"></div>
                  <div className="max-w-md">
                    <span className="text-xs font-bold text-red-500 bg-red-950/60 border border-red-800/30 px-3 py-1 rounded-full uppercase tracking-wider">Học Tiếng Trung Tự Chủ</span>
                    <h3 className="text-2xl font-bold mt-3">Lộ trình bứt phá khẩu ngữ cùng Trợ lý AI</h3>
                    <p className="text-sm text-slate-400 mt-2 leading-relaxed">3Chinese kết hợp thuật toán ngắt quãng SRS và AI Shadowing chấm điểm từng âm tiết để bạn tự tin giao tiếp chỉ sau 3 tháng.</p>
                    <button
                      onClick={() => setActiveTab('hsk-path')}
                      className="mt-4 bg-red-600 hover:bg-red-500 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition-all duration-150 inline-flex items-center space-x-2 shadow-lg shadow-red-900/40"
                    >
                      <span>Vào Bài Học Hôm Nay</span>
                      <span>➔</span>
                    </button>
                  </div>
                </div>

                {/* Daily Tasks List */}
                <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
                    <h4 className="font-bold text-lg flex items-center space-x-2">
                      <span>📋</span>
                      <span>Mục tiêu ngày học hôm nay</span>
                    </h4>
                    <span className="text-xs text-slate-400">Ngày 12 / 60 trong hành trình</span>
                  </div>

                  <div className="space-y-3">
                    {[
                      { title: 'Xem hội thoại & Từ vựng HSK 1 - Bài 1', xp: '30 XP', desc: 'Luyện làm quen mặt chữ và pinyin.', status: 'done', action: 'Học lại' },
                      { title: 'Tập nói phát âm Shadowing AI', xp: '50 XP', desc: 'AI chấm phát âm khẩu hình đạt >80 điểm.', status: 'todo', action: 'Tập phát âm', targetTab: 'hsk-path' },
                      { title: 'Luyện kỹ năng Nghe hiểu (Mini-Quiz)', xp: '40 XP', desc: 'Hoàn thành 3 câu hỏi trắc nghiệm.', status: 'todo', action: 'Làm Quiz', targetTab: 'hsk-path' },
                      { title: 'Luyện nói thực chiến cùng AI Partner', xp: '60 XP', desc: 'Chat ít nhất 5 tin nhắn ngữ cảnh với AI.', status: 'todo', action: 'Chat ngay', targetTab: 'ai-chat' }
                    ].map((task, idx) => (
                      <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-950/50 rounded-2xl border border-slate-800/80 hover:border-slate-800 transition-all duration-150 gap-4">
                        <div className="flex items-start space-x-3">
                          <span className={`text-xl mt-0.5 ${task.status === 'done' ? 'text-green-500' : 'text-slate-600'}`}>
                            {task.status === 'done' ? '✅' : '⭕'}
                          </span>
                          <div>
                            <p className={`font-semibold text-sm ${task.status === 'done' ? 'line-through text-slate-500' : 'text-slate-200'}`}>{task.title}</p>
                            <p className="text-xs text-slate-400 mt-0.5">{task.desc}</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between sm:justify-end space-x-3">
                          <span className="text-xs bg-red-950/30 text-red-400 px-2 py-1 rounded-md font-bold">{task.xp}</span>
                          <button
                            onClick={() => {
                              if (task.targetTab) setActiveTab(task.targetTab);
                            }}
                            className={`text-xs px-3 py-1.5 rounded-lg font-bold transition-all duration-150 ${
                              task.status === 'done'
                                ? 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                                : 'bg-red-600 hover:bg-red-500 text-white shadow-sm'
                            }`}
                          >
                            {task.action}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Leaderboard and Gamification Side column */}
              <div className="space-y-6">
                
                {/* Gamification Streak & Levels */}
                <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 text-center">
                  <h4 className="font-bold text-slate-200">Xếp hạng Liên tục (Streak)</h4>
                  <div className="text-5xl my-4">🔥</div>
                  <div className="text-3xl font-extrabold text-amber-500">{streak} Ngày</div>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">Bạn đã vượt qua 84% người học khác! Đừng để đứt chuỗi học tập hôm nay nhé.</p>
                  
                  {/* Mock Add Friend & Poke section as requested in pedagogy */}
                  <div className="mt-5 border-t border-slate-800/80 pt-4 text-left">
                    <p className="text-xs font-semibold text-slate-400 mb-2">👫 Nhắc nhở bạn cùng tiến (Poke):</p>
                    <div className="flex items-center justify-between p-2 bg-slate-950/40 rounded-xl border border-slate-800">
                      <div className="flex items-center space-x-2">
                        <span className="text-lg">🦊</span>
                        <div>
                          <p className="text-xs font-bold">Thanh Sơn (Offline 2 ngày)</p>
                          <p className="text-[10px] text-slate-500">Đang học HSK 3</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => showToast("Đã chọc nhắc nhở Thanh Sơn vào học! 🤫")}
                        className="text-[10px] bg-red-950 border border-red-800/40 hover:bg-red-900/50 text-red-400 font-bold px-2 py-1 rounded"
                      >
                        Chọc 👈
                      </button>
                    </div>
                  </div>
                </div>

                {/* Global Leaderboard widget */}
                <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800">
                  <h4 className="font-bold text-slate-200 flex items-center space-x-2 mb-4">
                    <span>🏆</span>
                    <span>Bảng Xếp Hạng Tuần</span>
                  </h4>

                  <div className="space-y-3">
                    {leaderboard.map((user, i) => (
                      <div 
                        key={i} 
                        className={`flex items-center justify-between p-3 rounded-xl border ${
                          user.isUser 
                            ? 'bg-red-950/30 border-red-800/50' 
                            : 'bg-slate-950/40 border-slate-800/50'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <span className="text-xs font-bold text-slate-400 w-4">{user.rank}</span>
                          <span className="text-lg">{user.avatar}</span>
                          <div>
                            <p className="text-xs font-bold text-slate-200">{user.name}</p>
                            <p className="text-[10px] text-slate-500">{user.level} • 🔥 {user.streak} ngày</p>
                          </div>
                        </div>
                        <span className="text-xs font-extrabold text-red-400">{user.xp} XP</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* ==========================================
              TAB 2: HSK LEARNING PATH (CORE FLOW)
              ========================================== */}
          {activeTab === 'hsk-path' && (
            <div className="space-y-6">
              
              {/* Level select & Course flow banner */}
              <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-red-600/10 text-red-500 font-extrabold px-3 py-2 rounded-xl text-sm border border-red-500/20">
                    {currentHskLesson.level}
                  </div>
                  <div>
                    <h3 className="font-bold">{currentHskLesson.title}</h3>
                    <p className="text-xs text-slate-400">{currentHskLesson.description}</p>
                  </div>
                </div>

                {/* Mini flow stepper tabs */}
                <div className="flex flex-wrap bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs">
                  {['1. Hội thoại', '2. Từ vựng', '3. Shadowing AI', '4. Ngữ pháp', '5. Trắc nghiệm'].map((stepName, stepIndex) => (
                    <button
                      key={stepIndex}
                      onClick={() => setLessonStep(stepIndex)}
                      className={`px-3 py-2 rounded-lg font-bold transition-all duration-150 ${
                        lessonStep === stepIndex 
                          ? 'bg-red-600 text-white shadow' 
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {stepName}
                    </button>
                  ))}
                </div>
              </div>

              {/* STEP 1: DIALOGUE */}
              {lessonStep === 0 && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* Dialogue Main box */}
                  <div className="lg:col-span-2 bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-6">
                    <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                      <h4 className="font-bold text-lg">Hội thoại thực hành</h4>
                      <span className="text-xs text-red-400 italic">Mẹo: Nhấn vào bất kỳ từ tiếng Trung nào để tra nghĩa nhanh!</span>
                    </div>

                    <div className="space-y-6">
                      {currentHskLesson.dialogue.map((sentence, idx) => (
                        <div key={idx} className={`flex ${sentence.speaker === 'A' ? 'justify-start' : 'justify-end'}`}>
                          <div className={`max-w-xl rounded-2xl p-4 border ${
                            sentence.speaker === 'A' 
                              ? 'bg-slate-950/80 border-slate-800' 
                              : 'bg-red-950/20 border-red-900/30'
                          }`}>
                            <div className="flex items-center space-x-2 text-[10px] text-slate-500 mb-1.5">
                              <span className="font-bold uppercase tracking-wider">Người nói {sentence.speaker}</span>
                              <span>•</span>
                              <button 
                                onClick={() => showToast(`🗣️ Phát âm mẫu câu: ${sentence.cn}`)}
                                className="text-red-400 hover:underline"
                              >
                                Nghe phát âm
                              </button>
                            </div>

                            {/* Clickable characters sentence */}
                            <div className="text-xl md:text-2xl font-semibold tracking-wide text-slate-100 flex flex-wrap gap-x-1.5 gap-y-2">
                              {sentence.cn.split('').map((char, charIdx) => (
                                <span 
                                  key={charIdx} 
                                  onClick={() => handleCharClick(char)}
                                  className="cursor-pointer hover:bg-red-600/20 hover:text-red-400 rounded px-0.5 transition-all duration-100"
                                >
                                  {char}
                                </span>
                              ))}
                            </div>

                            <p className="text-xs text-amber-500 font-bold mt-2 font-mono">{sentence.py}</p>
                            <p className="text-sm text-slate-400 mt-1">{sentence.vi}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Vocabulary Summary sidebar for convenient quick learning */}
                  <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800">
                    <h4 className="font-bold text-slate-200 border-b border-slate-800 pb-3 mb-4">🔑 Từ vựng chính trong bài</h4>
                    <div className="space-y-3">
                      {currentHskLesson.vocab.map((v, idx) => (
                        <div 
                          key={idx}
                          onClick={() => handleCharClick(v.word)} 
                          className="flex items-center justify-between p-3 bg-slate-950/40 rounded-xl border border-slate-800/80 hover:border-slate-700 cursor-pointer transition-all duration-150"
                        >
                          <div>
                            <span className="text-lg font-bold text-slate-200">{v.word}</span>
                            <span className="text-[10px] text-amber-500 ml-2 font-mono">{v.pinyin}</span>
                            <p className="text-xs text-slate-400 mt-0.5">{v.meaning}</p>
                          </div>
                          <span className="text-xs text-slate-500">👉 Tra cứu</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}

              {/* STEP 2: VOCABULARY DETAIL & STROKE ORDER SIMULATION */}
              {lessonStep === 1 && (
                <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800">
                  <h4 className="font-bold text-lg border-b border-slate-800 pb-4 mb-6">Phân tích từ vựng chuyên sâu</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {currentHskLesson.vocab.map((v, idx) => (
                      <div key={idx} className="bg-slate-950 rounded-2xl p-5 border border-slate-800 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-3xl font-extrabold text-slate-200">{v.word}</span>
                            <span className="text-xs font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded font-mono border border-amber-500/20">{v.pinyin}</span>
                          </div>

                          <div className="mt-4 space-y-2 text-xs">
                            <p><strong className="text-slate-400 font-medium">Ý nghĩa:</strong> <span className="text-slate-200">{v.meaning}</span></p>
                            <p><strong className="text-slate-400 font-medium">Bộ thủ:</strong> <span className="text-slate-300 italic">{v.radical}</span></p>
                            <p><strong className="text-slate-400 font-medium">Số nét viết:</strong> <span className="text-slate-300">{v.strokeCount} nét</span></p>
                            <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800 mt-3">
                              <p className="text-[10px] text-slate-400 uppercase font-bold">Mẫu câu ví dụ:</p>
                              <p className="text-slate-200 font-medium mt-1">{v.examples}</p>
                            </div>
                          </div>
                        </div>

                        {/* Interactive Stroke Animation & Save to card */}
                        <div className="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                          <button 
                            onClick={() => {
                              // Trigger Paywall #3 if trying advanced features like stroke order animation on Free account
                              if (!isPro) {
                                triggerPaywall('stroke-order');
                              } else {
                                showToast(`Đang vẽ diễn họa các nét viết cho chữ "${v.word}"... ✍️`);
                              }
                            }}
                            className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold px-3 py-1.5 rounded-lg transition-all duration-150 inline-flex items-center space-x-1"
                          >
                            <span>✍️ Nét viết (Pro)</span>
                          </button>
                          <button 
                            onClick={() => saveToFlashcard(v)}
                            className="text-xs bg-red-600 hover:bg-red-500 text-white font-bold px-3 py-1.5 rounded-lg transition-all duration-150"
                          >
                            + Lưu Flashcard
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 3: SHADOWING AI ASSESSMENT (COMPETITIVE USP) */}
              {lessonStep === 2 && (
                <div className="max-w-3xl mx-auto bg-slate-900 rounded-3xl p-6 border border-slate-800">
                  <div className="text-center space-y-4">
                    <span className="text-xs font-bold text-red-500 bg-red-950/60 border border-red-800/30 px-3 py-1 rounded-full uppercase tracking-wider">Shadowing: Phản xạ nói đuổi AI</span>
                    <h3 className="text-2xl font-bold">Luyện phát âm & Chấm điểm tức thì</h3>
                    <p className="text-xs text-slate-400 max-w-lg mx-auto">
                      Hệ thống AI sẽ nhận diện giọng nói của bạn thông qua Whisper API, chấm điểm chuẩn âm tiết và bôi màu trực quan lỗi phát âm.
                    </p>

                    <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4 max-w-xl mx-auto my-6">
                      <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Mẫu câu luyện nói:</p>
                      <h4 className="text-3xl font-extrabold text-slate-100 tracking-wide">{currentHskLesson.shadowingSentence}</h4>
                      <p className="text-sm text-amber-500 font-bold font-mono">hěn gāoxìng rènshi nǐ</p>
                      <p className="text-xs text-slate-400">Nghĩa: Rất vui được quen biết bạn.</p>

                      {/* Microphone simulation action */}
                      <div className="pt-6">
                        <button
                          onMouseDown={runShadowingEvaluation}
                          className={`w-20 h-20 rounded-full flex items-center justify-center text-2xl transition-all duration-200 shadow-lg ${
                            isRecordingShadowing 
                              ? 'bg-red-600 text-white animate-ping scale-110 shadow-red-500/40' 
                              : 'bg-red-700 hover:bg-red-600 text-white shadow-red-900/40'
                          }`}
                        >
                          🎤
                        </button>
                        <p className="text-xs text-slate-400 mt-4">
                          {isRecordingShadowing 
                            ? '🔴 Đang nghe bạn nói... Hãy thả chuột để chấm điểm' 
                            : 'Nhấn và giữ nút Micro để bắt đầu thu âm phát âm của bạn'}
                        </p>
                      </div>
                    </div>

                    {/* AI Scoring Output Representation */}
                    {shadowingAudioRecorded && shadowingScore && (
                      <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 max-w-xl mx-auto space-y-4 animate-fadeIn">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                          <span className="font-bold text-sm">Điểm phát âm AI:</span>
                          <span className={`text-2xl font-extrabold ${
                            shadowingScore >= 90 ? 'text-green-500' : shadowingScore >= 80 ? 'text-amber-500' : 'text-red-500'
                          }`}>
                            {shadowingScore} / 100
                          </span>
                        </div>

                        {/* Tone Analysis breakdown visualization */}
                        <div className="space-y-3 text-left">
                          <p className="text-xs font-semibold text-slate-400">🎯 Báo cáo phân tích âm tiết & thanh điệu:</p>
                          <div className="flex justify-start space-x-2 text-lg font-bold">
                            <span className="text-green-500">很 (hěn) <span className="text-[10px] block text-slate-500">95% (Chuẩn)</span></span>
                            <span className="text-green-500">高 (gāo) <span className="text-[10px] block text-slate-500">92% (Chuẩn)</span></span>
                            <span className="text-amber-500">兴 (xìng) <span className="text-[10px] block text-slate-500">74% (Sát thanh điệu)</span></span>
                            <span className="text-red-500">认 (rèn) <span className="text-[10px] block text-slate-500">54% (Sai khẩu hình)</span></span>
                            <span className="text-green-500">识 (shi) <span className="text-[10px] block text-slate-500">88% (Tốt)</span></span>
                            <span className="text-green-500">你 (nǐ) <span className="text-[10px] block text-slate-500">90% (Tốt)</span></span>
                          </div>

                          <div className="p-3 bg-red-950/20 rounded-xl border border-red-900/30 text-xs text-slate-300 space-y-1 mt-3">
                            <p className="font-bold text-red-400">💡 Gợi ý sửa lỗi khẩu hình (AI Feedback):</p>
                            <p>Âm đầu lưỡi quặt <strong>"r"</strong> trong chữ <strong>"认 (rèn)"</strong> của bạn hơi dẹt. Cần uốn lưỡi lên cao chạm hàm ếch cứng, đẩy hơi nhẹ khi phát âm.</p>
                          </div>
                        </div>
                      </div>
                    )}

                  </div>
                </div>
              )}

              {/* STEP 4: GRAMMAR EXPLANATIONS */}
              {lessonStep === 3 && (
                <div className="max-w-3xl mx-auto space-y-6">
                  {currentHskLesson.grammar.map((g, idx) => (
                    <div key={idx} className="bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-4">
                      <div className="flex items-center space-x-2">
                        <span className="text-lg">📖</span>
                        <h4 className="font-bold text-lg text-red-400">{g.title}</h4>
                      </div>
                      
                      <p className="text-sm text-slate-300 leading-relaxed">{g.explanation}</p>
                      
                      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                        <p className="text-xs text-slate-400 uppercase font-bold mb-1">Cấu trúc công thức:</p>
                        <p className="font-mono text-amber-500 font-semibold">{g.structure}</p>
                      </div>

                      <div className="p-4 bg-red-950/10 rounded-xl border border-red-900/20">
                        <p className="text-xs text-slate-400 uppercase font-bold mb-1">Ví dụ minh họa thực tế:</p>
                        <p className="text-lg font-semibold text-slate-200">{g.example}</p>
                      </div>
                    </div>
                  ))}

                  {currentHskLesson.grammar.length === 0 && (
                    <div className="text-center py-12 text-slate-500">
                      <p>Không có dữ liệu Ngữ pháp riêng cho bài học này. Hãy tiến sang phần Trắc nghiệm!</p>
                    </div>
                  )}
                </div>
              )}

              {/* STEP 5: MINI QUIZ */}
              {lessonStep === 4 && (
                <div className="max-w-2xl mx-auto bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-6">
                  <div className="border-b border-slate-800 pb-4">
                    <h4 className="font-bold text-lg">Trắc nghiệm kiểm tra bài khóa</h4>
                    <p className="text-xs text-slate-400">Hoàn thành để ghi nhớ sâu các kiến thức hội thoại.</p>
                  </div>

                  <div className="space-y-6">
                    {currentHskLesson.quiz.map((q, idx) => (
                      <div key={idx} className="space-y-3">
                        <p className="text-sm font-semibold text-slate-200">{idx + 1}. {q.question}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt, oIdx) => {
                            const isSelected = quizAnswers[idx] === oIdx;
                            const isCorrect = oIdx === q.correct;
                            return (
                              <button
                                key={oIdx}
                                onClick={() => setQuizAnswers(prev => ({ ...prev, [idx]: oIdx }))}
                                className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all duration-150 ${
                                  isSelected 
                                    ? 'bg-red-900/30 border-red-500 text-red-200 font-bold' 
                                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-slate-800 text-right">
                    <button
                      onClick={() => {
                        // Evaluate answers
                        let scoreCount = 0;
                        currentHskLesson.quiz.forEach((q, idx) => {
                          if (quizAnswers[idx] === q.correct) scoreCount++;
                        });
                        setQuizScore(scoreCount);
                        setXp(prev => prev + (scoreCount * 15));
                        showToast(`Hoàn thành Quiz! Đúng ${scoreCount} / ${currentHskLesson.quiz.length} câu.`);
                      }}
                      className="bg-red-600 hover:bg-red-500 text-white font-bold px-6 py-2.5 rounded-xl text-xs shadow"
                    >
                      Nộp bài & Chấm điểm
                    </button>
                  </div>

                  {quizScore !== null && (
                    <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-center space-y-1">
                      <p className="text-xs text-slate-400 font-medium">Kết quả của bạn:</p>
                      <p className="text-2xl font-black text-amber-500">{quizScore} / {currentHskLesson.quiz.length} Câu đúng</p>
                      <p className="text-[10px] text-green-500 font-bold">+ {quizScore * 15} XP Tích lũy</p>
                    </div>
                  )}
                </div>
              )}

              {/* HSK Level Checkpoint block */}
              <div className="border-t border-slate-800/80 pt-6">
                <h4 className="font-bold text-sm text-slate-400 mb-3">Lộ trình bài học nâng cao:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {HSK_LESSONS.map((les) => (
                    <button
                      key={les.id}
                      onClick={() => {
                        if (les.locked && !isPro) {
                          // Paywall Trigger #3: Checkpoint locked HSK-2
                          triggerPaywall('hsk-lock');
                        } else {
                          setCurrentHskLesson(les);
                          setLessonStep(0);
                          setQuizScore(null);
                          setQuizAnswers({});
                        }
                      }}
                      className={`p-4 rounded-2xl border text-left transition-all duration-150 ${
                        currentHskLesson.id === les.id 
                          ? 'bg-red-950/20 border-red-500 text-red-100 font-bold' 
                          : les.locked && !isPro 
                            ? 'bg-slate-900/40 border-slate-800/40 text-slate-500 cursor-not-allowed opacity-60' 
                            : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase">{les.level}</span>
                        {les.locked && !isPro && <span className="text-xs text-amber-500 font-bold">🔒 PRO</span>}
                      </div>
                      <p className="text-sm font-bold mt-1">{les.title}</p>
                      <p className="text-[10px] text-slate-400 mt-1">{les.description}</p>
                    </button>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* ==========================================
              TAB 3: HSKK SPEAKING PRACTICE (AI USP)
              ========================================== */}
          {activeTab === 'hskk' && (
            <div className="space-y-6">
              
              {/* Selector level menu */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {HSKK_PROMPTS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedHskk(item);
                      setHskkResult(null);
                    }}
                    className={`p-4 rounded-2xl border text-left transition-all duration-150 ${
                      selectedHskk.id === item.id 
                        ? 'bg-red-950/20 border-red-600 text-red-100 font-bold' 
                        : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <span className="text-xs bg-red-600/10 text-red-500 px-2 py-0.5 rounded border border-red-500/20 font-bold">{item.level}</span>
                    <h4 className="font-bold text-sm mt-2">{item.topic}</h4>
                  </button>
                ))}
              </div>

              {/* Main Prompt evaluation console */}
              <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-6">
                
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-xs text-slate-400">
                    <span>📝 ĐỀ THI HSKK THỰC TẾ</span>
                    <span>•</span>
                    <span className="font-bold text-amber-500">{selectedHskk.level}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-100 whitespace-pre-wrap">{selectedHskk.prompt}</h3>
                </div>

                {/* Brainstorming section requested */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                  <p className="text-xs font-bold text-amber-500 uppercase">💡 Dàn ý gợi ý trả lời (Brainstorming):</p>
                  <ul className="list-disc pl-5 text-xs text-slate-300 space-y-1">
                    {selectedHskk.suggestedOutline.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </div>

                {/* Native model answer representation */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold text-green-400 uppercase">🎧 Câu trả lời mẫu chuẩn Native Speaker (Kèm Audio):</p>
                    <button 
                      onClick={() => showToast("Đang phát audio giọng đọc chuẩn Bắc Kinh...")}
                      className="text-xs text-red-400 hover:underline font-bold"
                    >
                      ▶️ Phát âm mẫu
                    </button>
                  </div>
                  <p className="text-sm text-slate-200 italic leading-relaxed">{selectedHskk.sampleAudioText}</p>
                  <p className="text-xs text-slate-400 border-t border-slate-800/80 pt-2">{selectedHskk.sampleTranslation}</p>
                </div>

                {/* Recording interface widget */}
                <div className="text-center py-6 border-t border-slate-800/80">
                  <button
                    onClick={() => {
                      if (isHskkRecording) {
                        runHskkEvaluation();
                      } else {
                        // Pre-check for paywall limits if they are free on custom responses
                        if (!isPro) {
                          triggerPaywall('hskk-limit');
                          return;
                        }
                        setIsHskkRecording(true);
                      }
                    }}
                    className={`w-16 h-16 rounded-full flex items-center justify-center text-xl transition-all duration-200 shadow-md ${
                      isHskkRecording 
                        ? 'bg-red-600 text-white animate-pulse' 
                        : 'bg-slate-800 hover:bg-slate-700 text-white'
                    }`}
                  >
                    {isHskkRecording ? '⏹️' : '🎤'}
                  </button>
                  <p className="text-xs text-slate-400 mt-3">
                    {isHskkRecording 
                      ? '🔴 Đang ghi âm bài nói... Nhấn một lần nữa để gửi cho AI đánh giá.' 
                      : 'Bấm micro để bắt đầu ghi âm câu trả lời thực hành HSKK'}
                  </p>
                </div>

                {/* AI HSKK Evaluation Results */}
                {hskkResult && (
                  <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-6 animate-fadeIn">
                    <h4 className="font-bold text-sm text-slate-200 border-b border-slate-800 pb-3">📊 Báo cáo đánh giá HSKK đa tiêu chí từ AI</h4>

                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-center">
                      <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                        <span className="text-2xl font-black text-amber-500">{hskkResult.overallScore}</span>
                        <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Tổng điểm</p>
                      </div>
                      <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                        <span className="text-xl font-bold text-green-500">{hskkResult.pronunciation}%</span>
                        <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Phát âm</p>
                      </div>
                      <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                        <span className="text-xl font-bold text-blue-500">{hskkResult.grammar}%</span>
                        <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Ngữ pháp (diễn đạt)</p>
                      </div>
                      <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                        <span className="text-xl font-bold text-purple-500">{hskkResult.fluency}%</span>
                        <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Độ trôi chảy (Fluency)</p>
                      </div>
                    </div>

                    <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 text-xs text-slate-300">
                      <p className="font-bold text-slate-200 mb-1">📝 Đánh giá chi tiết từ Claude AI:</p>
                      <p className="leading-relaxed">{hskkResult.feedback}</p>
                    </div>
                  </div>
                )}

              </div>

            </div>
          )}

          {/* ==========================================
              TAB 4: AI LANGUAGE PARTNER CHAT
              ========================================== */}
          {activeTab === 'ai-chat' && (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              
              {/* Chat mode & Roleplay scenarios sidebar */}
              <div className="space-y-4">
                
                {/* Chat profile info */}
                <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 space-y-3">
                  <h4 className="font-bold text-sm text-slate-400">Chế độ trò chuyện</h4>
                  
                  <div className="space-y-1">
                    <button
                      onClick={() => {
                        setChatMode('free');
                        setSelectedRoleplay(null);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all duration-150 ${
                        chatMode === 'free' ? 'bg-red-600 text-white' : 'bg-slate-950 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      💬 Giao tiếp tự do (Free Talk)
                    </button>
                    <button
                      onClick={() => setChatMode('roleplay')}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all duration-150 ${
                        chatMode === 'roleplay' ? 'bg-red-600 text-white' : 'bg-slate-950 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      🎭 Nhập vai tình huống (Roleplay)
                    </button>
                  </div>

                  {/* Message limits tracker */}
                  <div className="pt-3 border-t border-slate-800 text-xs">
                    <div className="flex justify-between text-slate-500 mb-1">
                      <span>Lượt Chat Miễn Phí:</span>
                      <span className="font-bold text-slate-300">{chatCount} / 10</span>
                    </div>
                    <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-red-600 h-full" style={{ width: `${Math.min((chatCount/10)*100, 100)}%` }}></div>
                    </div>
                  </div>
                </div>

                {/* Roleplay context topics list */}
                {chatMode === 'roleplay' && (
                  <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 space-y-3">
                    <h4 className="font-bold text-xs text-slate-400">Chọn chủ đề nhập vai:</h4>
                    
                    <div className="space-y-2">
                      {[
                        { title: 'Đặt bàn ăn tại nhà hàng', level: 'HSK 2', desc: 'Đóng vai nhân viên bồi bàn Bắc Kinh' },
                        { title: 'Phỏng vấn xin việc', level: 'HSK 4', desc: 'Đóng vai nhà tuyển dụng công nghệ' },
                        { title: 'Mua sắm tại chợ quần áo', level: 'HSK 1', desc: 'Đóng vai chủ quầy kỳ kèo giá' }
                      ].map((rp, i) => (
                        <button
                          key={i}
                          onClick={() => {
                            setSelectedRoleplay(rp);
                            setChatMessages([
                              {
                                id: `rp-init`,
                                sender: 'ai',
                                text: `你好！我是你选的主题角色。我们开始进行 [${rp.title}] (Level: ${rp.level}) 的情景对话吧。`,
                                pinyin: `Nǐ hǎo! Wǒ shì nǐ xuǎn de zhǔtí juésè. Wǒmen kāishǐ jìnxíng qíngjǐng duìhuà ba.`,
                                translation: `Xin chào! Tôi là nhân vật nhập vai của bạn cho chủ đề [${rp.title}]. Hãy bắt đầu đoạn hội thoại nhập vai nhé.`
                              }
                            ]);
                          }}
                          className={`w-full text-left p-3 rounded-xl border text-xs transition-all duration-150 ${
                            selectedRoleplay?.title === rp.title 
                              ? 'bg-red-950/20 border-red-500 text-red-100 font-bold' 
                              : 'bg-slate-950 border-slate-800/80 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          <div className="flex justify-between items-center mb-1">
                            <span className="font-bold text-slate-200">{rp.title}</span>
                            <span className="text-[9px] bg-red-600/10 text-red-400 px-1.5 py-0.5 rounded font-bold">{rp.level}</span>
                          </div>
                          <p className="text-[10px] text-slate-500">{rp.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

              </div>

              {/* Chat Workspace interface */}
              <div className="lg:col-span-3 bg-slate-900 rounded-3xl border border-slate-800 flex flex-col h-[600px]">
                
                {/* Chat area header controls */}
                <div className="p-4 border-b border-slate-800/80 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping"></span>
                    <span className="text-xs font-bold text-slate-300">
                      {selectedRoleplay ? `Nhập vai: ${selectedRoleplay.title}` : 'Giao tiếp tự do với AI Partner'}
                    </span>
                  </div>

                  <button
                    onClick={() => setShowPinyinInChat(!showPinyinInChat)}
                    className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-xl font-bold"
                  >
                    {showPinyinInChat ? 'Ẩn Phiên âm Pinyin' : 'Hiện Phiên âm Pinyin'}
                  </button>
                </div>

                {/* Messages stream box */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {chatMessages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className="max-w-xl space-y-1">
                        
                        <div className={`p-4 rounded-2xl border ${
                          msg.sender === 'user' 
                            ? 'bg-red-600 border-red-500 text-white' 
                            : 'bg-slate-950 border-slate-800 text-slate-200'
                        }`}>
                          {/* Clickable characters sentence in chatbot reply as well */}
                          {msg.sender === 'ai' ? (
                            <div className="text-base font-semibold flex flex-wrap gap-x-1 gap-y-1.5">
                              {msg.text.split('').map((char, cI) => (
                                <span 
                                  key={cI} 
                                  onClick={() => handleCharClick(char)}
                                  className="cursor-pointer hover:bg-red-600/20 hover:text-red-400 rounded px-0.5 transition-all duration-100"
                                >
                                  {char}
                                </span>
                              ))}
                            </div>
                          ) : (
                            <p className="text-base font-medium">{msg.text}</p>
                          )}

                          {showPinyinInChat && msg.pinyin && (
                            <p className="text-[11px] text-amber-500 font-bold mt-2 font-mono">{msg.pinyin}</p>
                          )}
                          {msg.translation && (
                            <p className="text-xs text-slate-400 mt-1 border-t border-slate-800/40 pt-1">{msg.translation}</p>
                          )}
                        </div>

                        {/* Grammar auto correction presentation block */}
                        {msg.corrections && (
                          <div className="p-3 bg-red-950/20 border border-red-900/30 rounded-xl text-xs text-slate-200 space-y-1.5 animate-fadeIn">
                            <p className="font-extrabold text-red-400">💡 Chữa Lỗi Ngữ Pháp AI (Auto Correction):</p>
                            <p className="line-through text-slate-400">Sai: {msg.corrections.original}</p>
                            <p className="text-green-400 font-bold">Đúng: {msg.corrections.corrected}</p>
                            <p className="text-[11px] text-slate-400 italic mt-1">{msg.corrections.explanation}</p>
                          </div>
                        )}

                      </div>
                    </div>
                  ))}
                </div>

                {/* Input action board */}
                <div className="p-4 border-t border-slate-800/80 bg-slate-950/60">
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Enter') handleSendMessage(); }}
                      placeholder="Gõ tiếng Trung của bạn tại đây... (Ví dụ: 我有三个人)"
                      className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600 text-slate-100"
                    />
                    <button
                      onClick={handleSendMessage}
                      className="bg-red-600 hover:bg-red-500 text-white font-extrabold px-5 py-3 rounded-xl text-sm shadow transition-all duration-150"
                    >
                      Gửi ➔
                    </button>
                  </div>
                  <div className="flex justify-between items-center mt-2.5">
                    <span className="text-[10px] text-slate-500">Mẹo: Thử nhập "我有三个人" để xem trợ lý ảo sửa lỗi từ loại của bạn.</span>
                    <button 
                      onClick={() => setInputText('我想学习 HSK 3')}
                      className="text-[10px] text-red-400 hover:underline font-bold"
                    >
                      Gợi ý mẫu: "我想学习 HSK 3"
                    </button>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* ==========================================
              TAB 5: SMART FLASHCARDS SRS
              ========================================== */}
          {activeTab === 'flashcards' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Flashcards controls list sidebar */}
              <div className="space-y-4">
                
                {/* Decks selection widget */}
                <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 space-y-3">
                  <h4 className="font-bold text-sm text-slate-400">Bộ thẻ của bạn:</h4>
                  
                  <div className="space-y-2">
                    {flashcardDecks.map((deck) => (
                      <button
                        key={deck.id}
                        onClick={() => {
                          setActiveDeckId(deck.id);
                          setActiveCardIndex(0);
                          setIsCardFlipped(false);
                        }}
                        className={`w-full text-left p-3 rounded-xl border text-xs transition-all duration-150 ${
                          activeDeckId === deck.id 
                            ? 'bg-red-950/20 border-red-500 text-red-100 font-bold' 
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-slate-200">{deck.title}</span>
                          <span className="text-[10px] bg-slate-900 px-2 py-0.5 rounded font-mono text-slate-500">{deck.cards.length} Thẻ</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* AI Prompt generator engine */}
                <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-xs text-slate-400">Prompt-to-Deck AI (Tạo Bộ Thẻ)</h4>
                    <span className="text-[9px] bg-amber-500/10 text-amber-500 px-1.5 py-0.5 rounded font-bold font-mono">PRO</span>
                  </div>
                  
                  <p className="text-[10px] text-slate-400">Nhập ngữ cảnh mong muốn, AI sẽ tự động tạo trọn gói một bộ flashcard chuẩn ngữ cảnh.</p>
                  
                  <input
                    type="text"
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    placeholder="Ví dụ: Du lịch mua sắm tại Quảng Châu"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-red-600 text-slate-100"
                  />

                  <button
                    onClick={() => {
                      if (!isPro) {
                        triggerPaywall('prompt-deck');
                      } else {
                        generateAIDeck();
                      }
                    }}
                    disabled={isGeneratingDeck}
                    className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-2 rounded-xl text-xs shadow transition-all duration-150"
                  >
                    {isGeneratingDeck ? '🔮 Đang xử lý AI...' : 'Tạo Trọn Bộ Thẻ Tự Động'}
                  </button>
                </div>

                {/* Quick card creator (SRS manual inputs) */}
                <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 space-y-3">
                  <h4 className="font-bold text-xs text-slate-400">Nhập Từ Tiếng Việt cần nhớ:</h4>
                  <p className="text-[10px] text-slate-400">Chỉ cần nhập nghĩa tiếng Việt, AI sẽ tự tra phiên âm pinyin, ví dụ, tiếng Trung và sinh thẻ.</p>
                  
                  <input
                    type="text"
                    value={customVn}
                    onChange={(e) => setCustomVn(e.target.value)}
                    placeholder="Ví dụ: Lập trình phần mềm"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-red-600 text-slate-100"
                  />

                  <button
                    onClick={generateCustomFlashcard}
                    disabled={isGeneratingCustomCard}
                    className="w-full bg-slate-850 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold py-2 rounded-xl text-xs transition-all duration-150"
                  >
                    {isGeneratingCustomCard ? '🔮 Đang điền thẻ...' : 'AI Điền Thẻ Cho Tôi'}
                  </button>
                </div>

              </div>

              {/* Main Flipper Flashcard Area */}
              <div className="lg:col-span-2 space-y-6">
                {(() => {
                  const currentDeck = flashcardDecks.find(d => d.id === activeDeckId);
                  if (!currentDeck || currentDeck.cards.length === 0) {
                    return <div className="text-center py-20 bg-slate-900 rounded-3xl border border-slate-800">Không có thẻ nào trong bộ.</div>;
                  }

                  const card = currentDeck.cards[activeCardIndex];

                  return (
                    <div className="space-y-6">
                      
                      {/* Interactive Flip Card Cardboard */}
                      <div 
                        onClick={() => setIsCardFlipped(!isCardFlipped)}
                        className={`w-full min-h-[300px] bg-slate-900 rounded-3xl border border-slate-800 p-8 flex flex-col justify-between items-center text-center cursor-pointer select-none transition-all duration-300 transform ${
                          isCardFlipped ? 'shadow-red-950/20 shadow-xl border-red-900/30' : 'hover:border-slate-700'
                        }`}
                      >
                        <div className="w-full text-left text-xs text-slate-500 font-mono">
                          Thẻ {activeCardIndex + 1} / {currentDeck.cards.length}
                        </div>

                        {/* Front of Card (Chinese Character) */}
                        {!isCardFlipped ? (
                          <div className="space-y-4 my-auto">
                            <span className="text-6xl md:text-7xl font-extrabold tracking-wide text-slate-100 block">{card.cn}</span>
                            <span className="text-xs bg-slate-950 text-slate-500 px-3 py-1 rounded-full uppercase tracking-wider font-bold">Bấm để lật xem nghĩa</span>
                          </div>
                        ) : (
                          /* Back of Card (Pinyin & Viet definition & example) */
                          <div className="space-y-4 my-auto animate-fadeIn">
                            <span className="text-4xl font-extrabold text-slate-200 block">{card.cn}</span>
                            <span className="text-lg text-amber-500 font-bold font-mono block">{card.py}</span>
                            <span className="text-xl font-bold text-slate-300 block">{card.vi}</span>
                            
                            <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-left max-w-md mx-auto mt-4 text-xs space-y-1">
                              <p className="text-slate-500 uppercase font-bold text-[9px]">Ví dụ câu:</p>
                              <p className="text-slate-200 font-medium">{card.exCn}</p>
                              <p className="text-slate-400">{card.exVi}</p>
                            </div>
                          </div>
                        )}

                        <div className="w-full text-xs text-slate-400">
                          3Chinese Smart Flashcard system
                        </div>
                      </div>

                      {/* SRS Evaluation triggers (Quizlet / Anki style spaced repetition) */}
                      <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800">
                        <p className="text-xs text-slate-400 text-center font-medium mb-3">⏱️ Chọn khoảng thời gian tự ôn tập tiếp theo (Thuật toán SRS):</p>
                        
                        <div className="grid grid-cols-4 gap-2">
                          {[
                            { label: '🔴 Quên mất', interval: 'Xem lại ngay', color: 'hover:bg-red-950/30 border-red-950 text-red-400' },
                            { label: '🟡 Tạm nhớ', interval: 'Hỏi lại sau 1 ngày', color: 'hover:bg-amber-950/30 border-amber-950 text-amber-400' },
                            { label: '🟢 Khá ổn', interval: 'Hỏi lại sau 3 ngày', color: 'hover:bg-green-950/30 border-green-950 text-green-400' },
                            { label: '🔵 Thuộc làu', interval: 'Hỏi lại sau 7 ngày', color: 'hover:bg-blue-950/30 border-blue-950 text-blue-400' }
                          ].map((srs, sIdx) => (
                            <button
                              key={sIdx}
                              onClick={() => {
                                showToast(`Đã ghi nhận SRS: "${srs.label}" (${srs.interval})`);
                                setIsCardFlipped(false);
                                // Next card carousel
                                if (activeCardIndex < currentDeck.cards.length - 1) {
                                  setActiveCardIndex(activeCardIndex + 1);
                                } else {
                                  setActiveCardIndex(0);
                                  showToast("🎉 Đã hoàn thành học toàn bộ thẻ trong lượt này!");
                                }
                              }}
                              className={`p-3 rounded-xl border text-center text-xs font-semibold transition-all duration-150 ${srs.color}`}
                            >
                              <p className="font-bold text-sm">{srs.label}</p>
                              <p className="text-[10px] mt-1 opacity-70">{srs.interval}</p>
                            </button>
                          ))}
                        </div>
                      </div>

                    </div>
                  );
                })()}
              </div>

            </div>
          )}

          {/* ==========================================
              TAB 6: DICTIONARY LOOKUP & RADICALS
              ========================================== */}
          {activeTab === 'dictionary' && (
            <div className="space-y-6">
              
              {/* Giant search form */}
              <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800">
                <form onSubmit={handleDictSearch} className="max-w-2xl mx-auto space-y-3">
                  <h3 className="text-lg font-bold text-center mb-1">Tra Cứu Từ Điển Thông Minh Đa Chiều</h3>
                  <div className="flex">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Tìm bằng chữ Hán, Pinyin hoặc Tiếng Việt (Ví dụ: xuexi, học tập...)"
                      className="flex-1 bg-slate-950 border border-slate-800 rounded-l-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600 text-slate-100"
                    />
                    <button
                      type="submit"
                      className="bg-red-600 hover:bg-red-500 text-white font-extrabold px-6 rounded-r-xl text-sm transition-all duration-150"
                    >
                      Tìm Kiếm
                    </button>
                  </div>
                </form>

                {/* Show Search results */}
                {searchResults && (
                  <div className="mt-8 border-t border-slate-800/80 pt-6">
                    <h4 className="font-bold text-xs text-slate-400 mb-3">KẾT QUẢ TÌM KIẾM ĐƯỢC TÌM THẤY:</h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {searchResults.map((item, idx) => (
                        <div key={idx} className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-2xl font-extrabold text-slate-100">{item.word}</span>
                            <span className="text-xs bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded font-bold font-mono">{item.pinyin}</span>
                          </div>
                          <p className="text-sm font-semibold text-slate-300">{item.meaning}</p>
                          <div className="text-xs text-slate-400 space-y-1">
                            <p>🔍 Bộ thủ: {item.radical}</p>
                            <p>✏️ Số nét viết: {item.strokeCount} nét</p>
                          </div>
                          <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-xs text-slate-300">
                            <strong>Ví dụ:</strong> {item.examples}
                          </div>
                          <button
                            onClick={() => saveToFlashcard(item)}
                            className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold py-2 rounded-xl text-xs transition-all duration-150"
                          >
                            + Lưu vào Flashcard của bạn
                          </button>
                        </div>
                      ))}

                      {searchResults.length === 0 && (
                        <p className="text-xs text-slate-500 italic text-center col-span-2">Không tìm thấy từ tương ứng. Hãy thử tìm từ khóa khác!</p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Radicals Grid (Bộ thủ căn bản) */}
              <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800">
                <div className="border-b border-slate-800 pb-4 mb-4">
                  <h4 className="font-bold text-lg">Học 8 bộ thủ tiếng Trung kinh điển</h4>
                  <p className="text-xs text-slate-400">Rèn luyện khả năng ghi nhớ thông qua liên tưởng hình ảnh cấu tạo chữ.</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { radical: '亻 (Nhân)', meaning: 'Con người', explanation: 'Thường liên quan đến hành vi, tính chất hoặc đại từ nhân xưng.', examples: '你 (bạn), 他 (anh ấy)' },
                    { radical: '口 (Khẩu)', meaning: 'Cái miệng', explanation: 'Thường xuất hiện trong các động từ liên quan đến nói, ăn, phát âm.', examples: '叫 (kêu, tên là), 吃 (ăn)' },
                    { radical: '女 (Nữ)', meaning: 'Phụ nữ', explanation: 'Thường mang tính chất chỉ phái nữ hoặc liên quan đến tình cảm.', examples: '好 (tốt, đẹp), 妈 (mẹ)' },
                    { radical: '氵 (Thủy)', meaning: 'Nước', explanation: 'Liên quan trực tiếp hoặc gián tiếp đến chất lỏng, sông ngòi.', examples: '江 (sông), 汉 (Hán - tên sông)' },
                    { radical: '宀 (Miên)', meaning: 'Mái nhà', explanation: 'Thường mang nghĩa ngôi nhà, chỗ ở ấm cúng hoặc bảo bọc.', examples: '家 (nhà), 安 (an toàn)' },
                    { radical: '木 (Mộc)', meaning: 'Cây cối', explanation: 'Liên quan đến gỗ, thực vật hoặc công cụ chế tác bằng gỗ.', examples: '树 (cây), 林 (rừng)' },
                    { radical: '忄 (Tâm)', meaning: 'Con tim / Tâm trạng', explanation: 'Liên quan trực tiếp đến cảm xúc, suy nghĩ hoặc nhận thức.', examples: '忙 (bận rộn), 怕 (sợ hãi)' },
                    { radical: '讠 (Ngôn)', meaning: 'Lời nói', explanation: 'Thường cấu thành nên các từ liên quan đến ngôn ngữ, học vấn.', examples: '说 (nói), 认识 (quen biết)' },
                  ].map((rad, idx) => (
                    <div key={idx} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                      <span className="text-lg font-bold text-red-500 block">{rad.radical}</span>
                      <p className="text-xs font-bold text-slate-200">Nghĩa: {rad.meaning}</p>
                      <p className="text-[10px] text-slate-400 leading-relaxed">{rad.explanation}</p>
                      <p className="text-[10px] text-amber-500 font-mono">Ví dụ chữ: {rad.examples}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* ==========================================
              TAB 7: PREMIUM SUBSCRIPTION
              ========================================== */}
          {activeTab === 'premium' && (
            <div className="max-w-4xl mx-auto space-y-8 py-4">
              
              <div className="text-center space-y-3">
                <span className="text-xs font-bold bg-amber-500/10 border border-amber-500/20 text-amber-400 px-3 py-1 rounded-full uppercase tracking-wider">3Chinese Premium</span>
                <h3 className="text-3xl font-extrabold tracking-tight">Kích hoạt vạn dải AI, đột phá tiếng Trung</h3>
                <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
                  Trải nghiệm công nghệ AI Partner phản xạ đỉnh cao, chỉnh sửa cấu trúc ngữ pháp tự động không giới hạn.
                </p>
              </div>

              {/* Pricing Cards Comparison */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                
                {/* Free Tier Card */}
                <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-slate-200">Thành viên Cơ bản (Free)</h4>
                    <p className="text-[10px] text-slate-500 mt-1">Luyện tập thói quen học tập hàng ngày</p>
                    <div className="my-5">
                      <span className="text-3xl font-black">$0</span>
                      <span className="text-xs text-slate-500"> / mãi mãi</span>
                    </div>

                    <ul className="space-y-2.5 text-xs text-slate-300 border-t border-slate-800 pt-4">
                      <li className="flex items-center space-x-2">
                        <span className="text-green-500">✓</span>
                        <span>1 Lộ trình tự tạo HSK căn bản</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="text-green-500">✓</span>
                        <span>Tra cứu từ điển đa chiều</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="text-green-500">✓</span>
                        <span>Tối đa 3 bộ thẻ Flashcard</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="text-slate-500">✗</span>
                        <span className="text-slate-500">AI Shadowing chấm phát âm từng từ</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="text-slate-500">✗</span>
                        <span className="text-slate-500">AI Chat vô hạn (Giới hạn 10 tin/ngày)</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    onClick={() => {
                      setIsPro(false);
                      showToast("Tài khoản của bạn đã được cấu hình sang gói Miễn phí!");
                    }}
                    className="mt-6 w-full bg-slate-850 hover:bg-slate-800 text-slate-300 py-3 rounded-xl text-xs font-bold transition-all duration-150"
                  >
                    Đang sử dụng gói này
                  </button>
                </div>

                {/* Premium Tier Card (Gold styled) */}
                <div className="bg-gradient-to-b from-red-950/20 via-slate-900 to-slate-900 rounded-3xl p-6 border-2 border-red-600 flex flex-col justify-between relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-red-600 text-slate-100 text-[10px] font-bold px-3 py-1 uppercase tracking-widest rounded-bl-xl">
                    Khuyên dùng
                  </div>

                  <div>
                    <h4 className="font-extrabold text-slate-100 flex items-center space-x-1">
                      <span>💎 Hội viên Pro AI</span>
                    </h4>
                    <p className="text-[10px] text-red-400 mt-1">Toàn năng bứt phá khẩu ngữ thực chiến</p>
                    <div className="my-5">
                      <span className="text-3xl font-black text-amber-500">$8</span>
                      <span className="text-xs text-slate-400"> / tháng hoặc <strong>$60/năm</strong></span>
                    </div>

                    <ul className="space-y-2.5 text-xs text-slate-300 border-t border-slate-800 pt-4">
                      <li className="flex items-center space-x-2">
                        <span className="text-red-500 font-bold">✓</span>
                        <span>Tất cả các lộ trình HSK vỡ lòng đến HSK 5</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="text-red-500 font-bold">✓</span>
                        <span>AI Shadowing chấm phát âm chuẩn Whisper API</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="text-red-500 font-bold">✓</span>
                        <span>Trò chuyện AI Partner vô hạn không giới hạn</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="text-red-500 font-bold">✓</span>
                        <span>AI tạo Deck Flashcard theo chủ đề bất kỳ</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="text-red-500 font-bold">✓</span>
                        <span>Chấm điểm HSKK thi thực tế đa tiêu chí</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    onClick={() => {
                      setIsPro(true);
                      showToast("Nâng cấp hội viên Premium thành công! Chúc mừng bạn 🎉");
                    }}
                    className="mt-6 w-full bg-red-600 hover:bg-red-500 text-slate-100 py-3 rounded-xl text-xs font-bold shadow shadow-red-950 transition-all duration-150"
                  >
                    Nâng Cấp Premium Ngay
                  </button>
                </div>

              </div>

            </div>
          )}

        </div>
      </main>

      {/* ==========================================
          GLOBAL DICTIONARY POPUP LOOKUP MODAL
          ========================================== */}
      {showLookup && lookupWord && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl relative">
            
            <button
              onClick={() => setShowLookup(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-100 font-bold text-lg"
            >
              ✕
            </button>

            <div className="space-y-4">
              <span className="text-xs font-bold text-red-500 uppercase tracking-widest">Từ Điển Nhanh 3Chinese</span>
              
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-4xl font-extrabold text-slate-100 tracking-wide">{lookupWord.word}</span>
                <span className="text-xs bg-amber-500/10 text-amber-500 px-3 py-1 rounded font-bold font-mono">{lookupWord.pinyin}</span>
              </div>

              <div className="space-y-2 text-xs">
                <p><strong className="text-slate-400 font-semibold">Định nghĩa:</strong> <span className="text-slate-200 text-sm">{lookupWord.meaning}</span></p>
                <p><strong className="text-slate-400 font-semibold">Bộ thủ bổ trợ:</strong> <span className="text-slate-300 italic">{lookupWord.radical}</span></p>
                <p><strong className="text-slate-400 font-semibold">Số nét viết:</strong> <span className="text-slate-300">{lookupWord.strokeCount} nét</span></p>
                
                <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 mt-2">
                  <p className="text-[10px] text-slate-500 font-bold uppercase">Mẫu câu điển hình:</p>
                  <p className="text-slate-300 mt-1">{lookupWord.examples}</p>
                </div>
              </div>

              <div className="pt-4 flex space-x-2">
                <button
                  onClick={() => saveToFlashcard(lookupWord)}
                  className="flex-1 bg-red-600 hover:bg-red-500 text-white font-bold py-2.5 rounded-xl text-xs transition-all duration-150"
                >
                  Save vào Flashcards cá nhân
                </button>
                <button
                  onClick={() => {
                    // Quick inject into chatbot search
                    setActiveTab('ai-chat');
                    setInputText(`我想学习: "${lookupWord.word}"`);
                    setShowLookup(false);
                  }}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold px-4 py-2.5 rounded-xl text-xs transition-all duration-150"
                >
                  Hỏi AI
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ==========================================
          PAYWALL POPUP / PRO UPGRADE TRIGGER MODAL
          ========================================== */}
      {showPaywallModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-slate-900 border-2 border-red-600 rounded-3xl max-w-md w-full p-6 shadow-2xl relative">
            
            <button
              onClick={() => setShowPaywallModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-100 font-bold text-lg"
            >
              ✕
            </button>

            <div className="text-center space-y-4">
              <span className="text-xs font-bold text-amber-500 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full uppercase tracking-wider">Hội viên 3Chinese Pro</span>
              
              {paywallReason === 'shadowing' && (
                <>
                  <h3 className="text-xl font-bold text-slate-100">🔒 Mở khóa Đánh Giá Phát Âm AI</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Tính năng chấm điểm Shadowing từng âm tiết chuẩn xác, mô tả chi tiết lỗi sai khẩu hình và cách đặt lưỡi là đặc quyền hội viên Pro.
                  </p>
                </>
              )}

              {paywallReason === 'hskk-limit' && (
                <>
                  <h3 className="text-xl font-bold text-slate-100">🔒 Luyện nói HSKK không giới hạn</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Đánh giá đầy đủ 3 tiêu chí: Phát âm, ngữ pháp và độ trôi chảy kèm câu trả lời chuẩn bản xứ. Hãy nâng cấp để luyện tập thỏa thích!
                  </p>
                </>
              )}

              {paywallReason === 'chat-limit' && (
                <>
                  <h3 className="text-xl font-bold text-slate-100">🔒 Hết lượt chat miễn phí hôm nay</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Bạn đã gửi đủ 10 tin nhắn trong ngày hôm nay. Nâng cấp để thỏa thích đối thoại không giới hạn với AI Partner!
                  </p>
                </>
              )}

              {paywallReason === 'hsk-lock' && (
                <>
                  <h3 className="text-xl font-bold text-slate-100">🔒 Bài kiểm tra HSK nâng cao đang bị khóa</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Hãy nâng cấp tài khoản để vượt ranh giới HSK 1, mở rộng con đường học tập HSK 2 {"->"} HSK 5 cực kỳ thông minh.
                  </p>
                </>
              )}

              {paywallReason === 'prompt-deck' && (
                <>
                  <h3 className="text-xl font-bold text-slate-100">🔒 Tạo Bộ Thẻ Thông Minh AI</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Chỉ cần gõ chủ đề bất kỳ, AI sẽ hỗ trợ bạn xuất nguyên bộ Flashcard chất lượng. Hãy đăng ký Pro để tận dụng tính năng này!
                  </p>
                </>
              )}

              {paywallReason === 'stroke-order' && (
                <>
                  <h3 className="text-xl font-bold text-slate-100">🔒 Diễn họa nét vẽ (Stroke Order)</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Xem thứ tự viết các nét chữ Hán trực quan để ghi nhớ sâu sắc mặt chữ. Đăng ký Pro để mở khóa tính năng viết chữ Hán.
                  </p>
                </>
              )}

              {(!paywallReason || paywallReason === 'general') && (
                <>
                  <h3 className="text-xl font-bold text-slate-100">🔒 Mở Khóa Đầy Đủ Trải Nghiệm AI</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Sở hữu toàn vẹn sức mạnh trí tuệ nhân tạo, đồng hành trọn đời trên con đường chinh phục tiếng Trung HSK/HSKK.
                  </p>
                </>
              )}

              {/* Special limited action promotion */}
              <div className="bg-red-950/20 p-4 rounded-2xl border border-red-900/30 text-xs">
                <span className="font-extrabold text-red-400 block mb-1">🎁 Khuyến mãi giới hạn hôm nay:</span>
                <p className="text-slate-300">Chỉ <strong>$8 / tháng</strong> hoặc <strong>$60 / năm</strong>. Tiết kiệm hơn 40% chi phí học truyền thống tại trung tâm.</p>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  onClick={() => {
                    setIsPro(true);
                    setShowPaywallModal(false);
                    showToast("Cảm ơn sự đóng góp của bạn! Bạn đã trở thành Premium 🎉");
                  }}
                  className="w-full bg-red-600 hover:bg-red-500 text-white font-extrabold py-3 rounded-2xl text-xs transition-all duration-150 shadow shadow-red-900/40"
                >
                  Nâng Cấp Lên Pro AI ($8/Tháng)
                </button>
                <button
                  onClick={() => setShowPaywallModal(false)}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-slate-400 font-bold py-2 rounded-2xl text-xs transition-all duration-150"
                >
                  Trải nghiệm miễn phí tiếp
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Global mini toast notifications */}
      {toast && (
        <div className="fixed bottom-6 right-6 bg-slate-900 border border-slate-700 text-slate-100 px-5 py-3 rounded-2xl shadow-2xl z-50 animate-fadeIn text-xs font-semibold flex items-center space-x-2">
          <span>🔔</span>
          <span>{toast}</span>
        </div>
      )}

    </div>
  );
}