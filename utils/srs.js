// utils/srs.js
// 简化版的 SM-2 间隔复习算法
// quality: 用户反馈质量 0~5（这里简化为四档）
//   'again' (忘了=0), 'hard' (困难=3), 'good' (认识=4), 'easy' (简单=5)

const DAY = 24 * 60 * 60 * 1000

function review(card, grade) {
  const q = { again: 0, hard: 3, good: 4, easy: 5 }[grade]
  let { ease, interval, repetitions } = card

  if (q < 3) {
    // 答错，重置
    repetitions = 0
    interval = 0
  } else {
    repetitions += 1
    if (repetitions === 1) {
      interval = 1
    } else if (repetitions === 2) {
      interval = 3
    } else {
      interval = Math.round(interval * ease)
    }
    // 更新难度系数
    ease = ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
    if (ease < 1.3) ease = 1.3
  }

  // again 的情况 10 分钟后再出现
  const nextReview = q < 3
    ? Date.now() + 10 * 60 * 1000
    : Date.now() + interval * DAY

  return Object.assign({}, card, {
    ease,
    interval,
    repetitions,
    nextReview,
    learned: true
  })
}

module.exports = { review }
