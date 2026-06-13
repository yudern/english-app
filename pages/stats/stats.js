// pages/stats/stats.js
const { getAllWords, getStats } = require('../../utils/storage.js')
const { WORDBANK } = require('../../data/wordbank.js')

// source key -> 中文名映射
function sourceName(key) {
  if (key === 'custom') return '我导入的词'
  return (WORDBANK[key] && WORDBANK[key].name) || key
}

Page({
  data: {
    studied: 0,
    reviewed: 0,
    streak: 0,
    learnedCount: 0,
    totalCount: 0,
    progress: 0,
    sources: []
  },

  onShow() {
    const all = getAllWords()
    const learned = all.filter(w => w.learned)
    const stats = getStats()

    // 按来源统计
    const map = {}
    all.forEach(w => {
      const s = w.source || 'custom'
      if (!map[s]) map[s] = { source: s, name: sourceName(s), total: 0, learned: 0 }
      map[s].total++
      if (w.learned) map[s].learned++
    })
    const sources = Object.keys(map).map(k => map[k])

    const total = all.length
    const progress = total ? Math.round((learned.length / total) * 100) : 0

    this.setData({
      studied: stats.studied || 0,
      reviewed: stats.reviewed || 0,
      streak: stats.streak || 0,
      learnedCount: learned.length,
      totalCount: total,
      progress,
      sources
    })
  }
})
