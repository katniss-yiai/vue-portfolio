import weatherCardImage from './assets/weather-card.png'
import catTeacherImage from './assets/cat-teacher.png'
import lowPolyImage from './assets/low-poly.png'

export const profile = {
  name: 'katniss-yiai',
  role: '前端開發學習者',
  bio: '我用 HTML、CSS、JavaScript 和 Vue 練習把想法做成網頁。這裡收錄了我的互動遊戲、Vue 元件練習、插畫與平面設計。',
}

export const projects = [
  {
    id: 'panda-cart', title: '熊貓購物車', category: '前端應用',
    image: './demos/panda-cart/panda-parade.png',
    imageAlt: '五隻小熊貓在竹葉間揮手、喝飲料和打滾。',
    demo: './demos/panda-cart/index.html',
    summary: '在熊貓販賣機挑選飲料，試試購物車和模擬結帳。',
    description: '販賣機提供六款飲料。加入購物車後可調整數量、查看優惠與金額，並進行模擬結帳。購物車內容會存到目前的瀏覽器。',
    tags: ['HTML', 'CSS', 'JavaScript', 'localStorage'],
  },
  {
    id: 'weather-card', title: '天氣小卡', category: '前端應用',
    image: weatherCardImage,
    imageAlt: '熊貓抱著一朵雲，背後有一輪太陽。',
    summary: '用熊貓插圖呈現臺灣 22 縣市的天氣預報。',
    description: '用 Vue 3 和 Tailwind CSS 製作天氣卡片，串接中央氣象署開放資料，顯示天氣現象、溫度、降雨機率與舒適度。可按地區篩選縣市，並切換背景音樂。',
    tags: ['Vue 3', 'Tailwind CSS', '中央氣象署 API'],
  },
  {
    id: 'cat-teacher', title: '貓咪老師', category: '插畫',
    image: catTeacherImage,
    imageAlt: '一隻灰橘白相間的貓咪閉著眼睛，趴著休息。',
    summary: '趴著休息的貓咪老師。',
    description: '用圓潤的輪廓畫出貓咪趴睡的姿態，搭配灰橘色花紋、紅色項圈和小鈴鐺。',
    tags: ['向量插畫', '角色繪圖'],
  },
  {
    id: 'low-poly', title: 'Low-Poly', category: '平面設計',
    image: lowPolyImage,
    imageAlt: '多色三角形拼成漸層背景，中央寫著 Hello!',
    summary: '由多色三角形與 Hello! 字樣組成的幾何海報。',
    description: '以不規則的三角形拼接出幾何背景，讓粉紅、黃綠和藍綠色交錯，並在中央搭配帶有多邊形色塊的 Hello! 字樣。',
    tags: ['Adobe Illustrator', '幾何構成', '海報設計'],
  },
  {
    id: 'panda-memory', title: '熊貓翻翻樂', category: '互動遊戲', theme: 'peach',
    art: ['🐼', '🎋', '🎋', '🐼'],
    summary: '翻開兩張牌，找出成對的熊貓。',
    description: '以 16 張卡片設計記憶配對遊戲。每次翻開兩張牌，比對圖案並記錄配對進度，直到找出所有配對。',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'color-vision', title: '色弱遊戲', category: '互動遊戲', theme: 'lilac',
    demo: './demos/color-vision/index.html',
    art: ['', '', '', '', '', '', '', '', ''],
    summary: '在時間內找出顏色不同的方塊。',
    description: '在同色系的方塊中找出顏色有差異的一格。遊戲透過三個關卡練習倒數計時、難度變化與畫面更新。',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'vue-job-card', title: 'Vue 職缺卡片', category: '元件練習', theme: 'mint',
    art: ['前端工程師', '前端開發', 'Vue'],
    summary: '用 Vue 元件呈現職缺資訊。',
    description: '把職稱與職缺資訊整理成可重用的卡片，練習使用 Vue 的單檔元件和 Tailwind CSS 排版。',
    tags: ['Vue 3', 'JavaScript', 'Tailwind CSS'],
  },
]

export const skills = [
  { mark: 'H', name: 'HTML', detail: '用語意化標籤組織標題、內容與連結。', theme: 'peach' },
  { mark: 'C', name: 'CSS', detail: '用 Flexbox、Grid 與媒體查詢調整網頁版面。', theme: 'lilac' },
  { mark: 'JS', name: 'JavaScript', detail: '處理點擊事件、遊戲狀態與本機儲存。', theme: 'peach' },
  { mark: 'V', name: 'Vue 3', detail: '用元件分工，透過 props 和 emits 傳遞資料與事件。', theme: 'mint' },
  { mark: '↗', name: 'Vue Router', detail: '建立多個頁面，依路徑參數顯示作品。', theme: 'lilac' },
  { mark: 'G', name: 'GitHub Pages', detail: '把靜態網站部署到 GitHub Pages。', theme: 'mint' },
]
