// pages/import/import.js
const { importWords, resetAll } = require('../../utils/storage.js')

// 单次导入条数上限。微信单 key 存储上限约 1MB，每条约 0.3KB，
// 设 2000 条留足余量，避免存储超限导致导入失败
const MAX_IMPORT = 2000
// textarea 预览最大字符数（大文件只显示预览，完整内容存在 this._rawText）
const PREVIEW_LIMIT = 3000

Page({
  data: {
    text: '',          // 输入框显示内容（大文件时为预览）
    mode: 'csv',       // csv | json
    bigFile: false,    // 是否为通过文件/剪贴板载入的大内容
    fileInfo: ''       // 文件信息提示
  },

  onLoad() {
    this._rawText = ''   // 完整原始文本（不进 data，避免 setData 超限）
  },

  // 手动输入：直接作为原始文本
  onInput(e) {
    this._rawText = e.detail.value
    this.setData({ bigFile: false, fileInfo: '' })
  },

  setMode(e) {
    this.setData({ mode: e.currentTarget.dataset.mode })
  },

  // 设置载入的内容：大文件只在输入框放预览，完整内容存 _rawText
  applyLoadedText(content, infoLabel) {
    this._rawText = content
    const isBig = content.length > PREVIEW_LIMIT
    const preview = isBig ? content.slice(0, PREVIEW_LIMIT) + '\n……（内容较大，已省略预览，点导入处理全部）' : content
    // 自动判断格式
    const trimmed = content.trim()
    const mode = (trimmed[0] === '[' || trimmed[0] === '{') ? 'json' : 'csv'
    this.setData({
      text: preview,
      mode: mode,
      bigFile: isBig,
      fileInfo: infoLabel + '：约 ' + Math.round(content.length / 1024) + ' KB'
    })
  },

  // 从剪贴板读取
  pasteFromClipboard() {
    wx.getClipboardData({
      success: (res) => {
        const data = (res.data || '').trim()
        if (!data) {
          wx.showToast({ title: '剪贴板为空', icon: 'none' })
          return
        }
        this.applyLoadedText(data, '剪贴板内容')
        wx.showToast({ title: '已读取剪贴板', icon: 'none' })
      },
      fail: () => {
        wx.showToast({ title: '读取剪贴板失败', icon: 'none' })
      }
    })
  },

  // 从微信会话选择文件
  chooseFile() {
    wx.chooseMessageFile({
      count: 1,
      type: 'file',
      extension: ['csv', 'json', 'txt'],
      success: (res) => {
        const file = res.tempFiles[0]
        if (!file) return
        const fs = wx.getFileSystemManager()
        fs.readFile({
          filePath: file.path,
          encoding: 'utf-8',
          success: (r) => {
            this.applyLoadedText(r.data || '', file.name || '文件')
            wx.showToast({ title: '已读取文件', icon: 'none' })
          },
          fail: () => {
            wx.showToast({ title: '文件读取失败', icon: 'none' })
          }
        })
      },
      fail: () => {}
    })
  },

  // 解析单行 CSV，正确处理双引号包裹和字段内逗号
  parseCSVLine(line) {
    const fields = []
    let cur = ''
    let inQuotes = false
    for (let i = 0; i < line.length; i++) {
      const ch = line[i]
      if (inQuotes) {
        if (ch === '"') {
          // 两个连续引号表示一个转义引号
          if (line[i + 1] === '"') { cur += '"'; i++ }
          else inQuotes = false
        } else {
          cur += ch
        }
      } else {
        if (ch === '"') inQuotes = true
        else if (ch === ',') { fields.push(cur); cur = '' }
        else cur += ch
      }
    }
    fields.push(cur)
    return fields.map(f => f.trim())
  },

  parseCSV(text) {
    const lines = text.split('\n')
    const result = []
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim()
      if (!line) continue
      const parts = this.parseCSVLine(line)
      const word = (parts[0] || '').trim()
      if (!word) continue
      if (word.toLowerCase() === 'word') continue  // 跳过表头
      result.push({
        word: word,
        meaning: (parts[1] || '').trim(),
        phonetic: (parts[2] || '').trim(),
        example: (parts[3] || '').trim(),
        exampleCn: (parts[4] || '').trim()
      })
      if (result.length >= MAX_IMPORT) break  // 上限保护
    }
    return result
  },

  parseJSON(text) {
    const data = JSON.parse(text)
    if (!Array.isArray(data)) {
      throw new Error('JSON 必须是数组')
    }
    return data.length > MAX_IMPORT ? data.slice(0, MAX_IMPORT) : data
  },

  doImport() {
    // 优先用完整原始文本；手动输入时 _rawText 已同步
    const text = (this._rawText || this.data.text || '').trim()
    if (!text) {
      wx.showToast({ title: '请先粘贴或选择数据', icon: 'none' })
      return
    }

    wx.showLoading({ title: '正在导入…', mask: true })

    // 用 setTimeout 让 loading 先渲染，再做耗时解析，避免界面"无反应"
    setTimeout(() => {
      let list = []
      try {
        list = this.data.mode === 'json' ? this.parseJSON(text) : this.parseCSV(text)
      } catch (err) {
        wx.hideLoading()
        wx.showModal({ title: '解析失败', content: '格式不正确：' + (err.message || ''), showCancel: false })
        return
      }

      if (list.length === 0) {
        wx.hideLoading()
        wx.showToast({ title: '没有解析到有效数据', icon: 'none' })
        return
      }

      let added = 0
      try {
        added = importWords(list)
      } catch (err) {
        wx.hideLoading()
        wx.showModal({ title: '导入失败', content: '数据量可能过大，请减少后重试。', showCancel: false })
        return
      }

      wx.hideLoading()
      const limited = list.length >= MAX_IMPORT ? '（单次最多导入 ' + MAX_IMPORT + ' 条，超出部分未处理）' : ''
      wx.showModal({
        title: '导入完成',
        content: '成功添加 ' + added + ' 个新词，跳过重复 ' + (list.length - added) + ' 个。' + limited,
        showCancel: false,
        success: () => {
          this._rawText = ''
          this.setData({ text: '', bigFile: false, fileInfo: '' })
        }
      })
    }, 50)
  },

  loadSample() {
    const sample = this.data.mode === 'json'
      ? '[\n  {"word":"hello","meaning":"你好","example":"Hello!"},\n  {"word":"world","meaning":"世界","example":"The world is big."}\n]'
      : 'hello,你好,/həˈloʊ/,Hello!,你好！\nworld,世界,/wɜːrld/,The world is big.,世界很大。'
    this._rawText = sample
    this.setData({ text: sample, bigFile: false, fileInfo: '' })
  },

  confirmReset() {
    wx.showModal({
      title: '重置确认',
      content: '将清除所有学习记录并恢复默认词库，确定？',
      success: (res) => {
        if (res.confirm) {
          resetAll()
          wx.showToast({ title: '已重置', icon: 'success' })
        }
      }
    })
  }
})
