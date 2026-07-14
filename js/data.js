// ===== 推托借口数据 =====
export const excusesData = [
    {
        category: '工作繁忙类',
        icon: 'ri-briefcase-line',
        color: '#4A90D9',
        items: [
            '今晚要赶一个重要项目的deadline，实在走不开，下次我请客补偿你！',
            '老板临时布置了紧急任务，今晚得加班，改天一定补上好吗？',
            '有个客户突然要开会，走不开呀，等我忙完这阵子好好陪你',
            '项目刚上线，今晚要盯数据值班，下次我主动约你好不好',
            '手头有个报告明天要交，实在抽不出时间，抱歉啦',
        ],
    },
    {
        category: '身体不适类',
        icon: 'ri-thermometer-line',
        color: '#E67E22',
        items: [
            '今天有点头疼，状态不太好，怕扫你的兴，等我好了一定约',
            '最近肠胃不太舒服，出去吃东西怕坚持不住，改天好吗',
            '昨晚没睡好，今天整个人都不在状态，下次一定精神满满地赴约',
            '好像有点感冒的前兆，不想传染给你，等我恢复了好好的陪你',
            '今天过敏有点严重，不太想出门，下次补偿你！',
        ],
    },
    {
        category: '已有安排类',
        icon: 'ri-calendar-event-line',
        color: '#27AE60',
        items: [
            '今晚约了家人吃饭，不太好推掉，改天我第一时间约你',
            '早就答应了朋友帮忙搬家，实在不好意思爽约，下次补上',
            '今晚有个早就定好的课程，不想缺席，等我上完课找你',
            '家里今晚来客人，我得在家招呼，改天好不好',
            '早就报了今晚的读书会，这次不太能缺席，下次主动约你',
        ],
    },
    {
        category: '幽默搞笑类',
        icon: 'ri-emotion-laugh-line',
        color: '#9B59B6',
        items: [
            '我的猫今天心情不好，需要我陪它，猫主子不能得罪呀',
            '算命的说今天不宜出门约会，我得听大师的，改天一定约',
            '今天我的颜值处于低谷期，不想以不完美的状态见你',
            '冰箱里的食物在呼唤我，今晚它需要被解决掉，改天约',
            '我的床今天特别舒服，它不让我起来，这是床的错不是我的',
        ],
    },
    {
        category: '委婉含蓄类',
        icon: 'ri-flower-line',
        color: '#E91E63',
        items: [
            '最近想给自己一点独处的时间调整一下，不是你的问题哦',
            '这几天状态一般，想先调整好自己再好好和你相处',
            '今晚想安静地待一会儿充充电，等我满血复活了来找你',
            '最近事情有点多，想先理一理，等忙完这段时间好好陪你',
            '今天有点累想早点休息，不想让你看到我疲惫的样子',
        ],
    },
];

// 随机借口生成素材
export const excuseTemplates = {
    openers: ['其实吧，', '说实话，', '不瞒你说，', '唉，', '跟你讲，'],
    reasons: [
        '我今天突然接到一个', '想起来我答应过要', '突然想起我还有',
        '不巧我刚好', '偏偏今天我需要',
    ],
    events: [
        '一个必须参加的线上会议', '一堆没处理完的邮件', '一个约好的快递',
        '一个临时的家庭聚餐', '一个早就预约的体检', '一个朋友的紧急求助',
    ],
    closers: [
        '所以今晚可能不太方便，改天我一定补上！',
        '实在是不好意思，下次我请客赔罪！',
        '等忙完这阵子我第一时间约你好不好？',
        '抱歉啦，等我搞定这些事好好陪你！',
        '希望你能理解，改天一定约！',
    ],
};

