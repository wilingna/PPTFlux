/*
 * Interface language. English by default, ?lang=zh for Chinese.
 * The page is written in Chinese; EN maps each string to its English text.
 */
const LANG = new URLSearchParams(location.search).get('lang') === 'zh' ? 'zh' : 'en';
const EN = {
  '粘贴 sk-or-v1-... 开始使用': 'Paste sk-or-v1-... to start',
  '主题': 'Topic', '与资料': '& notes', '背景': 'Context', '与受众': '& audience', '风格': 'Style', '与规格': '& size', '生成': 'Make', '进度': 'it',
  '第一步': 'Step 1', '第二步': 'Step 2', '第三步': 'Step 3', '第四步': 'Step 4',
  '你想讲': 'What are you', '什么？': ' presenting?',
  '输入主题，然后上传资料文件或粘贴内容。越多越好——AI 会帮你判断什么值得讲。': 'Add a topic, then drop in files or paste your notes. The more the better. You’ll get help deciding what’s worth saying.',
  '汇报主题': 'Topic', '必填': 'Required', '例：三季度业务复盘': 'e.g. Q3 business review',
  '上传资料文件': 'Files', 'PDF · Word · 图片 · PPT · 最多 5 个': 'PDF, Word, images, PPT. Up to 5',
  '拖拽或点击上传文件': 'Drop files here or click', 'PDF · Word · 图片 · PPT · Excel · CSV · TXT · Markdown': 'PDF, Word, images, PPT, Excel, CSV, TXT, Markdown',
  '或直接粘贴资料内容': 'Or paste your notes', '会议纪要 / 数据 / 想法碎片均可': 'Meeting notes, data, half-formed ideas',
  '把任何零散内容放到这里——老板的一句话需求、会议纪要、行业数据、你的随手笔记……AI 会先梳理主线，再决定什么值得放进 PPT。': 'Put anything here: one line from your boss, meeting notes, industry data, things you scribbled down. The story comes first, then what belongs on a slide.',
  '讲给': 'Who is it', '谁听？': ' for?', '告诉 AI 这次汇报的背景和受众，输出会更贴合你的实际场景。': 'The more it knows about the room, the better the deck fits it.',
  '目标受众': 'Audience', '高管 / CEO': 'Executives', '团队内部': 'My team', '客户 / 投资人': 'Clients or investors', '行业外部': 'People outside the field', '视频观众': 'Video viewers',
  '汇报时长': 'Length', '用于分配每页时间': 'Used to pace the slides', '例：15分钟、30分钟、不限时': 'e.g. 15 minutes',
  '使用场景': 'Setting', '现场汇报': 'Presenting live', '发送阅读': 'Sent to read', '视频录制': 'Recording a video', '会议背景板': 'Meeting backdrop',
  '汇报背景 / 特殊上下文': 'Anything else about the situation', '可选': 'Optional',
  '例：这是季度复盘，老板上次提过对招聘周期很不满意；或者这是对新客户的首次展示，他们对我们行业不太了解……': 'e.g. It’s a quarterly review and my boss was unhappy about delivery times last time. Or: first meeting with a client who is new to our field.',
  '你最希望听众记住什么？': 'What should they remember?', '可选，一句话': 'Optional, one sentence', '例：我们已找到解决方案，下季度可立即执行': 'e.g. We have a fix, and it can start next quarter',
  '想要什么': 'How should it', '感觉？': ' feel?', '选择视觉风格和规格。每页超过4条要点时自动拆页，图片会均匀分布到幻灯片中。': 'Pick a look and a length. Your images are spread across the slides.',
  '页数规划': 'Slides', '8–10 页': '8–10 slides', '12–15 页': '12–15 slides', '18–20 页': '18–20 slides',
  '视觉风格': 'Style', '中国美学': 'Chinese aesthetics', '手工设计，渲染不花钱': 'Hand-designed. Free to render',
  '水墨': 'Chinese Ink', '远山 · 圆相 · 竹简 · 印章': 'Misty ridges, brush circles, bamboo slips, seals',
  '敦煌': 'Dunhuang', '藻井 · 佛光 · 飘带 · 壁龛': 'Caisson ceilings, halos, ribbons, cave niches',
  '更多风格': 'More styles', '深色 · 高对比 · 数据感强': 'Dark, high contrast, data-heavy', '暗金 · 衬线 · 精品高级感': 'Dark gold, serif, refined', '电蓝霓虹 · 科技 · 视觉冲击': 'Electric blue, tech, loud',
  '纸质编辑风 · 培训工作坊': 'Paper and tabs, for workshops', '白底红线 · 网格 · 麦肯锡风': 'White, red rule, strict grid', '黑白分割 · 蓝调 · 商务提案': 'Split black and white, for pitches', '霓虹紫青 · AI 发布会': 'Neon, for launches',
  '米黄纸朱砂 · 知识付费': 'Cream paper, for teaching', '复古杂志 · 品牌故事': 'Old magazine, for brand stories', '粉彩几何 · 教育亲子': 'Soft shapes, for education',
  '✦ 生成三款风格预览': '✦ Preview three styles', '✦ 重新生成预览': '✦ Preview again',
  '对 PPT / HTML 的特别要求': 'Special requests', '例：每页要有 speaker notes；图表页要多；风格参考麦肯锡报告；标题要大；最后一页要有行动清单……': 'e.g. Speaker notes on every slide. More charts. End with a checklist.',
  '正在': 'Making', '生成…': ' it…', '四个 Agent 串联运行，右侧实时可见每一步完整输出。': 'Each step shows its full output on the right as it runs.',
  '← 返回': '← Back', '继续 →': 'Continue →', '开始生成 ✦': 'Make the deck ✦', '重新生成': 'Start over', '生成中…': 'Working…',
  '生成过程': 'Steps', '幻灯片预览': 'Slides', '复制内容': 'Copy text', '已复制 ✓': 'Copied ✓', '打印 PDF': 'Print PDF', '打印/导出 PDF (A4 横向)': 'Print or save as PDF', '下载 HTML ↓': 'Download ↓', '下载 HTML': 'Download', '分享 ↗': 'Share ↗', '生成可分享的公网链接,30 天有效': 'Make a public link. Lasts 30 days',
  '把资料变成': 'Your notes,', '演示': ' presented', '在左侧三步完成配置，AI 自动经过四个阶段生成完整 HTML 演示文稿，全程流式输出，这里实时可见。': 'Three short steps on the left. Then watch the deck being made here.',
  '理解资料': 'Understand', '找主线，做取舍': 'Find the story, cut the rest', '搭建结构': 'Structure', '逐页大纲': 'One question per slide', '升级表达': 'Write', '结论先行': 'Conclusion first', '渲染输出': 'Render', '即刻下载': 'Yours to keep',
  '资料理解': 'Understand', '判断受众真正关心什么 · 主线逻辑 · 取舍建议': 'What they care about, the story, what to leave out', '等待': 'Waiting', '运行中': 'Running', '运行中…': 'Running…', '完成': 'Done', '✓ 完成': '✓ Done',
  '结构架构': 'Structure', '逐页大纲 · 核心问题 · 时间分配 · 叙事弧': 'Outline, one question per slide, timing', '表达升级': 'Write', '结论先行 · 正文 ≤60字 · Bullet ≤15字 · 去AI味': 'Conclusion first. Short lines. No filler',
  'HTML Slides 渲染': 'Render', 'HTML 渲染': 'Render', '内容保持原样 · Frontend Slides 规范 · 可下载': 'Your words, laid out',
  '↻ 重新渲染': '↻ Render again', '渲染中…': 'Rendering…', '↻ 重新渲染中…': '↻ Rendering…',
  '生成完成后在此预览完整演示文稿': 'The finished deck appears here', 'Agent 4 完成后': 'The deck appears here', '完整演示将在此实时渲染': 'when the last step is done', '键盘 ↑↓ 翻页 · 动画完整呈现 · 支持触摸滑动': '↑ ↓ to move between slides',
  '已选择 {0} 个文件，点击继续添加': '{0} file(s) added. Click to add more', '最多 5 个 · 拖拽或点击替换': 'Up to 5', '嵌入幻灯片': 'In the deck', '解析中…': 'Reading…', '已解析 {0} 页': '{0} slides read', '移除': 'Remove',
  '{0} 较长，只使用前 {1} 字': '{0} is long. Only the first {1} characters are used', '不是有效的 docx': 'Not a valid docx', '表格解析库加载失败': 'Could not load the spreadsheet reader', '读取失败: {0}': 'Could not read {0}', '{0} 是旧版 Office 格式，请另存为 docx / xlsx / pptx': '{0} is an old Office format. Save it as docx, xlsx or pptx', '{0} 读取失败，未使用': 'Could not read {0}, so it was left out',
  '请先在右上角输入 OpenRouter Key（sk-or-v1-...）': 'Add your OpenRouter key in the top right first (sk-or-v1-...)', 'API 错误': 'API error', '连接错误': 'Connection error', '模型没有返回内容，请重试': 'The model sent nothing back. Try again',
  'Agent 3 输出包含 API 错误，请先点屏幕底部「重新生成」跑一次完整流程': 'The text has an error in it. Start over and run it once more', '未能解析内容': 'Could not read the text', '未能解析幻灯片结构': 'Could not read the slide structure',
  '✓ 重新渲染完成！共 {0} 张': '✓ Done. {0} slides', '{0} 张': '{0} slides', '{0} 张 · 键盘 ↑↓ 翻页': '{0} slides · ↑ ↓ to move', '重新渲染完成 ✓': 'Rendered ✓', '出错': 'Something went wrong',
  '正在连接 OpenRouter…': 'Connecting to OpenRouter…', '资料理解完成 ✓': 'Understood ✓', '结构架构完成 ✓': 'Outline ready ✓', '表达升级完成 ✓': 'Text ready ✓', '可直接点击编辑，修改后点「↻ 重新渲染」': 'Click to edit, then render again',
  '⚡ 共 {0} 张，分批生成中（每批4页）…': '⚡ {0} slides, four at a time…', '▶ 生成 {0}…': '▶ Making {0}…', '⚠ 批次超时，重试…': '⚠ Timed out, trying again…', '✗ 批次失败: {0}': '✗ Failed: {0}', '↻ {0} 单独生成…': '↻ Making {0} on its own…', '✓ {0} 补上了': '✓ {0} recovered', '↩ {0} 改用本地版式': '↩ {0} uses a built-in layout', '✓ {0} 完成': '✓ {0} done', '↩ 尝试简化版…': '↩ Trying a simpler version…', '✓ 简化版完成': '✓ Simpler version done',
  '✓ 完成！共 {0} 张': '✓ Done. {0} slides', '风格：{0}': 'Style: {0}', '发生错误: {0}': 'Something went wrong: {0}', '生成完成！可切换「幻灯片预览」查看 ✦': 'Done. Open the Slides tab ✦',
  '分享会把这份幻灯片上传到 PPTFlux 的分享服务器，拿到链接的人都能打开。\n\n内容含公司机密时，请改用「下载」。确定上传？': 'Sharing uploads this deck to the PPTFlux share server. Anyone with the link can open it.\n\nIf it’s confidential, download it instead. Upload?',
  '已复制': 'Copied', '失败,重试': 'Failed, try again', '有效期至 {0}': 'Works until {0}', '永久有效': 'Does not expire', '分享链接已复制': 'Link copied', '请允许弹出窗口以打印': 'Allow pop-ups to print',
  '已选择风格：{0}': 'Style: {0}', 'Key 已就绪': 'Key ready', 'Key 格式可能有误': 'This may not be an OpenRouter key', '未填写': 'No key yet',
  '演讲者备注 · N 键切换': 'Speaker notes · press N', '现状 / 问题': 'Now', '目标 / 方案': 'Next', '目标': 'Next', '现状': 'Now',
  '示例主题': 'Your topic', '围绕「{0}」的核心发现，结论先行。': 'The one thing worth knowing about “{0}”.', '第一点': 'First point', '第二点': 'Second point', '第三点': 'Third point', '一句话说清楚': 'Said in one line',
  // inside the finished deck
  '📝 备注已显示  ·  N 隐藏': '📝 Notes on · press N to hide', '📝 备注已隐藏  ·  N 显示': '📝 Notes off · press N to show', '⌨ 键盘快捷键': '⌨ Keyboard', '下一页': 'Next', '上一页': 'Back', '全屏切换': 'Full screen', '演讲备注': 'Speaker notes', '打印 / PDF': 'Print / PDF', '编辑模式': 'Edit', '帮助': 'Help', '按 Esc 关闭': 'Press Esc to close', '编辑模式 (E键)': 'Edit (E)', '✏️ 编辑': '✏️ Edit', '💾 保存': '💾 Keep', '✓ 已保存': '✓ Kept',
};

