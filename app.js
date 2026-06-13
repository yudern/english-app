// app.js
const { initData } = require('./utils/storage.js')

App({
  globalData: {
    version: '1.0.0'
  },

  onLaunch() {
    // 初始化存储，首次启动时导入内置词库
    initData()
  }
})