// ===== 菜系数据 =====
export const cuisinesData = [
    {
        id: 'western',
        name: '西餐',
        icon: 'ri-goblet-line',
        color: '#8B0000',
        img: 'assets/western.jpg',
        desc: '牛排、意面、红酒，烛光摇曳下的精致浪漫',
        vibe: '适合正式而浪漫的约会，优雅的氛围让人心动',
        restaurants: ['法式餐厅', '意大利餐厅', '牛排馆', '西班牙小酒馆'],
    },
    {
        id: 'japanese',
        name: '日料',
        icon: 'ri-bowl-line',
        color: '#E8A0BF',
        img: 'assets/japanese.png',
        desc: '寿司、刺身、清酒，精致而安静的日式美学',
        vibe: '适合追求精致和安静的约会，禅意满满',
        restaurants: ['寿司店', '居酒屋', '日式烧肉', '怀石料理'],
    },
    {
        id: 'hotpot',
        name: '火锅',
        icon: 'ri-fire-line',
        color: '#E74C3C',
        img: 'assets/hotpot.jpg',
        desc: '热气腾腾的锅底，涮出满桌的热闹与温情',
        vibe: '适合轻松热闹的约会，边吃边聊超自在',
        restaurants: ['川味火锅', '潮汕牛肉锅', '日式寿喜锅', '串串香'],
    },
    {
        id: 'chinese',
        name: '中餐',
        icon: 'ri-restaurant-2-line',
        color: '#D4AC0D',
        img: 'assets/chinese.jpg',
        desc: '粤菜、川菜、江浙菜，舌尖上的中国味道',
        vibe: '适合亲切温馨的约会，熟悉的味道拉近距离',
        restaurants: ['粤菜馆', '川菜馆', '江浙菜', '私房菜'],
    },
    {
        id: 'dessert',
        name: '甜品下午茶',
        icon: 'ri-cake-3-line',
        color: '#FF69B4',
        img: 'assets/dessert.jpg',
        desc: '蛋糕、奶茶、马卡龙，甜蜜到心坎里',
        vibe: '适合轻松甜蜜的约会，满满少女心',
        restaurants: ['法式甜品店', '精品咖啡厅', '英式下午茶', '网红甜品店'],
    },
    {
        id: 'creative',
        name: '创意主题餐厅',
        icon: 'ri-magic-line',
        color: '#9B59B6',
        img: 'assets/creative.jpg',
        desc: '沉浸式体验，边吃边玩，每一口都是惊喜',
        vibe: '适合追求新鲜感的约会，话题满满不冷场',
        restaurants: ['沉浸式剧场餐厅', '黑暗餐厅', '空中餐厅', '复古主题餐厅'],
    },
];

// ===== 时间段数据 =====
export const timeSlotsData = [
    {
        id: 'breakfast',
        name: '早餐',
        icon: 'ri-sun-line',
        time: '07:00 - 09:00',
        desc: '清晨的第一缕阳光配上一杯热咖啡，元气满满地开始新的一天',
        vibe: '轻松、清新、活力',
        matchCuisines: ['中餐', '甜品下午茶'],
        tips: '适合早起的你们，用一顿美好的早餐开启甜蜜的一天',
    },
    {
        id: 'lunch',
        name: '午餐',
        icon: 'ri-sun-fill',
        time: '11:30 - 13:30',
        desc: '正午时光，阳光正好，享受一顿轻松愉快的午餐',
        vibe: '轻松、随性、愉快',
        matchCuisines: ['中餐', '日料', '西餐', '火锅'],
        tips: '工作间隙的小确幸，适合忙碌中的甜蜜约会',
    },
    {
        id: 'afternoon',
        name: '下午茶',
        icon: 'ri-cup-line',
        time: '14:30 - 17:00',
        desc: '慵懒的午后，一杯茶一份甜点，享受慢时光的美好',
        vibe: '慵懒、甜蜜、文艺',
        matchCuisines: ['甜品下午茶', '创意主题餐厅'],
        tips: '最适合聊心事的时段，没有压力的甜蜜约会',
    },
    {
        id: 'dinner',
        name: '晚餐',
        icon: 'ri-moon-line',
        time: '18:00 - 21:00',
        desc: '华灯初上，烛光晚餐是约会的经典之选，浪漫值拉满',
        vibe: '浪漫、正式、深情',
        matchCuisines: ['西餐', '日料', '火锅', '中餐', '创意主题餐厅'],
        tips: '约会的黄金时段，氛围感最强，最适合正式的约会',
    },
    {
        id: 'midnight',
        name: '夜宵',
        icon: 'ri-moon-clear-line',
        time: '21:30 - 24:00',
        desc: '深夜食堂般的温暖，街边小摊也有别样的浪漫',
        vibe: '随性、温暖、亲密',
        matchCuisines: ['火锅', '中餐', '日料'],
        tips: '适合夜猫子情侣，深夜的约会更亲密更放松',
    },
];

