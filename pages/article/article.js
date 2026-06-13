// pages/article/article.js
const { ARTICLES } = require('../../data/articles.js')
const { importWords, lookupWord, getMyArticle } = require('../../utils/storage.js')
const { play, destroy } = require('../../utils/audio.js')

Page({
  data: {
    article: null,
    sentences: [],     // 每句: { en, cn, tokens:[{key,text,word,clickable}] }
    showPopup: false,
    popupWord: '',
    popupMeaning: '',
    popupPhonetic: '',
    loadingMeaning: false
  },

  onLoad(query) {
    const id = query.id
    // 先找内置文章，再找用户导入的文章
    const article = ARTICLES.find(a => a.id === id) || getMyArticle(id)
    if (!article) {
      wx.showToast({ title: '文章不存在', icon: 'none' })
      return
    }
    this.setData({ article, sentences: this.buildSentences(article) })
  },

  // 把每句拆成可点击的词（任意英文词都可点）
  buildSentences(article) {
    return article.sentences.map((s, si) => {
      const tokens = s.en.split(' ').map((p, i) => {
        const clean = p.replace(/[^a-zA-Z'-]/g, '').toLowerCase()
        return {
          key: si + '_' + i,
          text: p,
          word: clean,
          clickable: clean.length > 0   // 只要含字母就可点
        }
      })
      return { en: s.en, cn: s.cn, tokens: tokens, index: si }
    })
  },

  // 点击任意词：先查本地词库，查不到再尝试在线查
  tapWord(e) {
    const t = e.currentTarget.dataset.token
    if (!t || !t.clickable || !t.word) return

    const local = lookupWord(t.word)
    if (local) {
      this.setData({
        showPopup: true,
        popupWord: t.word,
        popupMeaning: local.meaning,
        popupPhonetic: local.phonetic,
        loadingMeaning: false
      })
      return
    }

    // 本地没有：先弹窗显示"查询中"，再尝试在线查
    this.setData({
      showPopup: true,
      popupWord: t.word,
      popupMeaning: '',
      popupPhonetic: '',
      loadingMeaning: true
    })
    this.queryOnline(t.word)
  },

  // 在线查词（有道 suggest 接口，免密钥）。失败也不影响——仍可发音、加入词库
  queryOnline(word) {
    wx.request({
      url: 'https://dict.youdao.com/suggest?q=' + encodeURIComponent(word) + '&le=eng&num=1&doctype=json',
      method: 'GET',
      success: (res) => {
        let meaning = ''
        try {
          const entries = res.data && res.data.data && res.data.data.entries
          if (entries && entries.length) {
            // 找到与查询词匹配的条目
            const match = entries.find(en => en.entry && en.entry.toLowerCase() === word) || entries[0]
            meaning = match.explain || ''
          }
        } catch (e) {}
        if (this.data.popupWord === word) {
          this.setData({
            popupMeaning: meaning || '（未查到释义，可点发音或自行查询）',
            loadingMeaning: false
          })
        }
      },
      fail: () => {
        if (this.data.popupWord === word) {
          this.setData({
            popupMeaning: '（网络查询失败，仍可发音；加入词库后可补充释义）',
            loadingMeaning: false
          })
        }
      }
    })
  },

  closePopup() {
    this.setData({ showPopup: false })
  },

  noop() {},

  speakPopupUS() {
    if (this.data.popupWord) play(this.data.popupWord, 'us')
  },

  speakPopupUK() {
    if (this.data.popupWord) play(this.data.popupWord, 'uk')
  },

  addToWords() {
    // 判断是否有有效释义（占位提示以「（」开头，不算有效）
    const raw = this.data.popupMeaning || ''
    const hasMeaning = raw && raw[0] !== '（' && raw.trim().length > 0

    if (!hasMeaning) {
      // 没有释义就不加入——避免词库里出现只有英文没释义的词
      wx.showModal({
        title: '暂无释义',
        content: '没有查到「' + this.data.popupWord + '」的释义，未加入词库。可先点发音，或稍后在网络好时再试。',
        showCancel: false,
        confirmText: '知道了'
      })
      return
    }

    const added = importWords([{
      word: this.data.popupWord,
      meaning: raw,
      phonetic: this.data.popupPhonetic
    }])
    wx.showToast({ title: added ? '已加入词库' : '词库中已有', icon: 'none' })
    this.setData({ showPopup: false })
  },

  onUnload() {
    destroy()
  }
})
