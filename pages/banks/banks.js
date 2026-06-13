// pages/banks/banks.js
const { getAllWords, getSelectedBanks, toggleBank } = require('../../utils/storage.js')
const { WORDBANK } = require('../../data/wordbank.js')

function bankName(key) {
  if (key === 'custom') return '我导入的词'
  return (WORDBANK[key] && WORDBANK[key].name) || key
}

Page({
  data: {
    banks: [],
    selected: [],     // 选中的 key 数组
    allMode: true     // 是否「全部」（未勾选任何）
  },

  onShow() {
    this.refresh()
  },

  refresh() {
    const all = getAllWords()
    const selected = getSelectedBanks()

    const map = {}
    all.forEach(w => {
      const s = w.source || 'custom'
      if (!map[s]) map[s] = { key: s, name: bankName(s), total: 0, learned: 0, checked: false }
      map[s].total++
      if (w.learned) map[s].learned++
    })
    const selSet = new Set(selected)
    const banks = Object.keys(map).map(k => {
      map[k].checked = selSet.has(k)
      return map[k]
    })

    this.setData({ banks, selected, allMode: selected.length === 0 })
  },

  toggle(e) {
    const key = e.currentTarget.dataset.key
    const sel = toggleBank(key)
    this.setData({ selected: sel, allMode: sel.length === 0 })
    // 更新对应项的勾选态
    const banks = this.data.banks.map(b => {
      if (b.key === key) b.checked = sel.indexOf(key) >= 0
      return b
    })
    this.setData({ banks })
  }
})