// ===== 约会创意数据 =====
export const dateIdeasData = [
    {
        id: 'walk',
        name: '浪漫散步',
        icon: 'ri-walk-line',
        img: 'assets/idea-walk.jpg',
        desc: '沿着河边或公园慢慢走，聊聊心事，享受两人世界的宁静',
        scene: '适合饭后消食、天气宜人的傍晚',
        duration: '30-60分钟',
    },
    {
        id: 'movie',
        name: '看电影',
        icon: 'ri-film-line',
        img: 'assets/idea-movie.jpg',
        desc: '一起窝在电影院，共享一桶爆米花，在黑暗中偷偷牵手',
        scene: '适合任何时间，雨天的完美选择',
        duration: '2-3小时',
    },
    {
        id: 'sunset',
        name: '看日落',
        icon: 'ri-sun-fill',
        img: 'assets/idea-sunset.jpg',
        desc: '找一个视野开阔的地方，并肩看夕阳西下，美到窒息',
        scene: '适合傍晚，需要提前查好日落时间',
        duration: '30-45分钟',
    },
    {
        id: 'diy',
        name: '手工DIY',
        icon: 'ri-palette-line',
        img: 'assets/idea-diy.jpg',
        desc: '一起做陶艺、烘焙、画油画，创造属于你们的专属回忆',
        scene: '适合下午，需要提前预约工作室',
        duration: '2-3小时',
    },
    {
        id: 'escape',
        name: '密室逃脱',
        icon: 'ri-key-2-line',
        img: 'assets/idea-escape.jpg',
        desc: '一起解谜闯关，在紧张刺激中培养默契和信任',
        scene: '适合任何时间，雨天也能玩',
        duration: '1-2小时',
    },
    {
        id: 'park',
        name: '游乐园',
        icon: 'ri-rocket-2-line',
        img: 'assets/idea-park.jpg',
        desc: '坐摩天轮、玩过山车，在尖叫声中紧紧拥抱彼此',
        scene: '适合周末全天，需要提前购票',
        duration: '半天-全天',
    },
    {
        id: 'museum',
        name: '逛博物馆',
        icon: 'ri-building-4-line',
        img: 'assets/idea-museum.jpg',
        desc: '在艺术与历史中漫步，一起欣赏美的事物，安静而深刻',
        scene: '适合白天，周一多数闭馆需注意',
        duration: '2-3小时',
    },
    {
        id: 'picnic',
        name: '星空野餐',
        icon: 'ri-star-line',
        img: 'assets/idea-picnic.jpg',
        desc: '铺一块野餐垫，带上零食和酒，躺在星空下数星星',
        scene: '适合晴朗的夜晚，远离城市灯光',
        duration: '1-2小时',
    },
];

// ===== 浪漫邀请语 =====
export const romanticQuotes = [
    '想和你一起，把每一个平凡的日子都过成浪漫的节日。',
    '在所有的选择里，我最想选的是和你在一起的时光。',
    '这世上美好的事情很多，但都不及和你一起吃顿饭。',
    '喜欢你，就是想把所有好吃的好玩的都和你分享。',
    '和你约会的每一秒，都是我偷偷藏起来的小幸福。',
    '不是因为饿才想和你吃饭，是因为想见你才找的借口。',
    '希望这顿饭，能成为我们故事的又一个小小篇章。',
    '世界上最浪漫的事，就是和你一起浪费时间。',
];

// 随机获取一条浪漫邀请语
export function getRandomQuote() {
    return romanticQuotes[Math.floor(Math.random() * romanticQuotes.length)];
}

// 随机生成借口
export function generateRandomExcuse() {
    const { openers, reasons, events, closers } = excuseTemplates;
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    return `${pick(openers)}${pick(reasons)}${pick(events)}，${pick(closers)}`;
}