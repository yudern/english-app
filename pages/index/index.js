// pages/index/index.js
const { getNewWords, getDueWords, getAllWords, getStats, getSelectedBanks } = require('../../utils/storage.js')
const { WORDBANK } = require('../../data/wordbank.js')

function bankName(key) {
  if (key === 'custom') return '我导入的词'
  return (WORDBANK[key] && WORDBANK[key].name) || key
}

function bankLabel(selected) {
  if (!selected.length) return '全部词库'
  if (selected.length === 1) return bankName(selected[0])
  return '已选 ' + selected.length + ' 个词库'
}

Page({
  data: {
    newCount: 0,
    dueCount: 0,
    totalCount: 0,
    learnedCount: 0,
    streak: 0,
    bankLabel: '全部词库'
  },

  onShow() {
    this.refresh()
  },

  refresh() {
    const all = getAllWords()
    const learned = all.filter(w => w.learned)
    const stats = getStats()
    this.setData({
      newCount: getNewWords().length,
      dueCount: getDueWords().length,
      totalCount: all.length,
      learnedCount: learned.length,
      streak: stats.streak || 0,
      bankLabel: bankLabel(getSelectedBanks())
    })
  },

  goBanks() {
    wx.navigateTo({ url: '/pages/banks/banks' })
  },

  goStudy() {
    if (this.data.newCount === 0) {
      wx.showToast({ title: '该词库没有新词了', icon: 'none' })
      return
    }
    wx.navigateTo({ url: '/pages/study/study' })
  },

  goReview() {
    if (this.data.dueCount === 0) {
      wx.showToast({ title: '暂时没有要复习的词', icon: 'none' })
      return
    }
    wx.navigateTo({ url: '/pages/review/review' })
  },

  goImport() {
    wx.navigateTo({ url: '/pages/import/import' })
  }
})
