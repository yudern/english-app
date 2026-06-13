// utils/audio.js
// 单词发音：有道词典 dictvoice 接口（免费、无需密钥、对单词稳定）
//   美式 type=0，英式 type=1
//
// 部署需在后台「开发设置 - 服务器域名 - downloadFile 合法域名」添加：
//   https://dict.youdao.com
//
// 注：句子整段朗读因依赖的第三方合成接口在多数网络下不稳定，已移除；
//     阅读改为点击单词逐个发音 + 查释义，体验更可靠。

let audioCtx = null

function ensureCtx() {
  if (!audioCtx) {
    audioCtx = wx.createInnerAudioContext()
    audioCtx.obeyMuteSwitch = false   // iOS 静音键下也能播
    audioCtx.onError((err) => {
      console.error('audio error', err)
      wx.showToast({ title: '发音加载失败，请检查网络/域名配置', icon: 'none' })
    })
  }
  return audioCtx
}

function playRaw(url) {
  const ctx = ensureCtx()
  try { ctx.stop() } catch (e) {}
  ctx.src = url
  ctx.play()
}

// 播放单词，支持口音。text: 文本; accent: 'us'(默认) | 'uk'
function play(text, accent) {
  if (!text) return
  const clean = String(text).replace(/\s+/g, ' ').trim()
  if (!clean) return
  const type = (accent === 'uk') ? 1 : 0
  const url = 'https://dict.youdao.com/dictvoice?audio=' + encodeURIComponent(clean) + '&type=' + type
  playRaw(url)
}

// 兼容旧调用
function playWord(word, typeNum) {
  play(word, typeNum === 1 ? 'uk' : 'us')
}

function destroy() {
  if (audioCtx) {
    try { audioCtx.destroy() } catch (e) {}
    audioCtx = null
  }
}

module.exports = { play, playWord, destroy }
