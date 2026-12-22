/**
 * Default dictionary vocabulary for the HireSynapse workbench.
 *
 * Cities use the smallest useful recruiting region (city / province / state / country).
 * Schools cover all domestic 211/985 universities plus overseas QS 2027 top-300 universities.
 * Companies cover notable China/US internet, embodied AI, autonomous driving and LLM companies.
 * Each entry carries common aliases for matching.
 */

const CITY_ENTRIES = [
  [
    "北京",
    "北京市",
    "Beijing",
    "京",
    "帝都"
  ],
  [
    "上海",
    "上海市",
    "Shanghai",
    "沪",
    "魔都"
  ],
  [
    "杭州",
    "杭州市",
    "Hangzhou",
    "杭",
    "余杭"
  ],
  [
    "深圳",
    "深圳市",
    "Shenzhen",
    "鹏城"
  ],
  [
    "成都",
    "成都市",
    "Chengdu",
    "蓉城"
  ],
  [
    "广州",
    "广州市",
    "Guangzhou",
    "羊城",
    "穗"
  ],
  [
    "苏州",
    "苏州市",
    "Suzhou",
    "姑苏"
  ],
  [
    "南京",
    "南京市",
    "Nanjing",
    "宁",
    "金陵"
  ],
  [
    "香港",
    "香港特别行政区",
    "Hong Kong",
    "HK",
    "港",
    "九龙",
    "新界"
  ],
  [
    "台湾",
    "台湾省",
    "Taiwan",
    "台北",
    "高雄",
    "台中",
    "新竹",
    "桃园",
    "台南",
    "新北"
  ],
  [
    "澳门",
    "澳门特别行政区",
    "Macau",
    "Macao",
    "澳門"
  ],
  [
    "天津",
    "天津市",
    "Tianjin",
    "津"
  ],
  [
    "重庆",
    "重庆市",
    "Chongqing",
    "渝"
  ],
  [
    "河北",
    "河北省",
    "Hebei",
    "石家庄",
    "保定",
    "唐山"
  ],
  [
    "山西",
    "山西省",
    "Shanxi",
    "太原",
    "大同",
    "临汾"
  ],
  [
    "内蒙古",
    "内蒙古自治区",
    "Inner Mongolia",
    "呼和浩特",
    "包头",
    "鄂尔多斯"
  ],
  [
    "辽宁",
    "辽宁省",
    "Liaoning",
    "沈阳",
    "大连",
    "鞍山"
  ],
  [
    "吉林",
    "吉林省",
    "Jilin",
    "长春",
    "吉林市",
    "延边"
  ],
  [
    "黑龙江",
    "黑龙江省",
    "Heilongjiang",
    "哈尔滨",
    "大庆",
    "齐齐哈尔"
  ],
  [
    "江苏",
    "江苏省",
    "Jiangsu",
    "无锡",
    "常州",
    "南通",
    "徐州"
  ],
  [
    "浙江",
    "浙江省",
    "Zhejiang",
    "宁波",
    "温州",
    "嘉兴",
    "绍兴"
  ],
  [
    "安徽",
    "安徽省",
    "Anhui",
    "合肥",
    "芜湖",
    "蚌埠"
  ],
  [
    "福建",
    "福建省",
    "Fujian",
    "福州",
    "厦门",
    "泉州",
    "漳州"
  ],
  [
    "江西",
    "江西省",
    "Jiangxi",
    "南昌",
    "赣州",
    "九江"
  ],
  [
    "山东",
    "山东省",
    "Shandong",
    "济南",
    "青岛",
    "烟台",
    "潍坊"
  ],
  [
    "河南",
    "河南省",
    "Henan",
    "郑州",
    "洛阳",
    "开封"
  ],
  [
    "湖北",
    "湖北省",
    "Hubei",
    "武汉",
    "宜昌",
    "襄阳"
  ],
  [
    "湖南",
    "湖南省",
    "Hunan",
    "长沙",
    "株洲",
    "湘潭"
  ],
  [
    "广东",
    "广东省",
    "Guangdong",
    "佛山",
    "东莞",
    "珠海",
    "中山"
  ],
  [
    "广西",
    "广西壮族自治区",
    "Guangxi",
    "南宁",
    "桂林",
    "柳州"
  ],
  [
    "海南",
    "海南省",
    "Hainan",
    "海口",
    "三亚",
    "儋州"
  ],
  [
    "四川",
    "四川省",
    "Sichuan",
    "绵阳",
    "德阳",
    "宜宾",
    "泸州"
  ],
  [
    "贵州",
    "贵州省",
    "Guizhou",
    "贵阳",
    "遵义",
    "六盘水"
  ],
  [
    "云南",
    "云南省",
    "Yunnan",
    "昆明",
    "大理",
    "丽江"
  ],
  [
    "西藏",
    "西藏自治区",
    "Tibet",
    "拉萨",
    "日喀则",
    "林芝"
  ],
  [
    "陕西",
    "陕西省",
    "Shaanxi",
    "西安",
    "咸阳",
    "宝鸡"
  ],
  [
    "甘肃",
    "甘肃省",
    "Gansu",
    "兰州",
    "天水",
    "酒泉"
  ],
  [
    "青海",
    "青海省",
    "Qinghai",
    "西宁",
    "海东"
  ],
  [
    "宁夏",
    "宁夏回族自治区",
    "Ningxia",
    "银川",
    "石嘴山",
    "吴忠"
  ],
  [
    "新疆",
    "新疆维吾尔自治区",
    "Xinjiang",
    "乌鲁木齐",
    "克拉玛依",
    "喀什"
  ],
  [
    "西雅图",
    "Seattle",
    "Bellevue",
    "Redmond",
    "贝尔维尤",
    "雷德蒙德"
  ],
  [
    "纽约",
    "New York",
    "NYC",
    "纽约州",
    "纽约市",
    "曼哈顿",
    "NY",
    "Manhattan",
    "Brooklyn",
    "Queens"
  ],
  [
    "湾区",
    "Bay Area",
    "旧金山湾区",
    "硅谷",
    "San Francisco",
    "旧金山",
    "圣何塞",
    "Palo Alto",
    "帕洛阿尔托",
    "Mountain View",
    "山景城",
    "Sunnyvale",
    "森尼韦尔",
    "Cupertino",
    "库比蒂诺",
    "Menlo Park",
    "门洛帕克",
    "Redwood City",
    "红木城",
    "Oakland",
    "奥克兰",
    "Berkeley",
    "伯克利",
    "Fremont",
    "弗里蒙特",
    "Santa Clara",
    "圣克拉拉",
    "San Mateo",
    "圣马特奥",
    "SF",
    "Silicon Valley"
  ],
  [
    "芝加哥",
    "Chicago",
    "芝加哥市",
    "库克县"
  ],
  [
    "洛杉矶",
    "Los Angeles",
    "LA",
    "尔湾",
    "Irvine",
    "圣莫尼卡",
    "Santa Monica",
    "帕萨迪纳",
    "Pasadena",
    "长滩",
    "Long Beach",
    "橙县",
    "Orange County"
  ],
  [
    "阿拉巴马",
    "Alabama",
    "AL",
    "阿拉巴马州",
    "蒙哥马利",
    "亨茨维尔"
  ],
  [
    "阿拉斯加",
    "Alaska",
    "AK",
    "阿拉斯加州",
    "安克雷奇",
    "费尔班克斯"
  ],
  [
    "亚利桑那",
    "Arizona",
    "AZ",
    "亚利桑那州",
    "凤凰城",
    "坦佩",
    "图森",
    "Phoenix",
    "Tempe",
    "Tucson"
  ],
  [
    "阿肯色",
    "Arkansas",
    "AR",
    "阿肯色州",
    "小石城",
    "本顿维尔"
  ],
  [
    "加利福尼亚",
    "California",
    "CA",
    "加州",
    "加利福尼亚州",
    "圣地亚哥",
    "San Diego",
    "Sacramento"
  ],
  [
    "科罗拉多",
    "Colorado",
    "CO",
    "科罗拉多州",
    "丹佛",
    "博尔德",
    "Denver",
    "Boulder"
  ],
  [
    "康涅狄格",
    "Connecticut",
    "CT",
    "康涅狄格州",
    "哈特福德",
    "斯坦福德"
  ],
  [
    "特拉华",
    "Delaware",
    "DE",
    "特拉华州",
    "威尔明顿"
  ],
  [
    "佛罗里达",
    "Florida",
    "FL",
    "佛罗里达州",
    "迈阿密",
    "奥兰多",
    "坦帕",
    "Miami",
    "Orlando",
    "Tampa"
  ],
  [
    "佐治亚",
    "Georgia",
    "GA",
    "佐治亚州",
    "亚特兰大",
    "萨凡纳",
    "Atlanta"
  ],
  [
    "夏威夷",
    "Hawaii",
    "HI",
    "夏威夷州",
    "檀香山"
  ],
  [
    "爱达荷",
    "Idaho",
    "ID",
    "爱达荷州",
    "博伊西"
  ],
  [
    "伊利诺伊",
    "Illinois",
    "IL",
    "伊利诺伊州",
    "厄巴纳",
    "香槟",
    "埃文斯顿",
    "Urbana",
    "Champaign",
    "Evanston"
  ],
  [
    "印第安纳",
    "Indiana",
    "IN",
    "印第安纳州",
    "印第安纳波利斯",
    "布卢明顿"
  ],
  [
    "艾奥瓦",
    "Iowa",
    "IA",
    "艾奥瓦州",
    "得梅因",
    "艾姆斯"
  ],
  [
    "堪萨斯",
    "Kansas",
    "KS",
    "堪萨斯州",
    "威奇托"
  ],
  [
    "肯塔基",
    "Kentucky",
    "KY",
    "肯塔基州",
    "路易维尔",
    "列克星敦"
  ],
  [
    "路易斯安那",
    "Louisiana",
    "新奥尔良",
    "巴吞鲁日"
  ],
  [
    "缅因",
    "Maine",
    "ME",
    "缅因州",
    "班戈"
  ],
  [
    "马里兰",
    "Maryland",
    "MD",
    "马里兰州",
    "巴尔的摩",
    "贝塞斯达",
    "罗克维尔",
    "Baltimore",
    "Bethesda"
  ],
  [
    "马萨诸塞",
    "Massachusetts",
    "MA",
    "麻省",
    "马萨诸塞州",
    "波士顿",
    "剑桥市",
    "Boston"
  ],
  [
    "密歇根",
    "Michigan",
    "MI",
    "密歇根州",
    "底特律",
    "安娜堡",
    "Detroit",
    "Ann Arbor"
  ],
  [
    "明尼苏达",
    "Minnesota",
    "MN",
    "明尼苏达州",
    "明尼阿波利斯",
    "圣保罗",
    "Minneapolis",
    "Saint Paul"
  ],
  [
    "密西西比",
    "Mississippi",
    "MS",
    "密西西比州",
    "杰克逊"
  ],
  [
    "密苏里",
    "Missouri",
    "MO",
    "密苏里州",
    "圣路易斯",
    "堪萨斯城"
  ],
  [
    "蒙大拿",
    "Montana",
    "MT",
    "蒙大拿州",
    "比灵斯"
  ],
  [
    "内布拉斯加",
    "Nebraska",
    "NE",
    "内布拉斯加州",
    "奥马哈",
    "林肯"
  ],
  [
    "内华达",
    "Nevada",
    "NV",
    "内华达州",
    "拉斯维加斯",
    "里诺"
  ],
  [
    "新罕布什尔",
    "New Hampshire",
    "NH",
    "新罕布什尔州",
    "康科德"
  ],
  [
    "新泽西",
    "New Jersey",
    "NJ",
    "新泽西州",
    "泽西城",
    "纽瓦克",
    "普林斯顿",
    "Jersey City",
    "Newark",
    "Princeton"
  ],
  [
    "新墨西哥",
    "New Mexico",
    "NM",
    "新墨西哥州",
    "阿尔伯克基",
    "圣菲"
  ],
  [
    "北卡罗来纳",
    "North Carolina",
    "NC",
    "北卡罗来纳州",
    "罗利",
    "达勒姆",
    "夏洛特",
    "Raleigh",
    "Durham",
    "Charlotte"
  ],
  [
    "北达科他",
    "North Dakota",
    "ND",
    "北达科他州",
    "法戈",
    "俾斯麦"
  ],
  [
    "俄亥俄",
    "Ohio",
    "OH",
    "俄亥俄州",
    "哥伦布",
    "克利夫兰",
    "辛辛那提",
    "Columbus",
    "Cleveland",
    "Cincinnati"
  ],
  [
    "俄克拉何马",
    "Oklahoma",
    "OK",
    "俄克拉何马州",
    "俄克拉何马城",
    "塔尔萨"
  ],
  [
    "俄勒冈",
    "Oregon",
    "OR",
    "俄勒冈州",
    "波特兰",
    "尤金",
    "Portland",
    "Eugene"
  ],
  [
    "宾夕法尼亚",
    "Pennsylvania",
    "PA",
    "宾州",
    "宾夕法尼亚州",
    "费城",
    "匹兹堡",
    "Philadelphia",
    "Pittsburgh"
  ],
  [
    "罗得岛",
    "Rhode Island",
    "RI",
    "罗得岛州",
    "普罗维登斯"
  ],
  [
    "南卡罗来纳",
    "South Carolina",
    "SC",
    "南卡罗来纳州",
    "查尔斯顿",
    "哥伦比亚"
  ],
  [
    "南达科他",
    "South Dakota",
    "SD",
    "南达科他州",
    "苏福尔斯"
  ],
  [
    "田纳西",
    "Tennessee",
    "TN",
    "田纳西州",
    "纳什维尔",
    "孟菲斯",
    "Nashville",
    "Memphis"
  ],
  [
    "得克萨斯",
    "Texas",
    "TX",
    "得州",
    "得克萨斯州",
    "奥斯汀",
    "达拉斯",
    "Austin",
    "Dallas",
    "Houston"
  ],
  [
    "犹他",
    "Utah",
    "UT",
    "犹他州",
    "盐湖城",
    "普罗沃",
    "Salt Lake City",
    "Provo"
  ],
  [
    "佛蒙特",
    "Vermont",
    "VT",
    "佛蒙特州",
    "伯灵顿"
  ],
  [
    "弗吉尼亚",
    "Virginia",
    "VA",
    "弗吉尼亚州",
    "里士满",
    "阿灵顿",
    "费尔法克斯",
    "Richmond",
    "Arlington"
  ],
  [
    "华盛顿",
    "Washington",
    "WA",
    "华盛顿州",
    "华盛顿特区",
    "Washington DC",
    "Spokane",
    "Tacoma"
  ],
  [
    "西弗吉尼亚",
    "West Virginia",
    "WV",
    "西弗吉尼亚州",
    "摩根敦"
  ],
  [
    "威斯康星",
    "Wisconsin",
    "WI",
    "威斯康星州",
    "麦迪逊",
    "密尔沃基",
    "Madison",
    "Milwaukee"
  ],
  [
    "怀俄明",
    "Wyoming",
    "WY",
    "怀俄明州",
    "夏延",
    "杰克逊霍尔"
  ],
  [
    "日本",
    "Japan",
    "日本国",
    "大阪",
    "京都",
    "名古屋",
    "Osaka",
    "Kyoto",
    "Nagoya"
  ],
  [
    "英国",
    "UK",
    "United Kingdom",
    "Britain",
    "大不列颠",
    "曼彻斯特",
    "Manchester",
    "Cambridge",
    "Oxford",
    "Edinburgh"
  ],
  [
    "法国",
    "France",
    "法兰西",
    "里昂",
    "马赛",
    "图卢兹",
    "Lyon",
    "Marseille",
    "Toulouse"
  ],
  [
    "德国",
    "Germany",
    "Deutschland",
    "德意志",
    "慕尼黑",
    "汉堡",
    "Munich",
    "Hamburg",
    "Frankfurt"
  ],
  [
    "荷兰",
    "Netherlands",
    "Holland",
    "尼德兰",
    "阿姆斯特丹",
    "鹿特丹",
    "Amsterdam",
    "Rotterdam"
  ],
  [
    "瑞士",
    "Switzerland",
    "Swiss",
    "苏黎世",
    "日内瓦",
    "洛桑",
    "Zurich",
    "Geneva",
    "Lausanne"
  ],
  [
    "瑞典",
    "Sweden",
    "斯德哥尔摩",
    "哥德堡",
    "马尔默",
    "Stockholm",
    "Gothenburg"
  ],
  [
    "挪威",
    "Norway",
    "奥斯陆",
    "卑尔根",
    "特隆赫姆",
    "Oslo",
    "Bergen"
  ],
  [
    "丹麦",
    "Denmark",
    "哥本哈根",
    "奥胡斯",
    "欧登塞",
    "Copenhagen",
    "Aarhus"
  ],
  [
    "芬兰",
    "Finland",
    "赫尔辛基",
    "埃斯波",
    "坦佩雷",
    "Helsinki",
    "Espoo"
  ],
  [
    "爱尔兰",
    "Ireland",
    "爱尔兰共和国",
    "都柏林",
    "科克",
    "高威",
    "Dublin",
    "Cork",
    "Galway"
  ],
  [
    "意大利",
    "Italy",
    "Italia",
    "罗马",
    "米兰",
    "都灵",
    "Rome",
    "Milan",
    "Turin"
  ],
  [
    "西班牙",
    "Spain",
    "España",
    "马德里",
    "巴塞罗那",
    "瓦伦西亚",
    "Madrid",
    "Barcelona",
    "Valencia"
  ],
  [
    "葡萄牙",
    "Portugal",
    "里斯本",
    "波尔图",
    "科英布拉",
    "Lisbon",
    "Porto"
  ],
  [
    "比利时",
    "Belgium",
    "布鲁塞尔",
    "安特卫普",
    "根特",
    "Brussels",
    "Antwerp"
  ],
  [
    "奥地利",
    "Austria",
    "维也纳",
    "格拉茨",
    "林茨",
    "Vienna",
    "Graz"
  ],
  [
    "波兰",
    "Poland",
    "华沙",
    "克拉科夫",
    "弗罗茨瓦夫",
    "Warsaw",
    "Krakow"
  ],
  [
    "捷克",
    "Czechia",
    "Czech Republic",
    "布拉格",
    "布尔诺",
    "Prague",
    "Brno"
  ],
  [
    "匈牙利",
    "Hungary",
    "布达佩斯",
    "德布勒森",
    "Budapest"
  ],
  [
    "俄罗斯",
    "Russia",
    "俄罗斯联邦",
    "莫斯科",
    "圣彼得堡",
    "新西伯利亚",
    "Moscow",
    "Saint Petersburg"
  ],
  [
    "卢森堡",
    "Luxembourg",
    "卢森堡市"
  ],
  [
    "希腊",
    "Greece",
    "雅典",
    "塞萨洛尼基",
    "Athens"
  ],
  [
    "爱沙尼亚",
    "Estonia",
    "塔林",
    "塔尔图",
    "Tallinn",
    "Tartu"
  ],
  [
    "韩国",
    "South Korea",
    "Korea",
    "首尔",
    "釜山",
    "仁川",
    "Seoul",
    "Busan",
    "Incheon"
  ],
  [
    "新加坡",
    "Singapore",
    "新加坡共和国",
    "狮城"
  ],
  [
    "印度",
    "India",
    "班加罗尔",
    "孟买",
    "新德里",
    "海得拉巴",
    "Bangalore",
    "Bengaluru",
    "Mumbai",
    "Delhi",
    "Hyderabad"
  ],
  [
    "以色列",
    "Israel",
    "特拉维夫",
    "耶路撒冷",
    "海法",
    "Tel Aviv",
    "Jerusalem",
    "Haifa"
  ],
  [
    "阿联酋",
    "UAE",
    "United Arab Emirates",
    "阿拉伯联合酋长国",
    "迪拜",
    "阿布扎比",
    "Dubai",
    "Abu Dhabi"
  ],
  [
    "沙特阿拉伯",
    "Saudi Arabia",
    "沙特",
    "利雅得",
    "吉达",
    "Riyadh",
    "Jeddah"
  ],
  [
    "卡塔尔",
    "Qatar",
    "多哈",
    "Doha"
  ],
  [
    "马来西亚",
    "Malaysia",
    "吉隆坡",
    "槟城",
    "新山",
    "Kuala Lumpur",
    "Penang",
    "Johor Bahru"
  ],
  [
    "泰国",
    "Thailand",
    "曼谷",
    "清迈",
    "普吉",
    "Bangkok",
    "Chiang Mai"
  ],
  [
    "越南",
    "Vietnam",
    "河内",
    "胡志明市",
    "岘港",
    "Hanoi",
    "Ho Chi Minh City",
    "Da Nang"
  ],
  [
    "印度尼西亚",
    "Indonesia",
    "雅加达",
    "泗水",
    "万隆",
    "Jakarta",
    "Surabaya",
    "Bandung"
  ],
  [
    "菲律宾",
    "Philippines",
    "马尼拉",
    "宿务",
    "达沃",
    "Manila",
    "Cebu",
    "Davao"
  ],
  [
    "土耳其",
    "Turkey",
    "Türkiye",
    "伊斯坦布尔",
    "安卡拉",
    "伊兹密尔",
    "Istanbul",
    "Ankara",
    "Izmir"
  ],
  [
    "东京",
    "Tokyo",
    "東京都",
    "东京都",
    "涩谷",
    "新宿"
  ],
  [
    "伦敦",
    "London",
    "大伦敦",
    "伦敦市",
    "金融城"
  ],
  [
    "巴黎",
    "Paris",
    "大巴黎",
    "巴黎市",
    "法兰西岛"
  ],
  [
    "柏林",
    "Berlin",
    "柏林市"
  ]
];
const SCHOOL_ENTRIES = [
  [
    "北京大学",
    "北大",
    "PKU",
    "北京大学医学部",
    "Beijing University"
  ],
  [
    "清华大学",
    "清华",
    "THU",
    "清华大学深圳国际研究生院"
  ],
  [
    "中国人民大学",
    "人大",
    "RUC"
  ],
  [
    "北京航空航天大学",
    "北航",
    "BUAA"
  ],
  [
    "北京理工大学",
    "北理工",
    "BIT"
  ],
  [
    "北京师范大学",
    "北师大",
    "BNU"
  ],
  [
    "中国农业大学",
    "中国农大",
    "CAU"
  ],
  [
    "中央民族大学",
    "中央民大",
    "MUC"
  ],
  [
    "北京交通大学",
    "北交大",
    "BJTU"
  ],
  [
    "北京工业大学",
    "北工大",
    "BJUT"
  ],
  [
    "北京科技大学",
    "北科大",
    "USTB"
  ],
  [
    "北京化工大学",
    "北化",
    "BUCT"
  ],
  [
    "北京邮电大学",
    "北邮",
    "BUPT"
  ],
  [
    "北京林业大学",
    "北林",
    "BJFU"
  ],
  [
    "北京中医药大学",
    "北中医",
    "BUCM"
  ],
  [
    "北京外国语大学",
    "北外",
    "BFSU"
  ],
  [
    "中国传媒大学",
    "中传",
    "CUC"
  ],
  [
    "中央财经大学",
    "央财",
    "CUFE"
  ],
  [
    "对外经济贸易大学",
    "贸大",
    "UIBE"
  ],
  [
    "北京体育大学",
    "北体",
    "BSU"
  ],
  [
    "中央音乐学院",
    "央音",
    "CCOM"
  ],
  [
    "中国政法大学",
    "法大",
    "CUPL"
  ],
  [
    "华北电力大学",
    "华电",
    "NCEPU"
  ],
  [
    "中国矿业大学（北京）",
    "矿大北京",
    "中国矿大北京",
    "CUMTB"
  ],
  [
    "中国石油大学（北京）",
    "石大北京",
    "石油大学北京",
    "CUPB"
  ],
  [
    "中国地质大学（北京）",
    "地大北京",
    "CUGB"
  ],
  [
    "南开大学",
    "南开",
    "NKU"
  ],
  [
    "天津大学",
    "天大",
    "TJU"
  ],
  [
    "天津医科大学",
    "天医",
    "TMU"
  ],
  [
    "河北工业大学",
    "河工大",
    "HEBUT"
  ],
  [
    "太原理工大学",
    "太理",
    "TYUT"
  ],
  [
    "内蒙古大学",
    "内大",
    "IMU"
  ],
  [
    "大连理工大学",
    "大工",
    "大连理工",
    "DUT"
  ],
  [
    "东北大学",
    "东大",
    "NEU"
  ],
  [
    "辽宁大学",
    "辽大",
    "LNU"
  ],
  [
    "大连海事大学",
    "大连海事",
    "DMU"
  ],
  [
    "吉林大学",
    "吉大",
    "JLU"
  ],
  [
    "东北师范大学",
    "东北师大",
    "NENU"
  ],
  [
    "延边大学",
    "延大",
    "YBU"
  ],
  [
    "哈尔滨工业大学",
    "哈工大",
    "HIT",
    "哈工大深圳"
  ],
  [
    "哈尔滨工程大学",
    "哈工程",
    "HEU"
  ],
  [
    "东北农业大学",
    "东北农大",
    "NEAU"
  ],
  [
    "东北林业大学",
    "东北林大",
    "NEFU"
  ],
  [
    "复旦大学",
    "复旦",
    "FDU",
    "复旦医学院"
  ],
  [
    "同济大学",
    "同济",
    "TONGJI"
  ],
  [
    "上海交通大学",
    "上交",
    "上海交大",
    "SJTU",
    "上海交大医学院"
  ],
  [
    "华东师范大学",
    "华东师大",
    "ECNU"
  ],
  [
    "上海大学",
    "上大",
    "SHU"
  ],
  [
    "东华大学",
    "东华",
    "DHU"
  ],
  [
    "上海财经大学",
    "上财",
    "SUFE"
  ],
  [
    "上海外国语大学",
    "上外",
    "SISU"
  ],
  [
    "华东理工大学",
    "华理",
    "ECUST"
  ],
  [
    "海军军医大学",
    "第二军医大学",
    "海军军医",
    "SMMU"
  ],
  [
    "南京大学",
    "南大",
    "NJU"
  ],
  [
    "东南大学",
    "东南",
    "SEU"
  ],
  [
    "苏州大学",
    "苏大",
    "SUDA"
  ],
  [
    "南京航空航天大学",
    "南航",
    "NUAA"
  ],
  [
    "南京理工大学",
    "南理工",
    "NJUST"
  ],
  [
    "中国矿业大学",
    "矿大",
    "中国矿大",
    "CUMT"
  ],
  [
    "南京邮电大学",
    "南邮",
    "NJUPT"
  ],
  [
    "河海大学",
    "河海",
    "HHU"
  ],
  [
    "江南大学",
    "江南",
    "JIANGNAN"
  ],
  [
    "南京农业大学",
    "南农",
    "NJAU"
  ],
  [
    "中国药科大学",
    "药大",
    "CPU"
  ],
  [
    "南京师范大学",
    "南师大",
    "NJNU"
  ],
  [
    "浙江大学",
    "浙大",
    "ZJU"
  ],
  [
    "中国科学技术大学",
    "中科大",
    "USTC"
  ],
  [
    "安徽大学",
    "安大",
    "AHU"
  ],
  [
    "合肥工业大学",
    "合工大",
    "HFUT"
  ],
  [
    "厦门大学",
    "厦大",
    "XMU"
  ],
  [
    "福州大学",
    "福大",
    "FZU"
  ],
  [
    "南昌大学",
    "昌大",
    "NCU"
  ],
  [
    "山东大学",
    "山大",
    "SDU",
    "山东大学威海"
  ],
  [
    "中国海洋大学",
    "海大",
    "OUC"
  ],
  [
    "中国石油大学（华东）",
    "石大华东",
    "石油大学华东",
    "UPC"
  ],
  [
    "郑州大学",
    "郑大",
    "ZZU"
  ],
  [
    "武汉大学",
    "武大",
    "WHU"
  ],
  [
    "华中科技大学",
    "华科",
    "华中大",
    "HUST"
  ],
  [
    "中国地质大学（武汉）",
    "地大",
    "CUG"
  ],
  [
    "武汉理工大学",
    "武理工",
    "WUT"
  ],
  [
    "华中师范大学",
    "华中师大",
    "CCNU"
  ],
  [
    "华中农业大学",
    "华中农大",
    "HZAU"
  ],
  [
    "中南财经政法大学",
    "中南财大",
    "ZUEL"
  ],
  [
    "湖南大学",
    "湖大",
    "HNU"
  ],
  [
    "中南大学",
    "中南",
    "CSU"
  ],
  [
    "湖南师范大学",
    "湖南师大",
    "HUNNU"
  ],
  [
    "国防科技大学",
    "国防科大",
    "NUDT"
  ],
  [
    "中山大学",
    "中大",
    "SYSU"
  ],
  [
    "华南理工大学",
    "华工",
    "SCUT"
  ],
  [
    "暨南大学",
    "暨大",
    "JNU"
  ],
  [
    "华南师范大学",
    "华南师大",
    "SCNU"
  ],
  [
    "广西大学",
    "广西大",
    "GXU"
  ],
  [
    "海南大学",
    "海南大",
    "HainanU"
  ],
  [
    "重庆大学",
    "重大",
    "CQU"
  ],
  [
    "西南大学",
    "西大",
    "SWU"
  ],
  [
    "四川大学",
    "川大",
    "SCU"
  ],
  [
    "西南交通大学",
    "西南交大",
    "SWJTU"
  ],
  [
    "电子科技大学",
    "电子科大",
    "UESTC"
  ],
  [
    "四川农业大学",
    "川农",
    "SICAU"
  ],
  [
    "西南财经大学",
    "西财",
    "SWUFE"
  ],
  [
    "贵州大学",
    "贵大",
    "GZU"
  ],
  [
    "云南大学",
    "云大",
    "YNU"
  ],
  [
    "西藏大学",
    "藏大",
    "UTibet"
  ],
  [
    "西安交通大学",
    "西交",
    "西交大",
    "XJTU"
  ],
  [
    "西北工业大学",
    "西工大",
    "NPU"
  ],
  [
    "西北大学",
    "西北大",
    "NWU"
  ],
  [
    "西安电子科技大学",
    "西电",
    "XDU"
  ],
  [
    "长安大学",
    "长安",
    "CHD"
  ],
  [
    "陕西师范大学",
    "陕师大",
    "SNNU"
  ],
  [
    "西北农林科技大学",
    "西农",
    "NWAFU"
  ],
  [
    "空军军医大学",
    "第四军医大学",
    "空军军医",
    "FMMU"
  ],
  [
    "兰州大学",
    "兰大",
    "LZU"
  ],
  [
    "青海大学",
    "青大",
    "QHU"
  ],
  [
    "宁夏大学",
    "宁大",
    "NXU"
  ],
  [
    "新疆大学",
    "新大",
    "XJU"
  ],
  [
    "石河子大学",
    "石大",
    "SHZU"
  ],
  [
    "麻省理工学院",
    "Massachusetts Institute of Technology",
    "MIT"
  ],
  [
    "斯坦福大学",
    "Stanford University",
    "Stanford"
  ],
  [
    "帝国理工学院",
    "Imperial College London",
    "Imperial",
    "ICL",
    "伦敦帝国学院"
  ],
  [
    "牛津大学",
    "University of Oxford",
    "Oxford"
  ],
  [
    "哈佛大学",
    "Harvard University",
    "Harvard"
  ],
  [
    "剑桥大学",
    "University of Cambridge",
    "Cambridge"
  ],
  [
    "加州理工学院",
    "California Institute of Technology",
    "Caltech"
  ],
  [
    "苏黎世联邦理工学院",
    "ETH Zurich",
    "ETH",
    "瑞士联邦理工学院"
  ],
  [
    "伦敦大学学院",
    "University College London(UCL)",
    "UCL"
  ],
  [
    "新加坡国立大学",
    "National University of Singapore",
    "NUS"
  ],
  [
    "香港大学",
    "The University of Hong Kong",
    "HKU"
  ],
  [
    "南洋理工大学",
    "Nanyang Technological University",
    "NTU"
  ],
  [
    "宾夕法尼亚大学",
    "University of Pennsylvania",
    "宾大"
  ],
  [
    "耶鲁大学",
    "Yale University"
  ],
  [
    "康奈尔大学",
    "Cornell University",
    "康乃尔大学"
  ],
  [
    "香港中文大学",
    "Chinese University Hong Kong",
    "CUHK"
  ],
  [
    "新南威尔士大学",
    "The University of New South Wales",
    "UNSW"
  ],
  [
    "约翰霍普金斯大学",
    "Johns Hopkins University",
    "JHU"
  ],
  [
    "加州大学伯克利分校",
    "University of California, Berkeley",
    "UC Berkeley",
    "Berkeley"
  ],
  [
    "墨尔本大学",
    "University of Melbourne"
  ],
  [
    "洛桑联邦理工学院",
    "École Polytechnique Fédérale de Lausanne",
    "EPFL"
  ],
  [
    "芝加哥大学",
    "University of Chicago"
  ],
  [
    "慕尼黑工业大学",
    "Technical University of Munich",
    "TUM",
    "慕尼黑技术大学"
  ],
  [
    "普林斯顿大学",
    "Princeton University"
  ],
  [
    "悉尼大学",
    "The University of Sydney"
  ],
  [
    "澳大利亚国立大学",
    "The Australian National University"
  ],
  [
    "麦吉尔大学",
    "McGill University"
  ],
  [
    "蒙纳士大学",
    "Monash University"
  ],
  [
    "多伦多大学",
    "University of Toronto"
  ],
  [
    "香港科技大学",
    "The Hong Kong University of Science and Technology",
    "HKUST"
  ],
  [
    "巴黎文理研究大学",
    "PSL University",
    "PSL"
  ],
  [
    "爱丁堡大学",
    "The University of Edinburgh"
  ],
  [
    "伦敦国王学院",
    "King’s College London",
    "KCL"
  ],
  [
    "首尔大学",
    "Seoul National University",
    "SNU"
  ],
  [
    "东京大学",
    "The University of Tokyo",
    "UTokyo"
  ],
  [
    "曼彻斯特大学",
    "The University of Manchester"
  ],
  [
    "昆士兰大学",
    "The University of Queensland"
  ],
  [
    "延世大学",
    "Yonsei University"
  ],
  [
    "哥伦比亚大学",
    "Columbia University"
  ],
  [
    "巴黎理工学院",
    "Institut Polytechnique de Paris",
    "IP Paris"
  ],
  [
    "不列颠哥伦比亚大学",
    "University of British Columbia",
    "UBC"
  ],
  [
    "代尔夫特理工大学",
    "Delft University of Technology",
    "TU Delft"
  ],
  [
    "加州大学洛杉矶分校",
    "University of California, Los Angeles"
  ],
  [
    "香港理工大学",
    "The Hong Kong Polytechnic University",
    "PolyU"
  ],
  [
    "密歇根大学安娜堡分校",
    "University of Michigan - Ann Arbor",
    "UMich",
    "Michigan"
  ],
  [
    "高丽大学",
    "Korea University",
    "韩国大学"
  ],
  [
    "香港城市大学",
    "City University Hong Kong",
    "CityU"
  ],
  [
    "台湾大学",
    "National Taiwan University",
    "NTU Taiwan",
    "国立台湾大学"
  ],
  [
    "卡内基梅隆大学",
    "Carnegie Mellon University",
    "卡耐基梅隆大学",
    "CMU"
  ],
  [
    "马来亚大学",
    "University of Malaya",
    "UM"
  ],
  [
    "布里斯托大学",
    "University of Bristol"
  ],
  [
    "纽约大学",
    "New York University",
    "NYU"
  ],
  [
    "鲁汶大学",
    "KU Leuven"
  ],
  [
    "阿姆斯特丹大学",
    "University of Amsterdam"
  ],
  [
    "慕尼黑大学",
    "LMU Munich"
  ],
  [
    "伦敦政治经济学院",
    "London School of Economics and Political Science",
    "LSE"
  ],
  [
    "法赫德国王石油矿产大学",
    "King Fahd University of Petroleum & Minerals"
  ],
  [
    "京都大学",
    "Kyoto University"
  ],
  [
    "韩国科学技术院",
    "Korea Advanced Institute of Science and Technology",
    "KAIST",
    "韩国科学技术研究院"
  ],
  [
    "布朗大学",
    "Brown University"
  ],
  [
    "奥克兰大学",
    "The University of Auckland",
    "Auckland"
  ],
  [
    "华威大学",
    "University of Warwick"
  ],
  [
    "伯明翰大学",
    "University of Birmingham"
  ],
  [
    "杜克大学",
    "Duke University"
  ],
  [
    "隆德大学",
    "Lund University"
  ],
  [
    "得克萨斯大学奥斯汀分校",
    "The University of Texas at Austin",
    "UT Austin"
  ],
  [
    "索邦大学",
    "Sorbonne Universite"
  ],
  [
    "伊利诺伊大学香槟分校",
    "University of Illinois at Urbana-Champaign"
  ],
  [
    "都柏林圣三一学院",
    "Trinity College Dublin",
    "TCD"
  ],
  [
    "巴黎萨克雷大学",
    "Université Paris-Saclay"
  ],
  [
    "西澳大学",
    "The University of Western Australia"
  ],
  [
    "利兹大学",
    "University of Leeds"
  ],
  [
    "阿德莱德大学",
    "The University of Adelaide"
  ],
  [
    "格拉斯哥大学",
    "University of Glasgow"
  ],
  [
    "加州大学圣地亚哥分校",
    "University of California, San Diego"
  ],
  [
    "瑞典皇家理工学院",
    "KTH Royal Institute of Technology",
    "KTH"
  ],
  [
    "谢菲尔德大学",
    "The University of Sheffield"
  ],
  [
    "布宜诺斯艾利斯大学",
    "Universidad de Buenos Aires (UBA)"
  ],
  [
    "杜伦大学",
    "Durham University",
    "Durham",
    "达勒姆大学"
  ],
  [
    "海德堡大学",
    "Heidelberg University"
  ],
  [
    "悉尼科技大学",
    "University of Technology Sydney"
  ],
  [
    "米兰理工大学",
    "Politecnico di Milano",
    "Polimi"
  ],
  [
    "乌普萨拉大学",
    "Uppsala University"
  ],
  [
    "哥本哈根大学",
    "University of Copenhagen"
  ],
  [
    "宾夕法尼亚州立大学",
    "Penn State (Main campus)",
    "Penn State"
  ],
  [
    "华盛顿大学",
    "University of Washington",
    "UW"
  ],
  [
    "波士顿大学",
    "Boston University"
  ],
  [
    "大阪大学",
    "Osaka University"
  ],
  [
    "阿尔伯塔大学",
    "University of Alberta"
  ],
  [
    "诺丁汉大学",
    "University of Nottingham"
  ],
  [
    "东京科学大学",
    "Institute of Science Tokyo",
    "Science Tokyo"
  ],
  [
    "苏黎世大学",
    "University of Zurich"
  ],
  [
    "柏林自由大学",
    "Free University of Berlin"
  ],
  [
    "都柏林大学",
    "University College Dublin"
  ],
  [
    "普渡大学西拉法叶分校",
    "Purdue University",
    "Purdue"
  ],
  [
    "伦敦玛丽女王大学",
    "Queen Mary University of London"
  ],
  [
    "亚琛工业大学",
    "RWTH Aachen University",
    "RWTH Aachen"
  ],
  [
    "丹麦技术大学",
    "Technical University of Denmark",
    "DTU"
  ],
  [
    "浦项科技大学",
    "Pohang University of Science and Technology",
    "POSTECH"
  ],
  [
    "沙特国王大学",
    "King Saud University"
  ],
  [
    "成均馆大学",
    "Sungkyunkwan University",
    "SKKU"
  ],
  [
    "卡塔尔大学",
    "Qatar University"
  ],
  [
    "卡尔斯鲁厄理工学院",
    "Karlsruhe Institute of Technology",
    "KIT"
  ],
  [
    "罗马大学",
    "Sapienza University of Rome",
    "Sapienza"
  ],
  [
    "南安普顿大学",
    "University of Southampton"
  ],
  [
    "滑铁卢大学",
    "University of Waterloo",
    "Waterloo"
  ],
  [
    "乌特勒支大学",
    "Utrecht University",
    "Utrecht"
  ],
  [
    "圣安德鲁斯大学",
    "University of St Andrews"
  ],
  [
    "罗蒙诺索夫莫斯科国立大学",
    "Lomonosov Moscow State University",
    "莫斯科大学"
  ],
  [
    "印度理工学院德里",
    "Indian Institute of Technology Delhi",
    "IIT Delhi"
  ],
  [
    "莱顿大学",
    "Leiden University"
  ],
  [
    "智利天主教大学",
    "Pontifical Catholic University of Chile"
  ],
  [
    "墨尔本皇家理工大学",
    "RMIT University",
    "RMIT"
  ],
  [
    "莱斯大学",
    "Rice University"
  ],
  [
    "博洛尼亚大学",
    "Alma Mater Studiorum - University of Bologna"
  ],
  [
    "赫尔辛基大学",
    "University of Helsinki"
  ],
  [
    "巴斯大学",
    "University of Bath"
  ],
  [
    "麦考瑞大学",
    "Macquarie University"
  ],
  [
    "阿尔托大学",
    "Aalto University",
    "Aalto"
  ],
  [
    "奥胡斯大学",
    "Aarhus University"
  ],
  [
    "马来西亚理科大学",
    "Universiti Sains Malaysia",
    "USM"
  ],
  [
    "马来西亚国民大学",
    "Universiti Kebangsaan Malaysia",
    "UKM"
  ],
  [
    "奥斯陆大学",
    "University of Oslo"
  ],
  [
    "威斯康星大学麦迪逊分校",
    "University of Wisconsin - Madison",
    "UW-Madison"
  ],
  [
    "圣保罗大学",
    "Universidade de São Paulo"
  ],
  [
    "印度理工学院孟买校区",
    "Indian Institute of Technology Bombay",
    "IIT Bombay"
  ],
  [
    "埃克塞特大学",
    "University of Exeter"
  ],
  [
    "加州大学戴维斯分校",
    "University of California, Davis"
  ],
  [
    "马来西亚博特拉大学",
    "Universiti Putra Malaysia"
  ],
  [
    "利物浦大学",
    "University of Liverpool"
  ],
  [
    "柏林洪堡大学",
    "Humboldt University of Berlin"
  ],
  [
    "维也纳大学",
    "University of Vienna"
  ],
  [
    "韦仕敦大学",
    "Western University",
    "Western"
  ],
  [
    "佐治亚理工学院",
    "Georgia Institute of Technology",
    "Georgia Tech"
  ],
  [
    "台湾清华大学",
    "National Tsing Hua University",
    "NTHU",
    "National Tsing Hua",
    "国立清华大学"
  ],
  [
    "墨西哥国立自治大学",
    "National Autonomous University of Mexico"
  ],
  [
    "哈利法大学",
    "Khalifa University"
  ],
  [
    "鹿特丹伊拉斯姆斯大学",
    "Erasmus University Rotterdam"
  ],
  [
    "纽卡斯尔大学",
    "Newcastle University"
  ],
  [
    "根特大学",
    "Ghent University"
  ],
  [
    "巴塞尔大学",
    "University of Basel"
  ],
  [
    "埃因霍温科技大学",
    "Eindhoven University of Technology"
  ],
  [
    "南加州大学",
    "University of Southern California"
  ],
  [
    "瓦赫宁根大学与研究院",
    "Wageningen University & Research"
  ],
  [
    "汉阳大学",
    "Hanyang University"
  ],
  [
    "名古屋大学",
    "Nagoya University"
  ],
  [
    "格罗宁根大学",
    "University of Groningen"
  ],
  [
    "马来西亚工艺大学",
    "Universiti Teknologi Malaysia"
  ],
  [
    "北卡罗来纳大学教堂山分校",
    "University of North Carolina at Chapel Hill",
    "UNC"
  ],
  [
    "柏林工业大学",
    "Technical University of Berlin",
    "TU Berlin"
  ],
  [
    "约克大学",
    "University of York"
  ],
  [
    "圣路易斯华盛顿大学",
    "Washington University in St Louis",
    "WashU"
  ],
  [
    "蒙特利尔大学",
    "Université de Montréal"
  ],
  [
    "兰开斯特大学",
    "Lancaster University"
  ],
  [
    "巴塞罗那大学",
    "Universitat de Barcelona"
  ],
  [
    "斯德哥尔摩大学",
    "Stockholm University"
  ],
  [
    "日内瓦大学",
    "University of Geneva"
  ],
  [
    "德州农工大学",
    "Texas A&M University",
    "TAMU"
  ],
  [
    "印度马德拉斯技术学院",
    "Indian Institute of Technology Madras",
    "IIT Madras"
  ],
  [
    "九州大学",
    "Kyushu University"
  ],
  [
    "亚利桑那州立大学",
    "Arizona State University"
  ],
  [
    "加州大学圣塔芭芭拉分校",
    "University of California, Santa Barbara",
    "UCSB"
  ],
  [
    "查尔姆斯理工大学",
    "Chalmers University of Technology"
  ],
  [
    "麦克马斯特大学",
    "McMaster University"
  ],
  [
    "贝尔法斯特女王大学",
    "Queen’s University Belfast",
    "QUB"
  ],
  [
    "阳明交通大学",
    "National Yang Ming Chiao Tung University",
    "NYCU",
    "国立阳明大学"
  ],
  [
    "阿尔-法拉比国立大学",
    "Al-Farabi Kazakh National University",
    "Al-Farabi"
  ],
  [
    "卡迪夫大学",
    "Cardiff University"
  ],
  [
    "北海道大学",
    "Hokkaido University"
  ],
  [
    "女王大学",
    "Queen's University at Kingston",
    "Queen's University"
  ],
  [
    "密歇根州立大学",
    "Michigan State University",
    "MSU"
  ],
  [
    "埃默里大学",
    "Emory University"
  ],
  [
    "开普敦大学",
    "University of Cape Town"
  ],
  [
    "智利大学",
    "Universidad de Chile"
  ],
  [
    "德累斯顿工业大学",
    "Technische Universität Dresden",
    "TU Dresden"
  ],
  [
    "阿姆斯特丹自由大学",
    "Vrije Universiteit Amsterdam",
    "VU Amsterdam"
  ],
  [
    "蒙特雷理工学院",
    "Tecnologico de Monterrey",
    "Tec de Monterrey"
  ],
  [
    "科廷大学",
    "Curtin University"
  ],
  [
    "成功大学",
    "National Cheng Kung University",
    "NCKU",
    "国立成功大学"
  ],
  [
    "维也纳工业大学",
    "Technische Universität Wien",
    "TU Wien"
  ],
  [
    "伯尔尼大学",
    "University of Bern"
  ],
  [
    "印度尼西亚大学",
    "University of Indonesia"
  ],
  [
    "卧龙岗大学",
    "University of Wollongong",
    "UOW"
  ],
  [
    "法语鲁汶大学",
    "Université Catholique de Louvain",
    "UCLouvain"
  ],
  [
    "雷丁大学",
    "University of Reading"
  ],
  [
    "奥塔哥大学",
    "University of Otago"
  ],
  [
    "马德里康普顿斯大学",
    "Complutense University of Madrid"
  ],
  [
    "阿卜杜勒阿齐兹国王大学",
    "King Abdulaziz University",
    "KAU"
  ],
  [
    "俄亥俄州立大学",
    "The Ohio State University",
    "OSU"
  ],
  [
    "早稻田大学",
    "Waseda University"
  ],
  [
    "拉夫堡大学",
    "Loughborough University"
  ],
  [
    "帕多瓦大学",
    "Università di Padova"
  ],
  [
    "印度理工学院卡拉格普尔分校",
    "Indian Institute of Technology Kharagpur",
    "IIT Kharagpur"
  ],
  [
    "加查马达大学",
    "Gadjah Mada University"
  ],
  [
    "都灵理工大学",
    "Politecnico di Torino",
    "PoliTo"
  ],
  [
    "特拉维夫大学",
    "Tel Aviv University"
  ],
  [
    "波恩大学",
    "Rheinische Friedrich-Wilhelms-Universität Bonn",
    "University of Bonn"
  ],
  [
    "汉堡大学",
    "Universität Hamburg"
  ],
  [
    "巴塞罗那自治大学",
    "Autonomous University of Barcelona",
    "UAB"
  ],
  [
    "朱拉隆功大学",
    "Chulalongkorn University"
  ],
  [
    "庆应义塾大学",
    "Keio University"
  ],
  [
    "哈马德·本·哈利法大学",
    "Hamad Bin Khalifa University",
    "HBKU"
  ],
  [
    "梅西大学",
    "Massey University"
  ],
  [
    "香港浸会大学",
    "Hong Kong Baptist University"
  ],
  [
    "阿联酋大学",
    "United Arab Emirates University"
  ],
  [
    "埃尔朗根-纽伦堡大学",
    "University of Erlangen-Nuremberg"
  ],
  [
    "耶路撒冷希伯来大学",
    "The Hebrew University of Jerusalem"
  ],
  [
    "科克大学",
    "University College Cork"
  ],
  [
    "印度科学研究所",
    "Indian Institute of Science",
    "IISc"
  ],
  [
    "印度理工学院坎普尔",
    "Indian Institute of Technology Kanpur",
    "IIT Kanpur"
  ],
  [
    "贝鲁特美国大学",
    "American University of Beirut",
    "AUB"
  ],
  [
    "特温特大学",
    "University of Twente"
  ],
  [
    "哥德堡大学",
    "University of Gothenburg"
  ],
  [
    "马德里自治大学",
    "Autonomous University of Madrid"
  ],
  [
    "迪肯大学",
    "Deakin University"
  ],
  [
    "佛罗里达大学",
    "University of Florida"
  ],
  [
    "渥太华大学",
    "University of Ottawa"
  ],
  [
    "斯特拉斯克莱德大学",
    "University of Strathclyde",
    "Strathclyde"
  ],
  [
    "图宾根大学",
    "Eberhard Karls Universität Tübingen",
    "Tübingen"
  ],
  [
    "格里菲斯大学",
    "Griffith University"
  ],
  [
    "安第斯大学",
    "Universidad de los Andes",
    "Uniandes"
  ],
  [
    "洛桑大学",
    "University of Lausanne"
  ],
  [
    "里昂高等师范学校",
    "Ecole Normale Superieure - Lyon",
    "ENS Lyon"
  ],
  [
    "里斯本大学",
    "University of Lisbon"
  ],
  [
    "中欧大学",
    "Central European University"
  ],
  [
    "昆士兰科技大学",
    "Queensland University of Technology"
  ],
  [
    "拉筹伯大学",
    "La Trobe University"
  ],
  [
    "惠灵顿维多利亚大学",
    "Victoria University of Wellington"
  ],
  [
    "澳大利亚纽卡斯尔大学",
    "The University of Newcastle, Australia"
  ],
  [
    "弗莱堡大学",
    "Albert-Ludwigs-Universitaet Freiburg"
  ],
  [
    "巴黎第一大学",
    "Panthéon-Sorbonne University – Paris 1",
    "Paris 1"
  ],
  [
    "萨里大学",
    "University of Surrey"
  ],
  [
    "布鲁塞尔自由大学",
    "Universite libre de Bruxelles",
    "ULB"
  ],
  [
    "卡尔加里大学",
    "University of Calgary"
  ],
  [
    "达姆施塔特工业大学",
    "Technical University Darmstadt",
    "TU Darmstadt"
  ],
  [
    "罗彻斯特大学",
    "University of Rochester"
  ],
  [
    "加州大学欧文分校",
    "University of California, Irvine",
    "UC Irvine"
  ],
  [
    "马里兰大学帕克分校",
    "University of Maryland, College Park",
    "UMD"
  ],
  [
    "马斯特里赫特大学",
    "Maastricht University"
  ],
  [
    "明尼苏达大学双城分校",
    "University of Minnesota",
    "UMN"
  ],
  [
    "波尔图大学",
    "University of Porto"
  ],
  [
    "坎特伯雷大学",
    "University of Canterbury"
  ],
  [
    "沙迦美国大学",
    "American University of Sharjah"
  ],
  [
    "马萨诸塞大学安姆斯特分校",
    "University of Massachusetts",
    "UMass"
  ],
  [
    "国油大学",
    "Universiti Teknologi Petronas",
    "UTP"
  ],
  [
    "哥廷根大学",
    "University of Göttingen",
    "Göttingen"
  ],
  [
    "庞培法布拉大学",
    "Pompeu Fabra University",
    "UPF"
  ],
  [
    "挪威科技大学",
    "Norwegian University of Science and Technology",
    "NTNU"
  ],
  [
    "范德堡大学",
    "Vanderbilt University"
  ],
  [
    "新加坡科技设计大学",
    "Singapore University of Technology & Design",
    "SUTD"
  ],
  [
    "澳门大学",
    "University of Macau"
  ],
  [
    "弗吉尼亚大学",
    "University of Virginia"
  ],
  [
    "科隆大学",
    "University of Cologne"
  ],
  [
    "米兰大学",
    "University of Milan"
  ],
  [
    "达特茅斯学院",
    "Dartmouth College"
  ],
  [
    "泰莱大学",
    "Taylor's University"
  ],
  [
    "布拉格查理大学",
    "Charles University"
  ],
  [
    "萨塞克斯大学",
    "University of Sussex"
  ],
  [
    "高威大学",
    "University of Galway – Ollscoil na Gaillimhe",
    "Galway"
  ],
  [
    "艾尔朗加大学",
    "Airlangga University"
  ],
  [
    "安特卫普大学",
    "University of Antwerp"
  ],
  [
    "坎皮纳斯州立大学",
    "State University of Campinas"
  ],
  [
    "纳瓦拉大学",
    "University of Navarra"
  ],
  [
    "匹兹堡大学",
    "University of Pittsburgh"
  ],
  [
    "伊斯坦布尔理工大学",
    "Istanbul Technical University"
  ],
  [
    "UCSI大学",
    "UCSI University",
    "UCSI"
  ],
  [
    "卑尔根大学",
    "University of Bergen"
  ],
  [
    "沙迦大学",
    "University of Sharjah"
  ],
  [
    "南丹麦大学",
    "University of Southern Denmark"
  ],
  [
    "拉德堡德大学",
    "Radboud University"
  ],
  [
    "万隆理工学院",
    "Institut Teknologi Bandung"
  ],
  [
    "阿伯丁大学",
    "University of Aberdeen"
  ],
  [
    "乔治敦大学",
    "Georgetown University"
  ],
  [
    "华沙大学",
    "University of Warsaw"
  ],
  [
    "斯威本科技大学",
    "Swinburne University of Technology"
  ],
  [
    "约翰内斯堡大学",
    "University of Johannesburg"
  ],
  [
    "哥伦比亚国立大学",
    "National University of Colombia"
  ],
  [
    "怀卡托大学",
    "University of Waikato"
  ],
  [
    "布鲁塞尔大学",
    "Vrije Universiteit Brussel"
  ],
  [
    "斯泰伦博斯大学",
    "Stellenbosch University"
  ],
  [
    "达尔豪斯大学",
    "Dalhousie University"
  ],
  [
    "蔚山科学技术院",
    "Ulsan National Institute of Science & Technology",
    "UNIST"
  ],
  [
    "圣母大学",
    "University of Notre Dame"
  ]
];
const COMPANY_ENTRIES = [
  [
    "阿里巴巴",
    "Alibaba",
    "阿里",
    "淘宝",
    "天猫",
    "阿里巴巴（中国）有限公司"
  ],
  [
    "腾讯",
    "Tencent",
    "鹅厂",
    "微信",
    "腾讯科技（深圳）有限公司"
  ],
  [
    "字节跳动",
    "ByteDance",
    "字节",
    "TikTok",
    "北京字节跳动科技有限公司"
  ],
  [
    "百度",
    "Baidu",
    "度娘",
    "百度在线网络技术（北京）有限公司"
  ],
  [
    "美团",
    "Meituan",
    "美团点评",
    "北京三快在线科技有限公司"
  ],
  [
    "京东",
    "JD",
    "JD.com",
    "京东集团",
    "北京京东世纪贸易有限公司"
  ],
  [
    "拼多多",
    "Pinduoduo",
    "PDD",
    "Temu",
    "上海寻梦信息技术有限公司"
  ],
  [
    "网易",
    "NetEase",
    "网易集团",
    "网易（杭州）网络有限公司"
  ],
  [
    "快手",
    "Kuaishou",
    "快手科技",
    "北京快手科技有限公司"
  ],
  [
    "滴滴",
    "Didi",
    "滴滴出行",
    "滴滴出行科技有限公司"
  ],
  [
    "小米",
    "Xiaomi",
    "小米集团",
    "小米科技有限责任公司"
  ],
  [
    "华为",
    "Huawei",
    "华为技术",
    "华为技术有限公司"
  ],
  [
    "蚂蚁集团",
    "Ant Group",
    "蚂蚁金服"
  ],
  [
    "小红书",
    "Xiaohongshu",
    "RED"
  ],
  [
    "哔哩哔哩",
    "Bilibili",
    "B站"
  ],
  [
    "携程",
    "Trip.com",
    "Ctrip",
    "携程集团"
  ],
  [
    "微博",
    "Weibo",
    "新浪微博"
  ],
  [
    "360",
    "奇虎360",
    "Qihoo 360"
  ],
  [
    "新浪",
    "Sina",
    "新浪集团"
  ],
  [
    "搜狐",
    "Sohu",
    "搜狐集团"
  ],
  [
    "得物",
    "Poizon",
    "Dewu"
  ],
  [
    "SHEIN",
    "希音"
  ],
  [
    "米哈游",
    "miHoYo",
    "HoYoverse"
  ],
  [
    "理想汽车",
    "Li Auto",
    "理想"
  ],
  [
    "蔚来",
    "NIO",
    "蔚来汽车"
  ],
  [
    "小鹏汽车",
    "XPeng",
    "小鹏"
  ],
  [
    "比亚迪",
    "BYD",
    "比亚迪汽车",
    "比亚迪汽车工业有限公司",
    "比亚迪股份有限公司"
  ],
  [
    "大疆",
    "DJI",
    "大疆创新",
    "深圳市大疆创新科技有限公司"
  ],
  [
    "商汤",
    "SenseTime",
    "商汤科技",
    "商汤科技开发有限公司"
  ],
  [
    "旷视",
    "Megvii",
    "旷视科技"
  ],
  [
    "云从",
    "CloudWalk",
    "云从科技"
  ],
  [
    "依图",
    "Yitu",
    "依图科技"
  ],
  [
    "地平线",
    "Horizon Robotics",
    "地平线机器人",
    "北京地平线机器人技术研发有限公司"
  ],
  [
    "寒武纪",
    "Cambricon",
    "寒武纪科技"
  ],
  [
    "壁仞科技",
    "Biren Technology",
    "壁仞"
  ],
  [
    "摩尔线程",
    "Moore Threads",
    "摩尔线程科技"
  ],
  [
    "燧原科技",
    "Enflame",
    "燧原"
  ],
  [
    "沐曦",
    "MetaX",
    "沐曦集成电路"
  ],
  [
    "智谱",
    "Zhipu AI",
    "智谱AI",
    "智谱华章",
    "北京智谱华章科技有限公司"
  ],
  [
    "月之暗面",
    "Moonshot AI",
    "Kimi",
    "月暗",
    "北京月之暗面科技有限公司"
  ],
  [
    "MiniMax",
    "稀宇科技",
    "MiniMax AI"
  ],
  [
    "百川智能",
    "Baichuan AI",
    "百川"
  ],
  [
    "零一万物",
    "01.AI",
    "Yi"
  ],
  [
    "阶跃星辰",
    "StepFun",
    "阶跃"
  ],
  [
    "深度求索",
    "DeepSeek",
    "深度求索科技"
  ],
  [
    "面壁智能",
    "ModelBest",
    "面壁"
  ],
  [
    "智元机器人",
    "AgiBot",
    "智元"
  ],
  [
    "宇树科技",
    "Unitree",
    "宇树"
  ],
  [
    "傅利叶智能",
    "Fourier Intelligence",
    "傅利叶"
  ],
  [
    "优必选",
    "UBTECH",
    "优必选科技"
  ],
  [
    "达闼",
    "CloudMinds",
    "达闼科技"
  ],
  [
    "星尘智能",
    "Astribot",
    "星尘"
  ],
  [
    "逐际动力",
    "LimX Dynamics",
    "逐际"
  ],
  [
    "众擎机器人",
    "EngineAI",
    "众擎"
  ],
  [
    "松延动力",
    "Songyan Power",
    "松延"
  ],
  [
    "银河通用",
    "Galbot",
    "银河通用机器人"
  ],
  [
    "加速进化",
    "Booster Robotics",
    "加速进化机器人"
  ],
  [
    "云深处",
    "DEEP Robotics",
    "云深处科技"
  ],
  [
    "它石智航",
    "TARS",
    "它石"
  ],
  [
    "自变量机器人",
    "X Square Robot",
    "自变量"
  ],
  [
    "千寻智能",
    "Spirit AI",
    "千寻"
  ],
  [
    "星海图",
    "Galaxea",
    "星海图机器人"
  ],
  [
    "智平方",
    "AI2Robotics",
    "智平方机器人"
  ],
  [
    "原力灵机",
    "Robot Era",
    "原力灵机机器人"
  ],
  [
    "小马智行",
    "Pony.ai",
    "Pony",
    "小马"
  ],
  [
    "文远知行",
    "WeRide",
    "文远"
  ],
  [
    "图森未来",
    "TuSimple",
    "图森"
  ],
  [
    "毫末智行",
    "Haomo.AI",
    "毫末"
  ],
  [
    "元戎启行",
    "DeepRoute.ai",
    "元戎"
  ],
  [
    "Momenta",
    "魔门塔",
    "Momenta AI"
  ],
  [
    "轻舟智航",
    "QCraft",
    "轻舟"
  ],
  [
    "禾赛科技",
    "Hesai",
    "禾赛"
  ],
  [
    "速腾聚创",
    "RoboSense",
    "速腾"
  ],
  [
    "黑芝麻智能",
    "Black Sesame Technologies",
    "黑芝麻"
  ],
  [
    "卓驭科技",
    "大疆车载",
    "ZYT"
  ],
  [
    "Google",
    "谷歌",
    "Alphabet",
    "Google LLC",
    "Google Inc"
  ],
  [
    "Meta",
    "Facebook",
    "脸书",
    "Meta Platforms",
    "Facebook Inc"
  ],
  [
    "Amazon",
    "亚马逊",
    "AWS",
    "Amazon Web Services",
    "Amazon.com Inc"
  ],
  [
    "Apple",
    "苹果",
    "Apple Inc"
  ],
  [
    "Microsoft",
    "微软",
    "MSFT"
  ],
  [
    "Netflix",
    "奈飞",
    "网飞"
  ],
  [
    "Tesla",
    "特斯拉",
    "Tesla Inc"
  ],
  [
    "NVIDIA",
    "英伟达",
    "Nvidia",
    "NVIDIA Corporation"
  ],
  [
    "OpenAI",
    "开放人工智能",
    "OpenAI Inc",
    "OAI",
    "OpenAI LP"
  ],
  [
    "Anthropic",
    "Anthropic PBC",
    "Claude"
  ],
  [
    "xAI",
    "X.AI",
    "xAI Corp"
  ],
  [
    "LinkedIn",
    "领英"
  ],
  [
    "Uber",
    "优步"
  ],
  [
    "Airbnb",
    "爱彼迎"
  ],
  [
    "Stripe",
    "Stripe Inc"
  ],
  [
    "Snowflake",
    "Snowflake Inc"
  ],
  [
    "Databricks",
    "Databricks Inc"
  ],
  [
    "Salesforce",
    "赛富时"
  ],
  [
    "Adobe",
    "奥多比"
  ],
  [
    "Oracle",
    "甲骨文"
  ],
  [
    "Intel",
    "英特尔"
  ],
  [
    "AMD",
    "超威半导体"
  ],
  [
    "Qualcomm",
    "高通"
  ],
  [
    "Broadcom",
    "博通"
  ],
  [
    "Palantir",
    "Palantir Technologies"
  ],
  [
    "Coinbase",
    "Coinbase Global"
  ],
  [
    "Robinhood",
    "Robinhood Markets"
  ],
  [
    "DoorDash",
    "DoorDash Inc"
  ],
  [
    "Instacart",
    "Maplebear",
    "Instacart Inc"
  ],
  [
    "Reddit",
    "Reddit Inc"
  ],
  [
    "Snap",
    "Snapchat",
    "Snap Inc"
  ],
  [
    "Pinterest",
    "Pinterest Inc"
  ],
  [
    "Waymo",
    "谷歌Waymo",
    "Waymo LLC"
  ],
  [
    "Cruise",
    "GM Cruise",
    "通用Cruise"
  ],
  [
    "Zoox",
    "Amazon Zoox"
  ],
  [
    "Aurora",
    "Aurora Innovation"
  ],
  [
    "Motional",
    "Motional Inc"
  ],
  [
    "Nuro",
    "Nuro Inc"
  ],
  [
    "Kodiak Robotics",
    "Kodiak"
  ],
  [
    "Boston Dynamics",
    "波士顿动力"
  ],
  [
    "Figure",
    "Figure AI"
  ],
  [
    "Agility Robotics",
    "敏捷机器人"
  ],
  [
    "1X Technologies",
    "1X",
    "Halodi Robotics"
  ],
  [
    "Apptronik",
    "Apptronik Inc"
  ],
  [
    "Physical Intelligence",
    "物理智能",
    "π",
    "Pi"
  ],
  [
    "Skild AI",
    "Skild"
  ],
  [
    "Covariant",
    "Covariant AI"
  ],
  [
    "Dexterity",
    "Dexterity Robotics"
  ],
  [
    "Sanctuary AI",
    "Sanctuary"
  ],
  [
    "Mistral AI",
    "Mistral"
  ],
  [
    "Cohere",
    "Cohere AI"
  ],
  [
    "Hugging Face",
    "抱抱脸"
  ],
  [
    "Perplexity",
    "Perplexity AI"
  ],
  [
    "Scale AI",
    "Scale"
  ],
  [
    "Anduril",
    "Anduril Industries"
  ],
  [
    "SpaceX",
    "太空探索技术公司"
  ],
  [
    "Blue Origin",
    "蓝色起源"
  ]
];
const DEGREE_ENTRIES = [
  [
    "本科",
    "学士",
    "本科在读",
    "本科毕业",
    "Bachelor",
    "大学本科"
  ],
  [
    "硕士",
    "硕士研究生",
    "硕士在读",
    "研究生",
    "Master",
    "硕士毕业"
  ],
  [
    "博士",
    "博士研究生",
    "博士在读",
    "PhD",
    "Doctor",
    "博士毕业"
  ],
  [
    "博后",
    "博士后",
    "博后在读",
    "Postdoc",
    "Postdoctoral",
    "博后研究"
  ]
];

export const CITY_SEED = CITY_ENTRIES.map(([canonical]) => canonical)
export const SCHOOL_SEED = SCHOOL_ENTRIES.map(([canonical]) => canonical)
export const COMPANY_SEED = COMPANY_ENTRIES.map(([canonical]) => canonical)
export const DEGREE_SEED = DEGREE_ENTRIES.map(([canonical]) => canonical)

function aliasMap(entries) {
  return Object.fromEntries(entries.map(([canonical, ...aliases]) => [canonical, aliases]))
}

export const DICTIONARY_ALIASES = {
  cities: aliasMap(CITY_ENTRIES),
  schools: aliasMap(SCHOOL_ENTRIES),
  companies: aliasMap(COMPANY_ENTRIES),
  degrees: aliasMap(DEGREE_ENTRIES),
}
