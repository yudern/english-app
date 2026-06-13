// pages/review/review.js
const { getDueWords, updateWord, getStats, saveStats } = require('../../utils/storage.js')
const { review } = require('../../utils/srs.js')
const { play, destroy } = require('../../utils/audio.js')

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
    const queue = getDueWords()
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

  grade(e) {
    const g = e.currentTarget.dataset.grade
    const card = this.data.current
    if (!card) return

    const updated = review(card, g)
    updateWord(updated)

    const stats = getStats()
    stats.reviewed = (stats.reviewed || 0) + 1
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

  goHome() {
    wx.navigateBack()
  }
})
