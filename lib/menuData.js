// 明明德現炒美食真實菜單（與 supabase-setup.sql 的 seed 使用相同固定 id）
export const STORE = { name: "明明德現炒美食", address: "嘉義縣民雄鄉大學路1995號", phone: "05-2268243 / 0912-008-415" };
export const FALLBACK_CATEGORIES = [
 {
  "id": "00000000-0000-4000-8000-000000000001",
  "name": "快炒類",
  "sort_order": 1
 },
 {
  "id": "00000000-0000-4000-8000-000000000002",
  "name": "飯類",
  "sort_order": 2
 },
 {
  "id": "00000000-0000-4000-8000-000000000003",
  "name": "麵類",
  "sort_order": 3
 },
 {
  "id": "00000000-0000-4000-8000-000000000004",
  "name": "涼拌類",
  "sort_order": 4
 },
 {
  "id": "00000000-0000-4000-8000-000000000005",
  "name": "湯類",
  "sort_order": 5
 }
];
export const FALLBACK_DISHES = [
 {
  "id": "00000000-0000-4000-8000-000000001001",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "炒青菜",
  "price": 60,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 1,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001002",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "炒水蓮",
  "price": 120,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 2,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001003",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "炒娃娃菜",
  "price": 170,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 3,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001004",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "菜瓜炒蛤仔",
  "price": 150,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 4,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001005",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "貴竹筍炒肉絲",
  "price": 140,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 5,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001006",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "山苦瓜炒塩蛋",
  "price": 140,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 6,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001007",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "菜脯蛋",
  "price": 80,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 7,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001008",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "蔥仔蛋",
  "price": 80,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 8,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001009",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "魚香煎蛋",
  "price": 120,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 9,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001010",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "蝦仁煎蛋",
  "price": 150,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 10,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001011",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "蚵仔煎蛋",
  "price": 160,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 11,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001012",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "滑蛋蝦仁",
  "price": 150,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 12,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001013",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "滑蛋牛肉",
  "price": 180,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 13,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001014",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "宮保皮蛋",
  "price": 140,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 14,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001015",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "三杯皮蛋",
  "price": 180,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 15,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001016",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "麻油煎蛋",
  "price": 110,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 16,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001017",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "麻油豬肝",
  "price": 140,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 17,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001018",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "蝦卷",
  "price": 140,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 18,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001019",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "生炒蝦仁",
  "price": 190,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 19,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001020",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "白蒸蝦(時價)",
  "price": 220,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 20,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001021",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "塩酥蝦(時價)",
  "price": 220,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 21,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001022",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "鳳梨蝦球",
  "price": 300,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 22,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001023",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "蚵仔酥",
  "price": 190,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 23,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001024",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "蔭司蚵",
  "price": 190,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 24,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001025",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "蒜泥鮮蚵",
  "price": 190,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 25,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001026",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "麻婆豆腐",
  "price": 130,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 26,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001027",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "紅燒豆腐",
  "price": 140,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 27,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001028",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "鐵板豆腐",
  "price": 140,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 28,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001029",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "生炒牛肉",
  "price": 190,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 29,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001030",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "蔥爆牛肉",
  "price": 190,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 30,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001031",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "宮保牛肉",
  "price": 190,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 31,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001032",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "牛肉粉絲煲",
  "price": 220,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 32,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001033",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "鐵板牛肉",
  "price": 200,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 33,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001034",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "生炒羊肉",
  "price": 170,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 34,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001035",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "蔥爆羊肉",
  "price": 170,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 35,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001036",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "宮保羊肉",
  "price": 170,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 36,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001037",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "鐵板羊肉",
  "price": 190,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 37,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001038",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "三杯雞",
  "price": 280,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 38,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001039",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "宮保雞丁",
  "price": 180,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 39,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001040",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "果香雞丁",
  "price": 180,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 40,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001041",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "鐵板雞柳",
  "price": 190,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 41,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001042",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "左宗棠雞",
  "price": 210,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 42,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001043",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "糖醋豬柳",
  "price": 200,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 43,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001044",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "薑絲炒豬肚",
  "price": 160,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 44,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001045",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "炒山猪肉",
  "price": 180,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 45,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001046",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "鐵板松板豬",
  "price": 280,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 46,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001047",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "糖醋魚",
  "price": 270,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 47,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001048",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "胡椒淋魚",
  "price": 270,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 48,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001049",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "豆瓣魚",
  "price": 270,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 49,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001050",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "清蒸鱸魚(時價)",
  "price": 280,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 50,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001051",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "生炒鱔魚",
  "price": 240,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 51,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001052",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "生炒花枝",
  "price": 200,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 52,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001053",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "蜜汁花枝",
  "price": 200,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 53,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001054",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "鐵板花枝",
  "price": 200,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 54,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001055",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "炒三鮮",
  "price": 200,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 55,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001056",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "炒蛤仔",
  "price": 160,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 56,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001057",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "炒螺肉",
  "price": 170,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 57,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001058",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "客家小炒",
  "price": 150,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 58,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001059",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "丁香花生",
  "price": 170,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 59,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001060",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "蜜汁龍珠",
  "price": 180,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 60,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001061",
  "category_id": "00000000-0000-4000-8000-000000000001",
  "name": "香酥龍珠",
  "price": 150,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 61,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001062",
  "category_id": "00000000-0000-4000-8000-000000000002",
  "name": "白飯",
  "price": 15,
  "dish_type": "rice",
  "is_available": true,
  "sort_order": 62,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001063",
  "category_id": "00000000-0000-4000-8000-000000000002",
  "name": "荷包蛋",
  "price": 15,
  "dish_type": "rice",
  "is_available": true,
  "sort_order": 63,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001064",
  "category_id": "00000000-0000-4000-8000-000000000002",
  "name": "滷肉飯(小)",
  "price": 40,
  "dish_type": "rice",
  "is_available": true,
  "sort_order": 64,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001065",
  "category_id": "00000000-0000-4000-8000-000000000002",
  "name": "滷肉飯(大)",
  "price": 55,
  "dish_type": "rice",
  "is_available": true,
  "sort_order": 65,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001066",
  "category_id": "00000000-0000-4000-8000-000000000002",
  "name": "肉絲蛋炒飯",
  "price": 80,
  "dish_type": "rice",
  "is_available": true,
  "sort_order": 66,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001067",
  "category_id": "00000000-0000-4000-8000-000000000002",
  "name": "培根蛋炒飯",
  "price": 85,
  "dish_type": "rice",
  "is_available": true,
  "sort_order": 67,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001068",
  "category_id": "00000000-0000-4000-8000-000000000002",
  "name": "蝦仁蛋炒飯",
  "price": 85,
  "dish_type": "rice",
  "is_available": true,
  "sort_order": 68,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001069",
  "category_id": "00000000-0000-4000-8000-000000000002",
  "name": "鮭魚炒飯",
  "price": 90,
  "dish_type": "rice",
  "is_available": true,
  "sort_order": 69,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001070",
  "category_id": "00000000-0000-4000-8000-000000000002",
  "name": "櫻花蝦蛋炒飯",
  "price": 85,
  "dish_type": "rice",
  "is_available": true,
  "sort_order": 70,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001071",
  "category_id": "00000000-0000-4000-8000-000000000002",
  "name": "沙茶牛肉炒飯",
  "price": 95,
  "dish_type": "rice",
  "is_available": true,
  "sort_order": 71,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001072",
  "category_id": "00000000-0000-4000-8000-000000000002",
  "name": "沙茶羊肉炒飯",
  "price": 95,
  "dish_type": "rice",
  "is_available": true,
  "sort_order": 72,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001073",
  "category_id": "00000000-0000-4000-8000-000000000002",
  "name": "沙茶牛肉燴飯",
  "price": 95,
  "dish_type": "rice",
  "is_available": true,
  "sort_order": 73,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001074",
  "category_id": "00000000-0000-4000-8000-000000000002",
  "name": "沙茶羊肉燴飯",
  "price": 95,
  "dish_type": "rice",
  "is_available": true,
  "sort_order": 74,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001075",
  "category_id": "00000000-0000-4000-8000-000000000002",
  "name": "沙茶雞排燴飯",
  "price": 120,
  "dish_type": "rice",
  "is_available": true,
  "sort_order": 75,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001076",
  "category_id": "00000000-0000-4000-8000-000000000002",
  "name": "海鮮粥",
  "price": 100,
  "dish_type": "rice",
  "is_available": true,
  "sort_order": 76,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001077",
  "category_id": "00000000-0000-4000-8000-000000000002",
  "name": "蛋炒飯",
  "price": 75,
  "dish_type": "rice",
  "is_available": true,
  "sort_order": 77,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001078",
  "category_id": "00000000-0000-4000-8000-000000000003",
  "name": "肉絲炒麵",
  "price": 85,
  "dish_type": "noodle",
  "is_available": true,
  "sort_order": 78,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001079",
  "category_id": "00000000-0000-4000-8000-000000000003",
  "name": "什錦炒麵",
  "price": 90,
  "dish_type": "noodle",
  "is_available": true,
  "sort_order": 79,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001100",
  "category_id": "00000000-0000-4000-8000-000000000003",
  "name": "什錦湯麵",
  "price": 90,
  "dish_type": "noodle",
  "is_available": true,
  "sort_order": 80,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001080",
  "category_id": "00000000-0000-4000-8000-000000000003",
  "name": "炒烏龍麵",
  "price": 85,
  "dish_type": "noodle",
  "is_available": true,
  "sort_order": 81,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001081",
  "category_id": "00000000-0000-4000-8000-000000000003",
  "name": "蛤仔炒麵",
  "price": 85,
  "dish_type": "noodle",
  "is_available": true,
  "sort_order": 82,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001082",
  "category_id": "00000000-0000-4000-8000-000000000003",
  "name": "炒米粉",
  "price": 85,
  "dish_type": "noodle",
  "is_available": true,
  "sort_order": 83,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001083",
  "category_id": "00000000-0000-4000-8000-000000000003",
  "name": "花枝炒麵",
  "price": 95,
  "dish_type": "noodle",
  "is_available": true,
  "sort_order": 84,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001084",
  "category_id": "00000000-0000-4000-8000-000000000003",
  "name": "蝦仁炒麵",
  "price": 95,
  "dish_type": "noodle",
  "is_available": true,
  "sort_order": 85,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001085",
  "category_id": "00000000-0000-4000-8000-000000000003",
  "name": "沙茶牛肉麵",
  "price": 95,
  "dish_type": "noodle",
  "is_available": true,
  "sort_order": 86,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001086",
  "category_id": "00000000-0000-4000-8000-000000000003",
  "name": "沙茶羊肉麵",
  "price": 95,
  "dish_type": "noodle",
  "is_available": true,
  "sort_order": 87,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001087",
  "category_id": "00000000-0000-4000-8000-000000000003",
  "name": "沙茶牛肉米粉",
  "price": 95,
  "dish_type": "noodle",
  "is_available": true,
  "sort_order": 88,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001101",
  "category_id": "00000000-0000-4000-8000-000000000003",
  "name": "沙茶羊肉米粉",
  "price": 95,
  "dish_type": "noodle",
  "is_available": true,
  "sort_order": 89,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001088",
  "category_id": "00000000-0000-4000-8000-000000000003",
  "name": "鮮蚵炒麵",
  "price": 105,
  "dish_type": "noodle",
  "is_available": true,
  "sort_order": 90,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001089",
  "category_id": "00000000-0000-4000-8000-000000000003",
  "name": "鱔魚麵",
  "price": 140,
  "dish_type": "noodle",
  "is_available": true,
  "sort_order": 91,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001090",
  "category_id": "00000000-0000-4000-8000-000000000004",
  "name": "皮蛋豆腐",
  "price": 40,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 92,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001091",
  "category_id": "00000000-0000-4000-8000-000000000004",
  "name": "五味魷魚",
  "price": 90,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 93,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001092",
  "category_id": "00000000-0000-4000-8000-000000000004",
  "name": "生蚵",
  "price": 170,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 94,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001093",
  "category_id": "00000000-0000-4000-8000-000000000005",
  "name": "蛤仔湯",
  "price": 50,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 95,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001094",
  "category_id": "00000000-0000-4000-8000-000000000005",
  "name": "蚵仔湯",
  "price": 70,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 96,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001095",
  "category_id": "00000000-0000-4000-8000-000000000005",
  "name": "鮮魚湯",
  "price": 90,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 97,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001096",
  "category_id": "00000000-0000-4000-8000-000000000005",
  "name": "當歸羊肉湯",
  "price": 100,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 98,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001097",
  "category_id": "00000000-0000-4000-8000-000000000005",
  "name": "當歸羊骨湯(限量)",
  "price": 90,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 99,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001098",
  "category_id": "00000000-0000-4000-8000-000000000005",
  "name": "牛肉湯",
  "price": 120,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 100,
  "description": ""
 },
 {
  "id": "00000000-0000-4000-8000-000000001099",
  "category_id": "00000000-0000-4000-8000-000000000005",
  "name": "涮片羊肉爐",
  "price": 420,
  "dish_type": "other",
  "is_available": true,
  "sort_order": 101,
  "description": ""
 }
];
export const FALLBACK_OPTION_GROUPS = [
 {
  "id": "00000000-0000-4000-8000-000000002001",
  "name": "口味",
  "input_type": "multi",
  "is_default": true,
  "applies_to_dish_type": null,
  "sort_order": 1
 },
 {
  "id": "00000000-0000-4000-8000-000000002002",
  "name": "辣度",
  "input_type": "single",
  "is_default": true,
  "applies_to_dish_type": null,
  "sort_order": 2
 },
 {
  "id": "00000000-0000-4000-8000-000000002003",
  "name": "加飯",
  "input_type": "multi",
  "is_default": true,
  "applies_to_dish_type": "rice",
  "sort_order": 3
 },
 {
  "id": "00000000-0000-4000-8000-000000002004",
  "name": "加麵",
  "input_type": "multi",
  "is_default": true,
  "applies_to_dish_type": "noodle",
  "sort_order": 4
 },
 {
  "id": "00000000-0000-4000-8000-000000002005",
  "name": "加醬",
  "input_type": "multi",
  "is_default": true,
  "applies_to_dish_type": null,
  "sort_order": 5
 },
 {
  "id": "00000000-0000-4000-8000-000000002006",
  "name": "備註",
  "input_type": "text",
  "is_default": true,
  "applies_to_dish_type": null,
  "sort_order": 6
 }
];
export const FALLBACK_OPTION_CHOICES = [
 {
  "id": "00000000-0000-4000-8000-000000003001",
  "group_id": "00000000-0000-4000-8000-000000002001",
  "label": "少油",
  "extra_price": 0,
  "sort_order": 1
 },
 {
  "id": "00000000-0000-4000-8000-000000003002",
  "group_id": "00000000-0000-4000-8000-000000002001",
  "label": "少鹽",
  "extra_price": 0,
  "sort_order": 2
 },
 {
  "id": "00000000-0000-4000-8000-000000003003",
  "group_id": "00000000-0000-4000-8000-000000002001",
  "label": "加重口味",
  "extra_price": 0,
  "sort_order": 3
 },
 {
  "id": "00000000-0000-4000-8000-000000003004",
  "group_id": "00000000-0000-4000-8000-000000002002",
  "label": "不辣",
  "extra_price": 0,
  "sort_order": 1
 },
 {
  "id": "00000000-0000-4000-8000-000000003005",
  "group_id": "00000000-0000-4000-8000-000000002002",
  "label": "小辣",
  "extra_price": 0,
  "sort_order": 2
 },
 {
  "id": "00000000-0000-4000-8000-000000003006",
  "group_id": "00000000-0000-4000-8000-000000002002",
  "label": "中辣",
  "extra_price": 0,
  "sort_order": 3
 },
 {
  "id": "00000000-0000-4000-8000-000000003007",
  "group_id": "00000000-0000-4000-8000-000000002002",
  "label": "大辣",
  "extra_price": 0,
  "sort_order": 4
 },
 {
  "id": "00000000-0000-4000-8000-000000003008",
  "group_id": "00000000-0000-4000-8000-000000002003",
  "label": "加飯",
  "extra_price": 10,
  "sort_order": 1
 },
 {
  "id": "00000000-0000-4000-8000-000000003009",
  "group_id": "00000000-0000-4000-8000-000000002004",
  "label": "加麵",
  "extra_price": 10,
  "sort_order": 1
 },
 {
  "id": "00000000-0000-4000-8000-000000003010",
  "group_id": "00000000-0000-4000-8000-000000002005",
  "label": "加沙茶醬",
  "extra_price": 5,
  "sort_order": 1
 },
 {
  "id": "00000000-0000-4000-8000-000000003011",
  "group_id": "00000000-0000-4000-8000-000000002005",
  "label": "加番茄醬",
  "extra_price": 5,
  "sort_order": 2
 }
];
