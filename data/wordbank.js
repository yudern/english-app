// data/wordbank.js
// 内置免费词库，数据来自公开常用词汇表（CET/中高考核心词），可自由使用
// 格式: { word, phonetic, meaning, example, exampleCn }

const WORDBANK = {
  basic: {
    name: '基础高频词',
    desc: '日常常用且简单的词汇，适合入门',
    words: [
      { word: 'abandon', phonetic: "/əˈbændən/", meaning: 'v. 抛弃，放弃', example: 'They had to abandon the car.', exampleCn: '他们不得不抛弃了汽车。' },
      { word: 'ability', phonetic: "/əˈbɪləti/", meaning: 'n. 能力，才能', example: 'She has the ability to learn fast.', exampleCn: '她有快速学习的能力。' },
      { word: 'absolute', phonetic: "/ˈæbsəluːt/", meaning: 'adj. 绝对的，完全的', example: 'I have absolute trust in him.', exampleCn: '我对他有绝对的信任。' },
      { word: 'accept', phonetic: "/əkˈsept/", meaning: 'v. 接受，接纳', example: 'Please accept my apology.', exampleCn: '请接受我的道歉。' },
      { word: 'achieve', phonetic: "/əˈtʃiːv/", meaning: 'v. 完成，达到', example: 'You can achieve your goals.', exampleCn: '你能够达成你的目标。' },
      { word: 'active', phonetic: "/ˈæktɪv/", meaning: 'adj. 活跃的，积极的', example: 'He is active in sports.', exampleCn: '他在运动方面很活跃。' },
      { word: 'actual', phonetic: "/ˈæktʃuəl/", meaning: 'adj. 实际的，真实的', example: 'The actual cost was higher.', exampleCn: '实际成本更高。' },
      { word: 'address', phonetic: "/əˈdres/", meaning: 'n. 地址 v. 处理，讲话', example: 'What is your address?', exampleCn: '你的地址是什么？' },
      { word: 'advice', phonetic: "/ədˈvaɪs/", meaning: 'n. 建议，忠告', example: 'Thanks for your advice.', exampleCn: '谢谢你的建议。' },
      { word: 'afford', phonetic: "/əˈfɔːrd/", meaning: 'v. 负担得起', example: 'I cannot afford a new car.', exampleCn: '我买不起新车。' }
    ]
  },
  cet4: {
    name: 'CET-4 核心词',
    desc: '大学英语四级常考词汇',
    words: [
      { word: 'acquire', phonetic: "/əˈkwaɪər/", meaning: 'v. 获得，习得', example: 'He acquired useful skills.', exampleCn: '他习得了有用的技能。' },
      { word: 'analysis', phonetic: "/əˈnæləsɪs/", meaning: 'n. 分析', example: 'The analysis took two days.', exampleCn: '这项分析用了两天。' },
      { word: 'approach', phonetic: "/əˈproʊtʃ/", meaning: 'n. 方法 v. 接近', example: 'We need a new approach.', exampleCn: '我们需要新的方法。' },
      { word: 'available', phonetic: "/əˈveɪləbl/", meaning: 'adj. 可用的，可获得的', example: 'Tickets are still available.', exampleCn: '票仍然可以买到。' },
      { word: 'benefit', phonetic: "/ˈbenɪfɪt/", meaning: 'n./v. 好处，有益于', example: 'Exercise benefits health.', exampleCn: '锻炼有益于健康。' },
      { word: 'category', phonetic: "/ˈkætəɡɔːri/", meaning: 'n. 类别，种类', example: 'Sort them into categories.', exampleCn: '把它们分类整理。' },
      { word: 'circumstance', phonetic: "/ˈsɜːrkəmstæns/", meaning: 'n. 情况，环境', example: 'Under no circumstances give up.', exampleCn: '无论如何都不要放弃。' },
      { word: 'consequence', phonetic: "/ˈkɒnsəkwens/", meaning: 'n. 后果，结果', example: 'Think about the consequences.', exampleCn: '考虑一下后果。' },
      { word: 'considerable', phonetic: "/kənˈsɪdərəbl/", meaning: 'adj. 相当大的', example: 'It took considerable effort.', exampleCn: '这花费了相当大的努力。' },
      { word: 'demonstrate', phonetic: "/ˈdemənstreɪt/", meaning: 'v. 证明，演示', example: 'Let me demonstrate the method.', exampleCn: '让我演示这个方法。' }
    ]
  },
  cet6: {
    name: 'CET-6 核心词',
    desc: '大学英语六级高级词汇',
    words: [
      { word: 'abolish', phonetic: "/əˈbɒlɪʃ/", meaning: 'v. 废除，取消', example: 'They voted to abolish the law.', exampleCn: '他们投票废除该法律。' },
      { word: 'accumulate', phonetic: "/əˈkjuːmjəleɪt/", meaning: 'v. 积累，积攒', example: 'Dust accumulated on the shelf.', exampleCn: '灰尘在架子上积攒。' },
      { word: 'adequate', phonetic: "/ˈædɪkwət/", meaning: 'adj. 足够的，适当的', example: 'We have adequate supplies.', exampleCn: '我们有足够的物资。' },
      { word: 'allocate', phonetic: "/ˈæləkeɪt/", meaning: 'v. 分配，分派', example: 'Resources were allocated fairly.', exampleCn: '资源被公平分配。' },
      { word: 'ambiguous', phonetic: "/æmˈbɪɡjuəs/", meaning: 'adj. 模糊不清的', example: 'His answer was ambiguous.', exampleCn: '他的回答模糊不清。' },
      { word: 'compatible', phonetic: "/kəmˈpætəbl/", meaning: 'adj. 兼容的，合得来的', example: 'The software is compatible.', exampleCn: '这款软件是兼容的。' },
      { word: 'comprehensive', phonetic: "/ˌkɒmprɪˈhensɪv/", meaning: 'adj. 全面的，综合的', example: 'A comprehensive report.', exampleCn: '一份全面的报告。' },
      { word: 'controversial', phonetic: "/ˌkɒntrəˈvɜːrʃl/", meaning: 'adj. 有争议的', example: 'A controversial decision.', exampleCn: '一个有争议的决定。' },
      { word: 'diminish', phonetic: "/dɪˈmɪnɪʃ/", meaning: 'v. 减少，减弱', example: 'The pain gradually diminished.', exampleCn: '疼痛逐渐减弱。' },
      { word: 'eliminate', phonetic: "/ɪˈlɪmɪneɪt/", meaning: 'v. 消除，淘汰', example: 'We must eliminate errors.', exampleCn: '我们必须消除错误。' }
    ]
  },
  pteCore: {
    name: 'PTE 核心高频词',
    desc: 'PTE 考试常考的高频实用词汇',
    words: [
      { word: 'accommodate', phonetic: "/əˈkɒmədeɪt/", meaning: 'v. 容纳，提供住宿', example: 'The hotel can accommodate 300 guests.', exampleCn: '这家酒店能容纳 300 位客人。' },
      { word: 'acknowledge', phonetic: "/əkˈnɒlɪdʒ/", meaning: 'v. 承认，致谢', example: 'She acknowledged her mistake.', exampleCn: '她承认了自己的错误。' },
      { word: 'adapt', phonetic: "/əˈdæpt/", meaning: 'v. 适应，改编', example: 'Animals adapt to their environment.', exampleCn: '动物会适应它们的环境。' },
      { word: 'anticipate', phonetic: "/ænˈtɪsɪpeɪt/", meaning: 'v. 预期，预料', example: 'We anticipate strong demand.', exampleCn: '我们预期需求强劲。' },
      { word: 'appropriate', phonetic: "/əˈprəʊpriət/", meaning: 'adj. 适当的，合适的', example: 'Wear appropriate clothes for the interview.', exampleCn: '面试要穿合适的衣服。' },
      { word: 'assess', phonetic: "/əˈses/", meaning: 'v. 评估，评定', example: 'Teachers assess students regularly.', exampleCn: '老师会定期评估学生。' },
      { word: 'assume', phonetic: "/əˈsjuːm/", meaning: 'v. 假定，承担', example: 'Do not assume the answer is correct.', exampleCn: '不要假定答案是正确的。' },
      { word: 'comprise', phonetic: "/kəmˈpraɪz/", meaning: 'v. 包含，构成', example: 'The team comprises five members.', exampleCn: '这个团队由五名成员构成。' },
      { word: 'consistent', phonetic: "/kənˈsɪstənt/", meaning: 'adj. 一致的，始终如一的', example: 'Her work is consistent and reliable.', exampleCn: '她的工作始终如一、可靠。' },
      { word: 'contribute', phonetic: "/kənˈtrɪbjuːt/", meaning: 'v. 贡献，捐助', example: 'Everyone can contribute ideas.', exampleCn: '每个人都可以贡献想法。' },
      { word: 'distribute', phonetic: "/dɪˈstrɪbjuːt/", meaning: 'v. 分发，分配', example: 'They distribute food to the poor.', exampleCn: '他们向穷人分发食物。' },
      { word: 'efficient', phonetic: "/ɪˈfɪʃnt/", meaning: 'adj. 高效的，有效率的', example: 'This is an efficient method.', exampleCn: '这是一个高效的方法。' },
      { word: 'enhance', phonetic: "/ɪnˈhɑːns/", meaning: 'v. 提高，增强', example: 'Reading can enhance your vocabulary.', exampleCn: '阅读能增强你的词汇量。' },
      { word: 'establish', phonetic: "/ɪˈstæblɪʃ/", meaning: 'v. 建立，确立', example: 'They established the company in 2010.', exampleCn: '他们在 2010 年创立了公司。' },
      { word: 'maintain', phonetic: "/meɪnˈteɪn/", meaning: 'v. 维持，保养', example: 'It is important to maintain good health.', exampleCn: '保持身体健康很重要。' }
    ]
  },
  pteAcademic: {
    name: 'PTE 学术词汇',
    desc: 'PTE 学术写作与阅读常见词汇',
    words: [
      { word: 'analyze', phonetic: "/ˈænəlaɪz/", meaning: 'v. 分析', example: 'Scientists analyze the data carefully.', exampleCn: '科学家仔细分析数据。' },
      { word: 'approximate', phonetic: "/əˈprɒksɪmət/", meaning: 'adj. 大约的，近似的', example: 'The approximate cost is fifty dollars.', exampleCn: '大约的费用是五十美元。' },
      { word: 'conclude', phonetic: "/kənˈkluːd/", meaning: 'v. 得出结论，结束', example: 'The study concluded that exercise helps.', exampleCn: '研究得出锻炼有益的结论。' },
      { word: 'derive', phonetic: "/dɪˈraɪv/", meaning: 'v. 源于，获得', example: 'The word derives from Latin.', exampleCn: '这个词源于拉丁语。' },
      { word: 'evident', phonetic: "/ˈevɪdənt/", meaning: 'adj. 明显的，显而易见的', example: 'It was evident that he was tired.', exampleCn: '很明显他累了。' },
      { word: 'fundamental', phonetic: "/ˌfʌndəˈmentl/", meaning: 'adj. 基础的，根本的', example: 'Reading is a fundamental skill.', exampleCn: '阅读是一项基础技能。' },
      { word: 'hypothesis', phonetic: "/haɪˈpɒθəsɪs/", meaning: 'n. 假设，假说', example: 'The experiment tested the hypothesis.', exampleCn: '这个实验检验了该假设。' },
      { word: 'implement', phonetic: "/ˈɪmplɪment/", meaning: 'v. 实施，执行', example: 'The school will implement new rules.', exampleCn: '学校将实施新规定。' },
      { word: 'phenomenon', phonetic: "/fəˈnɒmɪnən/", meaning: 'n. 现象', example: 'Climate change is a global phenomenon.', exampleCn: '气候变化是一个全球性现象。' },
      { word: 'preliminary', phonetic: "/prɪˈlɪmɪnəri/", meaning: 'adj. 初步的，预备的', example: 'These are preliminary results.', exampleCn: '这些是初步结果。' },
      { word: 'previous', phonetic: "/ˈpriːviəs/", meaning: 'adj. 先前的，以前的', example: 'See the previous chapter for details.', exampleCn: '详情请见前一章。' },
      { word: 'significant', phonetic: "/sɪɡˈnɪfɪkənt/", meaning: 'adj. 重要的，显著的', example: 'There was a significant improvement.', exampleCn: '有了显著的改善。' },
      { word: 'subsequent', phonetic: "/ˈsʌbsɪkwənt/", meaning: 'adj. 随后的，后来的', example: 'Subsequent events proved him right.', exampleCn: '随后的事件证明他是对的。' },
      { word: 'sufficient', phonetic: "/səˈfɪʃnt/", meaning: 'adj. 充足的，足够的', example: 'We have sufficient time to finish.', exampleCn: '我们有充足的时间完成。' },
      { word: 'tendency', phonetic: "/ˈtendənsi/", meaning: 'n. 趋势，倾向', example: 'There is a tendency to overeat.', exampleCn: '有一种暴饮暴食的倾向。' }
    ]
  }
}

module.exports = { WORDBANK }
