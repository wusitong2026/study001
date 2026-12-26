import type { Unit, Word, WordSource } from '../types/word'

/** 单元/分类：1-5 为课本内（七年级~九年级），6-7 为课外拓展 */
export const UNITS: Unit[] = [
  { id: 1, name: '七年级' },
  { id: 2, name: '七年级下' },
  { id: 3, name: '八年级' },
  { id: 4, name: '八年级下' },
  { id: 5, name: '九年级' },
  { id: 6, name: '课外·阅读高频' },
  { id: 7, name: '课外·中考拓展' }
]

/** 每个词族 4 个易混/近义词，作为四选一的干扰项来源 */
type Row = [string, string, string, string, string, string, string, string, number, string, WordSource]

const rows: Row[] = [
  // ── 课本内 100 词（中考核心，易混词族辨析）──
  // 借还
  ['borrow', '/ˈbɒrəʊ/', 'v.', '借入', 'May I borrow your ruler?', '我可以借你的尺子吗？', '📥', '借还', 2, 'borrow：从别人那里借进来', 'textbook'],
  ['lend', '/lend/', 'v.', '借给', 'Could you lend me a hand?', '你能帮我一下吗？', '📤', '借还', 2, 'lend：把自己的借给别人', 'textbook'],
  ['keep', '/kiːp/', 'v.', '保留；借用（多久）', 'You can keep the book for two weeks.', '这本书你可以借两周。', '📦', '借还', 2, '表示「借多久」要用延续性动词 keep', 'textbook'],
  ['return', '/rɪˈtɜːn/', 'v.', '归还', 'Please return the book on time.', '请按时还书。', '↩️', '借还', 2, 're-（回）+ turn（转）= 转回去', 'textbook'],
  // 花费
  ['spend', '/spend/', 'v.', '花费（时间/钱）', 'I spend an hour reading every day.', '我每天花一小时读书。', '⏳', '花费', 2, '主语是人：spend ... on / doing', 'textbook'],
  ['cost', '/kɒst/', 'v.', '花费（钱）', 'The dictionary cost me 50 yuan.', '这本词典花了我 50 元。', '💰', '花费', 2, '主语是物，不能用「人」作宾语', 'textbook'],
  ['take', '/teɪk/', 'v.', '花费（时间）', 'It takes me ten minutes to walk there.', '走路去那儿要十分钟。', '🕒', '花费', 2, 'It takes sb. + 时间 + to do', 'textbook'],
  ['pay', '/peɪ/', 'v.', '支付', 'I paid 20 yuan for the ticket.', '我付了 20 元买票。', '🧾', '花费', 2, 'pay ... for ... 为某物付款', 'textbook'],
  // 说
  ['say', '/seɪ/', 'v.', '说（内容）', 'He said he was busy.', '他说他很忙。', '💬', '说', 1, 'say 后接说的具体内容', 'textbook'],
  ['speak', '/spiːk/', 'v.', '说（语言）', 'She speaks English well.', '她英语说得很好。', '🗣️', '说', 1, 'speak + 语言名称', 'textbook'],
  ['tell', '/tel/', 'v.', '告诉；讲述', 'Tell me the truth, please.', '请告诉我真相。', '📢', '说', 1, 'tell sb. sth. 接双宾语', 'textbook'],
  ['talk', '/tɔːk/', 'v.', '交谈', 'We talked about the film.', '我们聊了那部电影。', '👥', '说', 1, 'talk about / with 侧重「交谈」', 'textbook'],
  // 看
  ['look', '/lʊk/', 'v.', '看（动作）', 'Look at the blackboard.', '看黑板。', '👀', '看', 1, '强调「看」的动作，后接 at', 'textbook'],
  ['see', '/siː/', 'v.', '看见（结果）', 'I saw a bird in the tree.', '我看见树上有一只鸟。', '👁️', '看', 1, '强调「看见」的结果', 'textbook'],
  ['watch', '/wɒtʃ/', 'v.', '观看（动态画面）', 'They watched a football match.', '他们看了一场足球赛。', '📺', '看', 1, '看比赛、电视等会变化的画面', 'textbook'],
  ['notice', '/ˈnəʊtɪs/', 'v.', '注意到', 'Did you notice the sign?', '你注意到那个标志了吗？', '🔍', '看', 1, '强调察觉到细节', 'textbook'],
  // 听
  ['hear', '/hɪə/', 'v.', '听见（结果）', "I can't hear you clearly.", '我听不清你说的话。', '👂', '听', 1, '强调「听见」的结果', 'textbook'],
  ['listen', '/ˈlɪsn/', 'v.', '听（动作）', 'Listen to the tape carefully.', '仔细听录音。', '🎧', '听', 1, '强调「听」的动作，后接 to', 'textbook'],
  ['sound', '/saʊnd/', 'v.', '听起来', 'That sounds like a good idea.', '那听起来是个好主意。', '🔊', '听', 1, '系动词，后接形容词或 like', 'textbook'],
  ['voice', '/vɔɪs/', 'n.', '嗓音', 'She has a sweet voice.', '她嗓音甜美。', '🎤', '听', 1, '专指人的声音，区别于 sound 泛指声响', 'textbook'],
  // 穿戴
  ['wear', '/weə/', 'v.', '穿着（状态）', 'He wears a blue jacket today.', '他今天穿着蓝夹克。', '🧥', '穿戴', 2, '表示「穿着」的状态', 'textbook'],
  ['dress', '/dres/', 'v.', '给……穿衣', 'She dressed her son quickly.', '她很快给儿子穿好衣服。', '👗', '穿戴', 2, 'dress sb.：宾语是人', 'textbook'],
  ['carry', '/ˈkæri/', 'v.', '携带；搬运', 'Could you carry this box?', '你能搬这个箱子吗？', '🧳', '穿戴', 2, '强调「搬运/随身携带」', 'textbook'],
  ['fit', '/fɪt/', 'v.', '合身', "This coat doesn't fit me.", '这件外套不合身。', '👕', '穿戴', 2, '指尺寸、大小合适', 'textbook'],
  // 到达
  ['arrive', '/əˈraɪv/', 'v.', '到达', 'We arrived at the station late.', '我们很晚才到车站。', '🚉', '到达', 2, 'arrive at / in + 地点', 'textbook'],
  ['reach', '/riːtʃ/', 'v.', '到达；够到', 'They reached the top at noon.', '他们中午登顶。', '🏔️', '到达', 2, '及物动词，直接接地点，不加介词', 'textbook'],
  ['attend', '/əˈtend/', 'v.', '出席；参加', 'All students attended the meeting.', '全体学生参加了会议。', '🪑', '到达', 2, '正式「出席」会议或课程', 'textbook'],
  ['enter', '/ˈentə/', 'v.', '进入', 'He entered the room quietly.', '他悄悄走进房间。', '🚪', '到达', 2, '及物动词，不说 enter into', 'textbook'],
  // 给予
  ['give', '/ɡɪv/', 'v.', '给', 'She gave me a book.', '她给了我一本书。', '🎁', '给予', 3, 'give sb. sth. = give sth. to sb.', 'textbook'],
  ['offer', '/ˈɒfə/', 'v.', '主动提供', 'He offered to help me.', '他主动提出帮我。', '🤝', '给予', 3, 'offer to do：主动提出做某事', 'textbook'],
  ['provide', '/prəˈvaɪd/', 'v.', '提供', 'The school provides free lunch.', '学校提供免费午餐。', '🍱', '给予', 3, 'provide sb. with sth.', 'textbook'],
  ['supply', '/səˈplaɪ/', 'v.', '供应', 'The farm supplies milk to the city.', '农场向城市供应牛奶。', '🥛', '给予', 3, '侧重「持续、大量地供应」', 'textbook'],
  // 建议
  ['suggest', '/səˈdʒest/', 'v.', '建议', 'I suggest going there by bus.', '我建议坐公交去。', '💡', '建议', 3, 'suggest doing，不能接 to do', 'textbook'],
  ['advise', '/ədˈvaɪz/', 'v.', '劝告；建议', 'The doctor advised me to rest.', '医生建议我休息。', '🩺', '建议', 3, 'advise sb. to do', 'textbook'],
  ['encourage', '/ɪnˈkʌrɪdʒ/', 'v.', '鼓励', 'My teacher encouraged me to try.', '老师鼓励我试一试。', '🙌', '建议', 3, 'encourage sb. to do', 'textbook'],
  ['persuade', '/pəˈsweɪd/', 'v.', '说服', 'I persuaded him to change his mind.', '我说服他改变了主意。', '🗣️', '建议', 3, '强调「说服并成功」', 'textbook'],
  // 影响
  ['affect', '/əˈfekt/', 'v.', '影响', 'The rain affected our plan.', '下雨影响了我们的计划。', '🌧️', '影响', 3, '动词，多指产生直接影响', 'textbook'],
  ['influence', '/ˈɪnfluəns/', 'v./n.', '影响', 'His words influenced me deeply.', '他的话深深影响了我。', '🌊', '影响', 3, '多指长期、潜移默化的作用', 'textbook'],
  ['impress', '/ɪmˈpres/', 'v.', '使印象深刻', 'Her speech impressed everyone.', '她的演讲打动了所有人。', '✨', '影响', 3, 'impress sb. with sth.', 'textbook'],
  ['inspire', '/ɪnˈspaɪə/', 'v.', '激励；启发', 'The story inspired me to work harder.', '这个故事激励我更努力。', '🔥', '影响', 3, '激发灵感或斗志', 'textbook'],
  // 改变
  ['change', '/tʃeɪndʒ/', 'v.', '改变', 'Nothing can change his mind.', '什么也改变不了他的想法。', '🔄', '改变', 3, '通用词，指任何变化', 'textbook'],
  ['improve', '/ɪmˈpruːv/', 'v.', '改善；提高', 'Reading improves your English.', '阅读能提高你的英语。', '📈', '改变', 3, '向「更好」的方向变化', 'textbook'],
  ['develop', '/dɪˈveləp/', 'v.', '发展；培养', 'He developed a good habit.', '他养成了好习惯。', '🌱', '改变', 3, '从无到有、逐步成长', 'textbook'],
  ['progress', '/ˈprəʊɡres/', 'v./n.', '进步', 'You have made great progress.', '你进步很大。', '🚀', '改变', 3, 'make progress 固定搭配', 'textbook'],
  // 决定
  ['decide', '/dɪˈsaɪd/', 'v.', '决定', 'We decided to leave early.', '我们决定早点出发。', '⚖️', '决定', 3, 'decide to do', 'textbook'],
  ['determine', '/dɪˈtɜːmɪn/', 'v.', '决心；确定', 'She determined to win the game.', '她决心赢下比赛。', '🎯', '决定', 3, '比 decide 更坚定、正式', 'textbook'],
  ['choose', '/tʃuːz/', 'v.', '选择', 'Choose the best answer.', '选出最佳答案。', '🅰️', '决定', 3, '从多个选项中挑出', 'textbook'],
  ['select', '/sɪˈlekt/', 'v.', '精选', 'The teacher selected five students.', '老师挑选了五名学生。', '✅', '决定', 3, '强调「仔细筛选」', 'textbook'],
  // 记忆
  ['remember', '/rɪˈmembə/', 'v.', '记得', 'Remember to lock the door.', '记得锁门。', '🧠', '记忆', 4, 'remember to do：记得去做', 'textbook'],
  ['forget', '/fəˈɡet/', 'v.', '忘记', 'I forgot his name.', '我忘了他的名字。', '🫥', '记忆', 4, 'forget doing：忘了做过某事', 'textbook'],
  ['remind', '/rɪˈmaɪnd/', 'v.', '提醒；使想起', 'This photo reminds me of my childhood.', '这张照片让我想起童年。', '🔔', '记忆', 4, 'remind sb. of sth.', 'textbook'],
  ['recall', '/rɪˈkɔːl/', 'v.', '回忆起', "I can't recall his address.", '我想不起他的地址。', '⏪', '记忆', 4, '较正式，刻意回想', 'textbook'],
  // 学习
  ['learn', '/lɜːn/', 'v.', '学会；得知', 'I learned to swim last summer.', '我去年夏天学会了游泳。', '📚', '学习', 1, '强调「学会」的结果', 'textbook'],
  ['study', '/ˈstʌdɪ/', 'v.', '学习；研究', 'She studies hard for the exam.', '她为考试刻苦学习。', '✍️', '学习', 1, '强调「学习」的过程', 'textbook'],
  ['review', '/rɪˈvjuː/', 'v.', '复习；回顾', 'Review your notes before bed.', '睡前复习笔记。', '📝', '学习', 1, 're-（再）+ view（看）', 'textbook'],
  ['practise', '/ˈpræktɪs/', 'v.', '练习', 'You need to practise speaking.', '你需要练习口语。', '🎹', '学习', 1, '后接 doing，英式拼写', 'textbook'],
  // 解释
  ['explain', '/ɪkˈspleɪn/', 'v.', '解释', 'Can you explain this word?', '你能解释一下这个词吗？', '🗨️', '解释', 4, 'explain sth. to sb.', 'textbook'],
  ['describe', '/dɪˈskraɪb/', 'v.', '描述', 'Describe the picture in English.', '用英语描述这张图。', '🖼️', '解释', 4, '侧重「描绘」外貌或情形', 'textbook'],
  ['express', '/ɪkˈspres/', 'v.', '表达', 'He expressed his thanks.', '他表达了谢意。', '💌', '解释', 4, '把想法或感情说出来', 'textbook'],
  ['introduce', '/ˌɪntrəˈdjuːs/', 'v.', '介绍；引进', 'Let me introduce my friend.', '让我介绍一下我的朋友。', '🤝', '解释', 4, 'introduce sb. to sb.', 'textbook'],
  // 讨论
  ['discuss', '/dɪˈskʌs/', 'v.', '讨论', 'We discussed the plan.', '我们讨论了计划。', '🗣️', '讨论', 4, '及物动词，不接 about', 'textbook'],
  ['argue', '/ˈɑːɡjuː/', 'v.', '争论', 'They argued about the rules.', '他们为规则争论。', '⚡', '讨论', 4, '侧重「持不同意见争执」', 'textbook'],
  ['debate', '/dɪˈbeɪt/', 'v.', '辩论', 'The class debated the topic.', '全班就这个话题辩论。', '🏛️', '讨论', 4, '正式、有组织的辩论', 'textbook'],
  ['mention', '/ˈmenʃn/', 'v.', '提到', 'He mentioned your name.', '他提到了你的名字。', '📌', '讨论', 4, '顺带提起，不展开', 'textbook'],
  // 发现
  ['discover', '/dɪˈskʌvə/', 'v.', '发现（已存在）', 'Scientists discovered a new star.', '科学家发现了一颗新星。', '🔭', '发现', 4, '发现原本就存在的东西', 'textbook'],
  ['invent', '/ɪnˈvent/', 'v.', '发明', 'Who invented the telephone?', '谁发明了电话？', '💡', '发现', 4, '创造出原本没有的东西', 'textbook'],
  ['create', '/kriˈeɪt/', 'v.', '创造', 'The artist created a beautiful painting.', '画家创作了一幅美画。', '🎨', '发现', 4, '强调「创作、产生」', 'textbook'],
  ['find', '/faɪnd/', 'v.', '找到', "I can't find my keys.", '我找不到钥匙了。', '🔎', '发现', 4, '强调「找到」的结果', 'textbook'],
  // 保护
  ['protect', '/prəˈtekt/', 'v.', '保护', 'We should protect wild animals.', '我们该保护野生动物。', '🛡️', '保护', 4, 'protect ... from ... 使免受', 'textbook'],
  ['prevent', '/prɪˈvent/', 'v.', '阻止；预防', 'Nothing can prevent him from going.', '什么都拦不住他去。', '🚫', '保护', 4, 'prevent sb. from doing', 'textbook'],
  ['guard', '/ɡɑːd/', 'v.', '守卫', 'Soldiers guard the gate.', '士兵守卫大门。', '🪖', '保护', 4, '站岗看守，防备攻击', 'textbook'],
  ['defend', '/dɪˈfend/', 'v.', '辩护；防卫', 'He defended his opinion.', '他为自己的观点辩护。', '⚔️', '保护', 4, '用言语或行动抵御', 'textbook'],
  // 接受
  ['accept', '/əkˈsept/', 'v.', '接受（主动）', 'She accepted the invitation.', '她接受了邀请。', '🤲', '接受', 4, '主观上「愿意接受」', 'textbook'],
  ['receive', '/rɪˈsiːv/', 'v.', '收到（客观）', 'I received a letter yesterday.', '我昨天收到一封信。', '📨', '接受', 4, '客观「收到」，不一定愿意', 'textbook'],
  ['refuse', '/rɪˈfjuːz/', 'v.', '拒绝', 'He refused to answer.', '他拒绝回答。', '🙅', '接受', 4, 'refuse to do', 'textbook'],
  ['reject', '/rɪˈdʒekt/', 'v.', '驳回；摒弃', 'The plan was rejected.', '这个方案被否决了。', '🗑️', '接受', 4, '比 refuse 更正式、坚决', 'textbook'],
  // 期望
  ['expect', '/ɪkˈspekt/', 'v.', '预料；期待', 'I expect him to come soon.', '我预计他很快会来。', '⏳', '期望', 5, '认为「很可能会发生」', 'textbook'],
  ['hope', '/həʊp/', 'v.', '希望', 'I hope you feel better.', '希望你早点好起来。', '🌈', '期望', 5, '可接从句，不说 hope sb. to do', 'textbook'],
  ['wish', '/wɪʃ/', 'v.', '祝愿；希望', 'I wish I were taller.', '我希望自己更高些。', '🕯️', '期望', 5, '接虚拟语气表难以实现的愿望', 'textbook'],
  ['desire', '/dɪˈzaɪə/', 'v.', '渴望', 'She desires success.', '她渴望成功。', '🔥', '期望', 5, '比 want 更强烈、书面', 'textbook'],
  // 需要
  ['need', '/niːd/', 'v.', '需要', 'We need more water.', '我们需要更多水。', '🧴', '需要', 5, '通用词，need to do', 'textbook'],
  ['require', '/rɪˈkwaɪə/', 'v.', '要求；需要', 'This job requires patience.', '这份工作需要耐心。', '📋', '需要', 5, '客观条件「必须具备」', 'textbook'],
  ['demand', '/dɪˈmɑːnd/', 'v.', '强烈要求', 'The workers demanded higher pay.', '工人们要求加薪。', '📢', '需要', 5, '语气强硬，带「要求得到」', 'textbook'],
  ['lack', '/læk/', 'v.', '缺乏', 'He lacks confidence.', '他缺乏自信。', '🕳️', '需要', 5, '作动词时直接接名词', 'textbook'],
  // 明白
  ['understand', '/ˌʌndəˈstænd/', 'v.', '理解', 'I understand your meaning.', '我明白你的意思。', '💡', '明白', 5, '全面「懂了」', 'textbook'],
  ['realize', '/ˈrɪəlaɪz/', 'v.', '意识到；实现', 'I realized my mistake.', '我意识到了错误。', '💭', '明白', 5, '从「不知道」到「明白」', 'textbook'],
  ['recognize', '/ˈrekəɡnaɪz/', 'v.', '认出；承认', "I didn't recognize him at first.", '起初我没认出他。', '🪪', '明白', 5, '凭记忆「认出」人或物', 'textbook'],
  ['know', '/nəʊ/', 'v.', '知道', 'Do you know the answer?', '你知道答案吗？', 'ℹ️', '明白', 5, '表「掌握信息」的状态', 'textbook'],
  // 相信
  ['believe', '/bɪˈliːv/', 'v.', '相信（话）', 'I believe what he said.', '我相信他说的话。', '🙇', '相信', 5, 'believe sb. 相信某人的话', 'textbook'],
  ['trust', '/trʌst/', 'v.', '信任（人）', 'You can trust him.', '你可以信任他。', '🤝', '相信', 5, '对人品、可靠性的信赖', 'textbook'],
  ['doubt', '/daʊt/', 'v.', '怀疑', 'I doubt his story.', '我怀疑他的说法。', '❓', '相信', 5, '对真实性不确定', 'textbook'],
  ['suspect', '/səˈspekt/', 'v.', '怀疑（有嫌疑）', 'The police suspected him.', '警方怀疑他。', '🕵️', '相信', 5, '认为「可能是……」，多指坏事', 'textbook'],
  // 成功
  ['succeed', '/səkˈsiːd/', 'v.', '成功', 'He succeeded in the end.', '他最终成功了。', '🏆', '成功', 5, 'succeed in doing', 'textbook'],
  ['achieve', '/əˈtʃiːv/', 'v.', '实现；取得', 'She achieved her goal.', '她实现了目标。', '🎯', '成功', 5, '通过努力「达成」目标', 'textbook'],
  ['manage', '/ˈmænɪdʒ/', 'v.', '设法做到', 'We managed to finish on time.', '我们设法按时完成了。', '🧩', '成功', 5, 'manage to do 强调克服困难做成', 'textbook'],
  ['fail', '/feɪl/', 'v.', '失败', "Don't be afraid to fail.", '别怕失败。', '📉', '成功', 5, 'fail to do 未能做成', 'textbook'],
  // 风险
  ['risk', '/rɪsk/', 'n./v.', '风险；冒风险', 'There is a risk of rain.', '有下雨的风险。', '⚠️', '风险', 5, '可能发生坏结果', 'textbook'],
  ['danger', '/ˈdeɪndʒə/', 'n.', '危险', 'The child was in danger.', '那孩子处于危险中。', '🚨', '风险', 5, 'in danger 处于危险中', 'textbook'],
  ['chance', '/tʃɑːns/', 'n.', '机会；可能性', 'Give me another chance.', '再给我一次机会。', '🎲', '风险', 5, '侧重「偶然的机会」', 'textbook'],
  ['challenge', '/ˈtʃælɪndʒ/', 'n./v.', '挑战', 'This is a real challenge.', '这是个真正的挑战。', '⛰️', '风险', 5, '需要付出努力才能完成', 'textbook'],

  // ── 课外 60 词（中考阅读高频 / 拓展进阶）──
  // 原因
  ['cause', '/kɔːz/', 'n./v.', '原因；导致', 'What was the cause of the fire?', '火灾的起因是什么？', '🔥', '原因', 6, '直接「导致」结果的诱因', 'extra'],
  ['reason', '/ˈriːzn/', 'n.', '理由', 'Give me a reason for being late.', '给我一个迟到的理由。', '🧾', '原因', 6, '解释行为的「道理」，the reason for', 'extra'],
  ['result', '/rɪˈzʌlt/', 'n.', '结果', 'The result surprised us.', '结果让我们惊讶。', '📊', '原因', 6, '某事发生后的「结果」', 'extra'],
  ['effect', '/ɪˈfekt/', 'n.', '影响；效果', 'The new rule had little effect.', '新规定几乎没效果。', '🌊', '原因', 6, '由原因带来的「效应」', 'extra'],
  // 机会
  ['opportunity', '/ˌɒpəˈtjuːnəti/', 'n.', '机会', "Don't miss this opportunity.", '别错过这个机会。', '🚪', '机会', 6, '比 chance 更正式，指有利时机', 'extra'],
  ['choice', '/tʃɔɪs/', 'n.', '选择', 'It was a difficult choice.', '这是个艰难的选择。', '🍴', '机会', 6, '从多个可能中挑出的结果', 'extra'],
  ['decision', '/dɪˈsɪʒn/', 'n.', '决定', 'He made a quick decision.', '他很快做了决定。', '⚖️', '机会', 6, 'make a decision 下决心', 'extra'],
  ['advantage', '/ədˈvɑːntɪdʒ/', 'n.', '优势', 'Speaking English is an advantage.', '会说英语是优势。', '⬆️', '机会', 6, '比别人「有利」的条件', 'extra'],
  // 时间
  ['period', '/ˈpɪəriəd/', 'n.', '时期；阶段', 'This is a difficult period.', '这是一段艰难时期。', '🗓️', '时间', 6, '一段有起止的时间', 'extra'],
  ['moment', '/ˈməʊmənt/', 'n.', '片刻', 'Wait a moment, please.', '请稍等片刻。', '⏱️', '时间', 6, '极短的时间点', 'extra'],
  ['century', '/ˈsentʃəri/', 'n.', '世纪', 'The bridge was built in the 19th century.', '这座桥建于 19 世纪。', '🏛️', '时间', 6, '一百年为一个世纪', 'extra'],
  ['future', '/ˈfjuːtʃə/', 'n.', '未来', 'Nobody knows the future.', '没人知道未来。', '🔮', '时间', 6, 'in the future 在将来', 'extra'],
  // 数量
  ['amount', '/əˈmaʊnt/', 'n.', '数量（不可数）', 'A large amount of water was wasted.', '大量水被浪费了。', '🌊', '数量', 6, 'a large amount of + 不可数名词', 'extra'],
  ['number', '/ˈnʌmbə/', 'n.', '数量（可数）', 'The number of students is growing.', '学生人数在增长。', '🔢', '数量', 6, 'the number of + 可数复数', 'extra'],
  ['total', '/ˈtəʊtl/', 'n./adj.', '总数；总的', 'The total came to 300 yuan.', '总共 300 元。', '🧮', '数量', 6, 'in total 总共', 'extra'],
  ['average', '/ˈævərɪdʒ/', 'n./adj.', '平均', 'The average score was 85.', '平均分是 85。', '📐', '数量', 6, 'on average 平均而言', 'extra'],
  // 质量
  ['quality', '/ˈkwɒləti/', 'n.', '质量；品质', 'The quality of this cloth is good.', '这块布质量不错。', '⭐', '质量', 6, '表示好坏「程度」，不可数', 'extra'],
  ['value', '/ˈvæljuː/', 'n.', '价值', 'The book has great value.', '这本书很有价值。', '💎', '质量', 6, '指用处或重要性', 'extra'],
  ['price', '/praɪs/', 'n.', '价格', 'The price is too high.', '价格太高了。', '🏷️', '质量', 6, '买卖时标的「价钱」', 'extra'],
  ['worth', '/wɜːθ/', 'adj.', '值得的', 'The film is worth seeing.', '这部电影值得一看。', '⚖️', '质量', 6, 'be worth doing 值得做', 'extra'],
  // 环境
  ['environment', '/ɪnˈvaɪərənmənt/', 'n.', '环境', 'We must protect the environment.', '我们必须保护环境。', '🌍', '环境', 6, '周围自然与生活条件的总和', 'extra'],
  ['nature', '/ˈneɪtʃə/', 'n.', '大自然；本性', 'We should get close to nature.', '我们该亲近自然。', '🌲', '环境', 6, '未经人工改造的自然界', 'extra'],
  ['climate', '/ˈklaɪmət/', 'n.', '气候', 'The climate here is mild.', '这里气候温和。', '🌤️', '环境', 6, '长期、大范围的天气特征', 'extra'],
  ['pollution', '/pəˈluːʃn/', 'n.', '污染', 'Air pollution is getting worse.', '空气污染在加剧。', '🏭', '环境', 6, 'pollute 的名词形式', 'extra'],
  // 社会
  ['society', '/səˈsaɪəti/', 'n.', '社会', 'Everyone should help society.', '人人都该为社会出力。', '🏙️', '社会', 7, '人群组成的「社会」', 'extra'],
  ['community', '/kəˈmjuːnəti/', 'n.', '社区；群体', 'Our community is very friendly.', '我们社区很友善。', '🏘️', '社会', 7, '更小范围的「社区/共同体」', 'extra'],
  ['public', '/ˈpʌblɪk/', 'adj./n.', '公共的；公众', "Don't smoke in public places.", '别在公共场所吸烟。', '🏛️', '社会', 7, 'in public 公开地', 'extra'],
  ['government', '/ˈɡʌvənmənt/', 'n.', '政府', 'The government built new roads.', '政府修了新路。', '🏛️', '社会', 7, 'govern（治理）+ -ment', 'extra'],
  // 文化
  ['culture', '/ˈkʌltʃə/', 'n.', '文化', "I'm interested in Chinese culture.", '我对中国文化感兴趣。', '🏮', '文化', 7, '一个群体共有的生活方式', 'extra'],
  ['tradition', '/trəˈdɪʃn/', 'n.', '传统', "It's a family tradition.", '这是家族传统。', '🏮', '文化', 7, '代代相传的做法', 'extra'],
  ['custom', '/ˈkʌstəm/', 'n.', '风俗', "It's a local custom.", '这是当地风俗。', '🎎', '文化', 7, '特定地区或群体的习惯', 'extra'],
  ['festival', '/ˈfestɪvl/', 'n.', '节日', 'Spring Festival is my favourite.', '春节是我最喜欢的节日。', '🎉', '文化', 7, '庆祝性的日子', 'extra'],
  // 交通
  ['transport', '/ˈtrænspɔːt/', 'n./v.', '运输', 'Public transport is convenient.', '公共交通很方便。', '🚌', '交通', 7, '运送人或货物的系统', 'extra'],
  ['traffic', '/ˈtræfɪk/', 'n.', '交通（车流）', 'There is heavy traffic today.', '今天交通拥堵。', '🚦', '交通', 7, '路上车辆行人的状况', 'extra'],
  ['journey', '/ˈdʒɜːni/', 'n.', '旅程', 'The journey took three hours.', '旅程花了三小时。', '🛤️', '交通', 7, '从出发到抵达的全过程', 'extra'],
  ['travel', '/ˈtrævl/', 'v./n.', '旅行', 'I love to travel around China.', '我喜欢环游中国。', '✈️', '交通', 7, '泛指「旅行」这个行为', 'extra'],
  // 信息
  ['information', '/ˌɪnfəˈmeɪʃn/', 'n.', '信息', 'I need more information.', '我需要更多信息。', '📑', '信息', 7, '不可数，泛指「资料」', 'extra'],
  ['message', '/ˈmesɪdʒ/', 'n.', '消息；留言', 'Leave me a message.', '给我留个言。', '📩', '信息', 7, '一条具体的「口信/短信」', 'extra'],
  ['news', '/njuːz/', 'n.', '新闻；消息', 'The news made us happy.', '这消息让我们高兴。', '📰', '信息', 7, '不可数，新近发生的事', 'extra'],
  ['announcement', '/əˈnaʊnsmənt/', 'n.', '公告', 'The teacher made an announcement.', '老师发布了一则公告。', '📢', '信息', 7, 'announce 的名词形式', 'extra'],
  // 问题
  ['problem', '/ˈprɒbləm/', 'n.', '难题；问题', 'We solved the problem together.', '我们一起解决了难题。', '🧩', '问题', 7, '需要「解决」的困难', 'extra'],
  ['question', '/ˈkwestʃən/', 'n.', '疑问；提问', 'May I ask a question?', '我能问个问题吗？', '❓', '问题', 7, '需要「回答」的疑问', 'extra'],
  ['trouble', '/ˈtrʌbl/', 'n.', '麻烦', 'He is in trouble.', '他惹上麻烦了。', '🌪️', '问题', 7, 'in trouble 处于困境', 'extra'],
  ['difficulty', '/ˈdɪfɪkəlti/', 'n.', '困难', 'She had difficulty breathing.', '她呼吸困难。', '🧗', '问题', 7, 'have difficulty (in) doing', 'extra'],
  // 科学
  ['science', '/ˈsaɪəns/', 'n.', '科学', 'Science changes our lives.', '科学改变生活。', '🔬', '科学', 7, '研究自然规律的知识体系', 'extra'],
  ['technology', '/tekˈnɒlədʒi/', 'n.', '科技', 'Modern technology is amazing.', '现代科技令人惊叹。', '💻', '科学', 7, '把科学用于实际的技术', 'extra'],
  ['research', '/rɪˈsɜːtʃ/', 'n./v.', '研究', 'The research took two years.', '这项研究历时两年。', '🧪', '科学', 7, '系统、深入地探求', 'extra'],
  ['experiment', '/ɪkˈsperɪmənt/', 'n.', '实验', 'We did an experiment in class.', '我们在课上做了实验。', '⚗️', '科学', 7, '为验证假设而操作', 'extra'],
  // 教育
  ['education', '/ˌedʒuˈkeɪʃn/', 'n.', '教育', 'Education is important for everyone.', '教育对每个人都重要。', '🎓', '教育', 7, '培养人的整个过程', 'extra'],
  ['knowledge', '/ˈnɒlɪdʒ/', 'n.', '知识', 'Knowledge is power.', '知识就是力量。', '📖', '教育', 7, '不可数，学到的东西总和', 'extra'],
  ['skill', '/skɪl/', 'n.', '技能', 'Reading is a useful skill.', '阅读是一项有用的技能。', '🛠️', '教育', 7, '通过练习获得的能力', 'extra'],
  ['ability', '/əˈbɪləti/', 'n.', '能力', 'He has the ability to lead.', '他有领导能力。', '💪', '教育', 7, '能做成某事的天赋或本领', 'extra'],
  // 健康
  ['health', '/helθ/', 'n.', '健康', 'Health is more important than money.', '健康比钱重要。', '❤️', '健康', 7, '身体良好的状态', 'extra'],
  ['medicine', '/ˈmedsn/', 'n.', '药；医学', 'Take the medicine twice a day.', '这药一天吃两次。', '💊', '健康', 7, '治病的物质', 'extra'],
  ['exercise', '/ˈeksəsaɪz/', 'n./v.', '锻炼；练习', 'Regular exercise keeps you fit.', '经常锻炼让你健康。', '🏃', '健康', 7, '不可数时指「运动」', 'extra'],
  ['illness', '/ˈɪlnəs/', 'n.', '疾病', 'He was absent because of illness.', '他因病缺席。', '🤒', '健康', 7, '生病的状态', 'extra'],
  // 品格
  ['patience', '/ˈpeɪʃns/', 'n.', '耐心', 'Teaching needs patience.', '教学需要耐心。', '🧘', '品格', 7, 'patient 的名词形式', 'extra'],
  ['courage', '/ˈkʌrɪdʒ/', 'n.', '勇气', 'It takes courage to speak up.', '开口需要勇气。', '🦁', '品格', 7, '面对困难不退缩', 'extra'],
  ['confidence', '/ˈkɒnfɪdəns/', 'n.', '自信', 'She spoke with confidence.', '她说话很自信。', '😎', '品格', 7, '相信自己能做到', 'extra'],
  ['honesty', '/ˈɒnəsti/', 'n.', '诚实', 'Honesty is the best policy.', '诚实为上策。', '🤝', '品格', 7, 'honest 的名词形式', 'extra']
]

export const WORDS: Word[] = rows.map(
  ([w, p, pos, m, ex, cn, e, c, u, tip, source]) => ({ w, p, pos, m, ex, cn, e, c, u, tip, source })
)

export const SOURCE_LABELS: Record<WordSource, string> = {
  textbook: '课本内',
  extra: '课外'
}
