// pages/reading/reading.js
const { ARTICLES } = require('../../data/articles.js')
const { getMyArticles, deleteMyArticle } = require('../../utils/storage.js')

Page({
  data: { myArticles: [], articles: [] },

  onShow() {
    this.refresh()
  },

  refresh() {
    const builtin = ARTICLES.map(a => ({
      id: a.id, title: a.title, level: a.level,
      preview: a.sentences && a.sentences.length ? a.sentences[0].en : '',
      custom: false
    }))
    const mine = getMyArticles().map(a => ({
      id: a.id, title: a.title, level: a.level || '自定义',
      preview: a.sentences && a.sentences.length ? a.sentences[0].en : '',
      custom: true
    }))
    this.setData({ articles: builtin, myArticles: mine })
  },

  openArticle(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/article/article?id=' + id })
  },

  goImport() {
    wx.navigateTo({ url: '/pages/articleimport/articleimport' })
  },

  deleteArticle(e) {
    const id = e.currentTarget.dataset.id
    wx.showModal({
      title: '删除文章',
      content: '确定删除这篇导入的文章吗？',
      success: (res) => {
        if (res.confirm) {
          deleteMyArticle(id)
          this.refresh()
        }
      }
    })
  }
})
