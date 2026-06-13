// pages/articleimport/articleimport.js
const { addMyArticle } = require('../../utils/storage.js')

Page({
  data: {
    title: '',
    content: '',
    translation: '',
    autoTranslate: true   // 默认尝试自动翻译
  },

  onTitle(e) { this.setData({ title: e.detail.value }) },
  onContent(e) { this.setData({ content: e.detail.value }) },
  onTranslation(e) { this.setData({ translation: e.detail.value }) },
  toggleAuto(e) { this.setData({ autoTranslate: e.detail.value }) },

  // 按句子拆分（句号/问号/感叹号断句）
  splitSentences(text) {
    const clean = text.replace(/\s+/g, ' ').trim()
    if (!clean) return []
    const parts = clean.match(/[^.!?]+[.!?]*/g) || [clean]
    return parts.map(p => p.trim()).filter(p => p)
  },

  // 翻译单句：尝试有道接口，超时/失败返回空字符串（不阻塞）
  translateOne(text) {
    return new Promise((resolve) => {
      let done = false
      const finish = (v) => { if (!done) { done = true; resolve(v) } }
      // 3秒超时保护
      setTimeout(() => finish(''), 3000)
      wx.request({
        url: 'https://dict.youdao.com/suggest?q=' + encodeURIComponent(text) + '&le=eng&num=1&doctype=json',
        method: 'GET',
        success: (res) => {
          // suggest 接口主要查词，长句一般查不到；这里仅作尽力尝试
          let cn = ''
          try {
            const entries = res.data && res.data.data && res.data.data.entries
            if (entries && entries.length && entries[0].explain) cn = entries[0].explain
          } catch (e) {}
          finish(cn)
        },
        fail: () => finish('')
      })
    })
  },

  async doImport() {
    const title = (this.data.title || '').trim()
    const content = (this.data.content || '').trim()
    if (!content) {
      wx.showToast({ title: '请粘贴英文正文', icon: 'none' })
      return
    }
    const enList = this.splitSentences(content)
    if (enList.length === 0) {
      wx.showToast({ title: '正文为空', icon: 'none' })
      return
    }

    // 用户自己填的译文优先
    const transRaw = (this.data.translation || '').trim()
    const cnLines = transRaw ? transRaw.split('\n').map(l => l.trim()).filter(l => l) : []
    const userProvided = cnLines.length === enList.length

    let sentences
    if (userProvided) {
      // 用户逐句译文
      sentences = enList.map((en, i) => ({ en, cn: cnLines[i] }))
    } else if (transRaw) {
      // 用户给了整段译文，放第一句下
      sentences = enList.map((en, i) => ({ en, cn: i === 0 ? transRaw : '' }))
    } else if (this.data.autoTranslate) {
      // 尝试自动翻译（逐句，失败保留空）
      wx.showLoading({ title: '尝试翻译中…', mask: true })
      sentences = []
      for (let i = 0; i < enList.length; i++) {
        const cn = await this.translateOne(enList[i])
        sentences.push({ en: enList[i], cn: cn })
      }
      wx.hideLoading()
    } else {
      // 不翻译，只保留原文
      sentences = enList.map(en => ({ en, cn: '' }))
    }

    const article = {
      id: 'my_' + Date.now(),
      title: title || ('我的文章 ' + new Date().toLocaleDateString()),
      level: '自定义',
      sentences: sentences,
      glossary: [],
      custom: true
    }

    try {
      addMyArticle(article)
    } catch (e) {
      wx.showModal({ title: '保存失败', content: '文章可能过长，请缩短后重试。', showCancel: false })
      return
    }

    const gotCn = sentences.filter(s => s.cn).length
    const tip = (this.data.autoTranslate && !transRaw && gotCn === 0)
      ? '导入成功（自动翻译未成功，仅显示原文，点词仍可查义）'
      : '导入成功'
    wx.showToast({ title: tip.length > 7 ? '导入成功' : tip, icon: 'success' })
    if (tip.length > 7) {
      setTimeout(() => wx.showToast({ title: '未翻译的句子点词仍可查义', icon: 'none' }), 900)
    }
    setTimeout(() => { wx.navigateBack() }, 1200)
  }
})
