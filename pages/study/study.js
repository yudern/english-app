// pages/study/study.js
const { getNewWords, updateWord, getStats, saveStats } = require('../../utils/storage.js')
const { review } = require('../../utils/srs.js')
const { play, destroy } = require('../../utils/audio.js')

const SESSION_SIZE = 10

Page({
  data: {
    queue: [],
    current: null,
    index: 0,
    total: 0,
    showMeaning: false,
    finished: false
  },

  onLoad() {
    const queue = getNewWords(SESSION_SIZE)
    this.setData({
      queue,
      total: queue.length,
      current: queue.length ? queue[0] : null,
      finished: queue.length === 0
    })
  },

  flip() {
    this.setData({ showMeaning: !this.data.showMeaning })
  },

  speakUS() {
    if (this.data.current) play(this.data.current.word, 'us')
  },

  speakUK() {
    if (this.data.current) play(this.data.current.word, 'uk')
  },

  speakExample() {
    if (this.data.current && this.data.current.example) play(this.data.current.example, 'us')
  },

  onUnload() {
    destroy()
  },

  // 用户评价是否认识 -> 应用 SRS 并进入下一词
  grade(e) {
    const g = e.currentTarget.dataset.grade
    const card = this.data.current
    if (!card) return

    const updated = review(card, g)
    updateWord(updated)

    // 更新统计
    const stats = getStats()
    stats.studied = (stats.studied || 0) + 1
    this.updateStreak(stats)
    saveStats(stats)

    const nextIndex = this.data.index + 1
    if (nextIndex >= this.data.queue.length) {
      this.setData({ finished: true, current: null })
    } else {
      this.setData({
        index: nextIndex,
        current: this.data.queue[nextIndex],
        showMeaning: false
      })
    }
  },

  updateStreak(stats) {
    const today = this.dayStr(Date.now())
    if (stats.lastStudyDay === today) return
    const yesterday = this.dayStr(Date.now() - 24 * 60 * 60 * 1000)
    if (stats.lastStudyDay === yesterday) {
      stats.streak = (stats.streak || 0) + 1
    } else {
      stats.streak = 1
    }
    stats.lastStudyDay = today
  },

  dayStr(ts) {
    const d = new Date(ts)
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate()
  },

  goHome() {
    wx.navigateBack()
  }
})
