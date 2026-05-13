const STORAGE_KEY = "akashi-kosen-cafeteria-menu-v1";

const LOW_RATING_TAGS = [
  "味が薄い",
  "冷めていた",
  "量が少ない",
  "値段が高い",
  "提供が遅い",
  "見た目がいまいち"
];

const SAMPLE_MENU = [
  {
    id: "m1",
    name: "日替わり定食",
    category: "定食",
    price: 550,
    calories: 790,
    popularityScore: 98,
    totalRating: 432,
    ratingCount: 104,
    available: true,
    lowTags: {}
  },
  {
    id: "m2",
    name: "カツカレー",
    category: "カレー",
    price: 520,
    calories: 960,
    popularityScore: 120,
    totalRating: 520,
    ratingCount: 118,
    available: true,
    lowTags: {}
  },
  {
    id: "m3",
    name: "唐揚げ丼",
    category: "丼",
    price: 480,
    calories: 860,
    popularityScore: 110,
    totalRating: 463,
    ratingCount: 109,
    available: true,
    lowTags: {}
  },
  {
    id: "m4",
    name: "味噌ラーメン",
    category: "麺",
    price: 430,
    calories: 710,
    popularityScore: 88,
    totalRating: 352,
    ratingCount: 90,
    available: true,
    lowTags: {}
  },
  {
    id: "m5",
    name: "きつねうどん",
    category: "麺",
    price: 320,
    calories: 510,
    popularityScore: 74,
    totalRating: 276,
    ratingCount: 78,
    available: true,
    lowTags: {}
  },
  {
    id: "m6",
    name: "焼き魚定食",
    category: "定食",
    price: 580,
    calories: 690,
    popularityScore: 62,
    totalRating: 248,
    ratingCount: 66,
    available: false,
    lowTags: {}
  }
];

function loadMenuData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    saveMenuData(SAMPLE_MENU);
    return structuredClone(SAMPLE_MENU);
  }
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      throw new Error("menu data invalid");
    }
    return parsed;
  } catch {
    saveMenuData(SAMPLE_MENU);
    return structuredClone(SAMPLE_MENU);
  }
}

function saveMenuData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function toDisplayRating(item) {
  if (!item.ratingCount) {
    return 0;
  }
  return item.totalRating / item.ratingCount;
}

function caloriePerYen(item) {
  if (!item.price) {
    return 0;
  }
  return item.calories / item.price;
}
