[English](README.md) · **中文**

# PPTFlux

**贴进资料，直接开讲。**

PPTFlux 在一个网页里把原始资料变成会动的 HTML 幻灯片。做出来的文件归你：改一句话重新渲染，或者打开 HTML 随便改。

👉 **[打开 PPTFlux](https://wilingna.github.io/PPTFlux/?lang=zh)**

![水墨](docs/screenshots/chinese-ink.png)

![敦煌](docs/screenshots/dunhuang.png)

<sub>示例内容是虚构的。</sub>

## 两套别处找不到的风格

- **水墨**：远山，一笔圆相圈出最重要的数字，竹简写下一步
- **敦煌**：藻井、佛光、飘带，用的是壁画的颜色

两套都是手工设计的。模型只负责写字，所以每次都好看，画页面这一步也不花钱。

## 怎么用

1. 打开网页，填入 [OpenRouter](https://openrouter.ai/settings/keys) Key
2. 贴上资料，或拖入 PDF、Word、Excel、PPTX、图片
3. 选一种风格，点生成
4. 改文案、重新渲染，然后演示、打印成 PDF 或下载

想在自己电脑上用，下载本仓库，双击 `index.html`。

## 里面发生了什么

```
你的资料
  -> 理解   听众在意什么，哪些该舍
  -> 结构   每页只回答一个问题
  -> 表达   结论先行，不说套话
  -> 渲染   一个 HTML 文件
```

每一步只做一件事。数字必须来自你的资料，缺了就写明缺什么，不会编一个。

## 更多风格

Bold Signal、Dark Botanical、Creative Voltage、Notebook Tabs、Swiss Modern、Electric Studio、Neon Cyber、Paper & Ink、Vintage Editorial、Pastel Geometry。这些由模型逐页来画，更慢，也更花钱。

## 你的数据

Key 存在你的浏览器里，资料只发给 OpenRouter。唯一的例外是「分享」：它会先问你，确认后才上传成品，让别人能打开链接。

## 提前说明

- 不能导出 PowerPoint，输出 HTML 是有意的选择
- 默认用最新版 Claude Sonnet，想换就改 `index.html` 里的 `MODEL`

## 致谢

幻灯片系统和大部分风格改编自 Zara Zhang 的 [frontend-slides](https://github.com/zarazhangrui/frontend-slides)（MIT，见 [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md)）。水墨和敦煌是专门为 PPTFlux 画的。

---

## License

MIT