/** Translate a string and fill {0}, {1}… */
function t(s, ...args) {
  let out = LANG === 'zh' ? s : (Object.prototype.hasOwnProperty.call(EN, s) ? EN[s] : s);
  args.forEach((a, i) => { out = out.split('{' + i + '}').join(a); });
  return out;
}
/** Translate the static page: text, placeholders and tooltips. */
function translatePage(root) {
  document.documentElement.lang = LANG === 'zh' ? 'zh' : 'en';
  if (LANG !== 'zh') {
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n; (n = walk.nextNode());) {
      const key = n.nodeValue.trim();
      if (key && Object.prototype.hasOwnProperty.call(EN, key) && !/^(SCRIPT|STYLE)$/.test(n.parentNode.tagName)) n.nodeValue = n.nodeValue.replace(key, () => EN[key]);
    }
    root.querySelectorAll('[placeholder],[title]').forEach(el => ['placeholder', 'title'].forEach(a => {
      const v = el.getAttribute(a); if (v && EN[v]) el.setAttribute(a, EN[v]);
    }));
  }
  document.documentElement.classList.add('ready');
}
/** Translate the quoted interface strings inside the deck's own script. */
function translateDeckScript(js) {
  if (LANG === 'zh') return js;
  return Object.keys(EN).filter(k => js.includes(k)).sort((a, b) => b.length - a.length)
    .reduce((out, k) => out.split('>' + k + '<').join('>' + EN[k] + '<').split("'" + k + "'").join("'" + EN[k] + "'").split('"' + k + '"').join('"' + EN[k] + '"'), js);
}
