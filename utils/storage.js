// utils/storage.js
const { WORDBANK } = require('../data/wordbank.js')

const KEYS = {
  WORDS: 'words',          // 所有词汇学习记录
  INITED: 'inited',        // 是否已初始化
  STATS: 'stats',          // 学习统计
  SELECTED: 'selectedBank',// 当前选中的词库
  ARTICLES: 'myArticles'   // 用户导入的文章
}

// 记忆卡状态: 每个词汇的复习信息
function makeCard(w, source) {
  return {
    id: w.word.toLowerCase() + '_' + (source || 'custom'),
    word: w.word,
    phonetic: w.phonetic || '',
    meaning: w.meaning || '',
    example: w.example || '',
    exampleCn: w.exampleCn || '',
    source: source || 'custom',
    // SM-2 简化复习参数
    ease: 2.5,
    interval: 0,
    repetitions: 0,
    nextReview: Date.now(),  // 下次复习时间戳
    learned: false,
    createdAt: Date.now()
  }
}

// 首次启动初始化: 导入内置词库
function initData() {
  const inited = wx.getStorageSync(KEYS.INITED)
  if (inited) return

  let words = []
  Object.keys(WORDBANK).forEach(key => {
    const group = WORDBANK[key]
    group.words.forEach(w => {
      words.push(makeCard(w, key))
    })
  })

  wx.setStorageSync(KEYS.WORDS, words)
  wx.setStorageSync(KEYS.STATS, { studied: 0, reviewed: 0, streak: 0, lastStudyDay: '' })
  wx.setStorageSync(KEYS.INITED, true)
}

function getAllWords() {
  return wx.getStorageSync(KEYS.WORDS) || []
}

function saveAllWords(words) {
  wx.setStorageSync(KEYS.WORDS, words)
}

// 当前选中的词库列表（数组）。空数组表示「全部」
function getSelectedBanks() {
  const v = wx.getStorageSync(KEYS.SELECTED)
  return Array.isArray(v) ? v : []
}

function setSelectedBanks(banks) {
  wx.setStorageSync(KEYS.SELECTED, Array.isArray(banks) ? banks : [])
}

// 切换某个词库的选中状态
function toggleBank(key) {
  const cur = getSelectedBanks()
  const idx = cur.indexOf(key)
  if (idx >= 0) cur.splice(idx, 1)
  else cur.push(key)
  setSelectedBanks(cur)
  return cur
}

// 按选中词库过滤；空数组(全部)时不过滤
function filterBySelected(words) {
  const sel = getSelectedBanks()
  if (!sel.length) return words
  const set = new Set(sel)
  return words.filter(w => set.has(w.source || 'custom'))
}

// 获取需要复习的词（nextReview <= 现在 且 learned=true），限定选中词库
function getDueWords() {
  const now = Date.now()
  return filterBySelected(getAllWords()).filter(w => w.learned && w.nextReview <= now)
}

// 获取未学习的新词，限定选中词库
function getNewWords(limit) {
  const news = filterBySelected(getAllWords()).filter(w => !w.learned)
  return limit ? news.slice(0, limit) : news
}

// 在所有词库中查某个词的释义（用于阅读页点词查义，离线可用）
// 返回 { word, phonetic, meaning } 或 null
function lookupWord(word) {
  if (!word) return null
  const w = String(word).trim().toLowerCase()
  if (!w) return null
  const all = getAllWords()
  // 精确匹配
  let hit = all.find(x => x.word.toLowerCase() === w)
  if (hit) return { word: hit.word, phonetic: hit.phonetic || '', meaning: hit.meaning || '' }
  return null
}

// 清理没有释义的词（清除历史脏数据：只有单词没中文释义的词）
// 返回清理掉的数量
function cleanEmptyWords() {
  const words = getAllWords()
  const kept = words.filter(w => w.meaning && w.meaning.trim().length > 0)
  const removed = words.length - kept.length
  if (removed > 0) saveAllWords(kept)
  return removed
}

// 更新单个词的状态
function updateWord(updated) {
  const words = getAllWords()
  const idx = words.findIndex(w => w.id === updated.id)
  if (idx >= 0) {
    words[idx] = updated
    saveAllWords(words)
  }
}

// 导入自定义词汇（支持 array of {word, meaning, ...}）
// 返回实际导入数量；若存储超限会抛出错误供上层捕获
function importWords(list) {
  if (!Array.isArray(list)) return 0
  const words = getAllWords()
  const backup = words.slice()  // 备份用于回滚
  const existIds = new Set(words.map(w => w.id))
  let added = 0
  list.forEach(item => {
    if (!item || !item.word) return
    const card = makeCard(item, 'custom')
    if (!existIds.has(card.id)) {
      words.push(card)
      existIds.add(card.id)
      added++
    }
  })
  try {
    saveAllWords(words)
  } catch (e) {
    // 存储超限：回滚到导入前状态，避免数据损坏
    try { saveAllWords(backup) } catch (e2) {}
    throw new Error('数据量超出存储上限，请减少导入条数')
  }
  return added
}

function getStats() {
  return wx.getStorageSync(KEYS.STATS) || { studied: 0, reviewed: 0, streak: 0, lastStudyDay: '' }
}

function saveStats(stats) {
  wx.setStorageSync(KEYS.STATS, stats)
}

// ===== 用户导入的文章 =====
function getMyArticles() {
  return wx.getStorageSync(KEYS.ARTICLES) || []
}

function addMyArticle(article) {
  const list = getMyArticles()
  list.unshift(article)   // 新文章放最前
  wx.setStorageSync(KEYS.ARTICLES, list)
}

function deleteMyArticle(id) {
  const list = getMyArticles().filter(a => a.id !== id)
  wx.setStorageSync(KEYS.ARTICLES, list)
}

function getMyArticle(id) {
  return getMyArticles().find(a => a.id === id) || null
}

// 重置所有数据（重新恢复默认词库）
function resetAll() {
  wx.removeStorageSync(KEYS.WORDS)
  wx.removeStorageSync(KEYS.STATS)
  wx.removeStorageSync(KEYS.INITED)
  wx.removeStorageSync(KEYS.SELECTED)
  initData()
}

module.exports = {
  KEYS,
  initData,
  getAllWords,
  saveAllWords,
  getDueWords,
  getNewWords,
  lookupWord,
  cleanEmptyWords,
  getMyArticles,
  addMyArticle,
  deleteMyArticle,
  getMyArticle,
  updateWord,
  importWords,
  getStats,
  saveStats,
  getSelectedBanks,
  setSelectedBanks,
  toggleBank,
  resetAll
}
