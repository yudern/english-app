// pages/wordlist/wordlist.js
const { getAllWords, cleanEmptyWords } = require('../../utils/storage.js')

Page({
  data: {
    words: [],
    filtered: [],
    keyword: '',
    filter: 'all', // all | learned | new
    totalCount: 0,
    overflow: 0,
    emptyCount: 0   // 无释义词数量
  },

  onShow() {
    this.load()
  },

  load() {
    const words = getAllWords()
    const emptyCount = words.filter(w => !w.meaning || w.meaning.trim().length === 0).length
    this.setData({ words, emptyCount }, () => this.applyFilter())
  },

  onSearch(e) {
    this.setData({ keyword: e.detail.value }, () => this.applyFilter())
  },

  setFilter(e) {
    this.setData({ filter: e.currentTarget.dataset.filter }, () => this.applyFilter())
  },

  // 清理无释义的词（历史脏数据）
  cleanEmpty() {
    wx.showModal({
      title: '清理无释义单词',
      content: '将删除词库中 ' + this.data.emptyCount + ' 个只有英文、没有释义的词，确定？',
      success: (res) => {
        if (res.confirm) {
          const removed = cleanEmptyWords()
          wx.showToast({ title: '已清理 ' + removed + ' 个', icon: 'none' })
          this.load()
        }
      }
    })
  },

  applyFilter() {
    const kw = (this.data.keyword || '').trim().toLowerCase()
    let list = this.data.words
    if (this.data.filter === 'learned') list = list.filter(w => w.learned)
    if (this.data.filter === 'new') list = list.filter(w => !w.learned)
    if (kw) {
      list = list.filter(w =>
        w.word.toLowerCase().indexOf(kw) >= 0 ||
        (w.meaning && w.meaning.indexOf(kw) >= 0)
      )
    }
    const total = list.length
    const MAX_RENDER = 200
    const shown = list.slice(0, MAX_RENDER)
    this.setData({
      filtered: shown,
      totalCount: total,
      overflow: total > MAX_RENDER ? total - MAX_RENDER : 0
    })
  }
})
