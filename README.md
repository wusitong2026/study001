# 斩词 · 小学到高中全年级背单词网页应用

一个可以在手机浏览器、电脑浏览器里直接使用的「类百词斩」背单词网页应用。
使用 **Vue 3 + Vite + TypeScript** 开发，纯前端运行，不需要服务器，不花一分钱托管费。

---

## 目录

- [一、这个项目能干什么](#一这个项目能干什么)
- [二、30 秒看懂工程结构](#二30-秒看懂工程结构)
- [三、零基础：把项目在自己电脑上跑起来](#三零基础把项目在自己电脑上跑起来)
- [四、应用功能说明](#四应用功能说明)
- [五、想改点什么？照着这张表找文件](#五想改点什么照着这张表找文件)
- [六、词库数据怎么加、怎么改](#六词库数据怎么加怎么改)
- [七、多人一起做：Git 协作完整流程](#七多人一起做git-协作完整流程)
- [八、常用命令速查表](#八常用命令速查表)
- [九、常见问题排查](#九常见问题排查)
- [十、团队协作约定](#十团队协作约定)

---

## 一、这个项目能干什么

| 功能 | 说明 |
|---|---|
| 三阶段全年级词库 | 小学（1~6 年级）、初中（7~9 年级）、高中（10~12 年级），共 **300 词**，每阶段另有「课本内 / 课外」两个范围 |
| 认词辨析 | 显示英文单词 + 音标词性，从**同词族 4 个近义释义**中选出正确项（如 `borrow`：借入 / 借给 / 保留 / 归还），不能靠图片蒙 |
| 拼写练习 | 只给中文释义 + 词性 + 发音 + 字母数，**作答前不出现英文原词**；支持逐字母提示、逐字母纠错 |
| 三种训练模式 | 只认词 / 只拼写 / 认词 + 拼写（默认，两步分开，最后统一核对答案） |
| 间隔复习 | 按 1 → 2 → 4 → 7 → 15 → 30 → 60 天安排复习；答错次日重现，答对逐步拉长间隔 |
| 发音 | 调用浏览器自带的英语朗读，无需准备音频文件 |
| 学习统计 | 连续打卡、累计已学、已掌握、正确率、拼写正确率、近 7 天柱状图、错词本 |
| 数据备份 | 进度保存在各自浏览器本地，可导出 JSON 备份、可一键重置 |

> **重要**：学习进度存在每个人自己的浏览器里，**不会在同学之间同步**。每个人打开都是自己的独立进度。

---

## 二、30 秒看懂工程结构

```
study001/
├── README.md              ← 你正在看的操作说明
├── package.json           ← 项目配置：依赖包、启动/构建命令
├── package-lock.json      ← 依赖版本锁定（不要手动改，提交时保留）
├── index.html             ← 网页入口外壳
├── vite.config.ts         ← 开发服务器配置（127.0.0.1:5173）
├── tsconfig.json          ← TypeScript 类型检查配置
├── .gitignore             ← 告诉 Git 哪些文件不要上传
└── src/                   ← 所有源码都在这里
    ├── main.ts            ← 程序启动入口
    ├── App.vue            ← 页面总框架：切换 4 个页签 + 提示条
    ├── style.css          ← 全局配色、按钮、卡片样式
    ├── env.d.ts           ← TypeScript 环境声明
    ├── types/             ← 数据类型定义（相当于"字段说明书"）
    │   ├── word.ts        ← 单词、学习记录、设置、阶段等类型
    │   └── tab.ts         ← 页签名称类型
    ├── data/              ← 数据层
    │   └── words.ts       ← 300 词词库 + 单元表（最常改的文件）
    ├── utils/             ← 工具函数
    │   └── schedule.ts    ← 间隔复习算法、四选一干扰项、洗牌
    ├── composables/       ← 可复用的状态与能力
    │   ├── useStudyStore.ts ← 全局学习状态、队列、判分、本地存储
    │   └── useSpeech.ts     ← 浏览器朗读与轻提示
    └── components/        ← 各个界面组件
        ├── HomeView.vue     ← 首页：今日任务、阶段/模式切换
        ├── StudyView.vue    ← 学习页：认词辨析、步骤控制、揭晓
        ├── SpellCard.vue    ← 拼写卡片：输入、提示、逐字母判分
        ├── BookView.vue     ← 词书页：阶段/范围/年级筛选、单词表、导出
        ├── StatView.vue     ← 统计页：图表、正确率、错词本
        └── TabBar.vue       ← 底部导航栏
```

**两个自动生成的目录，不要提交到 Git，也不要手动删了再纠结：**
- `node_modules/`：执行 `npm install` 后自动下载的第三方库（体积很大，一般几十 MB）
- `dist/`：执行 `npm run build` 后生成的正式发布文件

它们已经写在 `.gitignore` 里，Git 会自动忽略。

---

## 三、零基础：把项目在自己电脑上跑起来

按下面 5 步做，每一步都有对应的检查方法。

### 第 1 步：安装 Node.js（只需做一次）

Node.js 是运行这个工程的工具。

1. 打开官网 https://nodejs.org/
2. 下载 **LTS（长期支持版）**，一路点「下一步」安装
3. 安装完成后，**重新打开**命令行窗口（Git Bash 或 PowerShell），输入：

```bash
node -v
npm -v
```

能看到类似 `v22.23.4` 和 `10.9.9` 这样的版本号就成功了。
> 建议 Node.js 18 及以上版本。低于 18 可能跑不起来 Vite 6。

### 第 2 步：安装 Git 并获取代码（只需做一次）

1. 安装 Git：https://git-scm.com/download/win （Windows 下载 64-bit，一路下一步）
2. 在你想放项目的文件夹（例如 `D:\`）里，**右键 → Open Git Bash here**
3. 输入下面命令把代码下载到本机：

```bash
git clone git@github.com:wusitong2026/study001.git
```

> 如果提示 `Permission denied (publickey)`，说明还没配置 SSH 密钥，请先跳到 [第七节 · 配置 SSH 密钥](#2-配置-ssh-密钥只需做一次)。
> 如果暂时不想配密钥，也可以先用 HTTPS 方式克隆（只读不需要权限）：
> `git clone https://github.com/wusitong2026/study001.git`

下载完成后会出现 `D:\study001` 文件夹。

### 第 3 步：安装项目依赖（第一次或 package.json 变化后做）

```bash
cd D:/study001
npm install
```

看到 `added xx packages` 就完成了。这一步会从网上下载 Vue、Vite 等库，需要联网，通常 10~60 秒。

### 第 4 步：启动本地服务

```bash
npm run dev
```

看到类似下面的提示就成功了：

```
  VITE v6.x.x  ready in xxx ms
  ➜  Local:   http://127.0.0.1:5173/
```

**打开浏览器，访问 `http://127.0.0.1:5173/`**，就能看到应用了。

> 这个窗口要**一直开着**，关掉窗口服务就停了。
> 修改并保存 `src/` 里的代码后，浏览器会自动刷新，不用重启。

### 第 5 步：停止服务 / 检查代码有没有写错

- 停止服务：在命令行窗口按 `Ctrl + C`
- 提交前检查：`npm run build`

```bash
npm run build
```

它会先做 TypeScript 类型检查，再打包生成 `dist/`。**没有任何红色报错、最后显示 `✓ built in ...`** 才算通过。

### 常用命令一句话版

| 命令 | 作用 |
|---|---|
| `npm install` | 下载依赖（第一次必做） |
| `npm run dev` | 启动开发预览 |
| `npm run build` | 检查代码并打包 |
| `npm run preview` | 预览打包后的正式版本 |

---

## 四、应用功能说明

### 1. 选阶段与词书范围

首页和「词书」页都可以切换：

- **学习阶段**：小学 80 词 / 初中 160 词 / 高中 60 词
- **词库范围**：课本内 / 课外
- **年级范围**（词书页）：课本内会列出对应年级，如小学「一年级~六年级」、高中「高一~高三」；课外则是「××·课外拓展」

| 阶段 | 课本内 | 课外 |
|---|---|---|
| 小学 | 一年级~六年级各 12 词（72） | 小学·课外拓展 8 词 |
| 初中 | 七年级 16 / 八年级 36 / 九年级 48（100） | 初中·课外拓展 60 词 |
| 高中 | 高一 / 高二 / 高三各 16 词（48） | 高中·课外拓展 12 词 |

### 2. 三种练习模式

| 模式 | 流程 |
|---|---|
| 🖼️ 只认词 | 看英文单词 + 音标词性 → 从 4 个近义释义中选 → 揭晓例句与助记 |
| ✍️ 只拼写 | 只看中文释义 + 听发音 → 输入英文 → 逐字母纠错 |
| 🖼️✍️ 认词 + 拼写（默认） | ① 认词（单词 + 释义辨析）→ ② 拼写（仅释义，不出现原词）→ ③ 核对答案 |

**为什么拼写阶段不显示英文单词？** 否则就成了抄写，练不到记忆。英文原词只在提交拼写后才揭晓。

### 3. 复习与判分规则

- 每日任务 = **到期复习词优先** + 新词补足到「每日新词量」
- 只有**实际答对**才推进复习间隔：1 → 2 → 4 → 7 → 15 → 30 → 60 天
- 认词选错、拼写拼错、或两者任一出错，都按「未掌握」处理，次日重现
- 底部只有一个「确定 →」按钮，是否掌握由答题结果自动判定，不需要自评

### 4. 数据保存在哪

浏览器的 `localStorage` 中，键名为 `wordcard_all_v3`。
**清除浏览器缓存 / 换浏览器 / 换电脑会丢进度**，可在「词书」页点「导出学习数据」备份 JSON 文件。

---

## 五、想改点什么？照着这张表找文件

| 我想…… | 改哪个文件 | 怎么改 |
|---|---|---|
| 加单词、改释义、改例句 | `src/data/words.ts` | 按第六节格式加一行 |
| 增减年级 / 改年级名称 | `src/data/words.ts` 的 `UNITS` | 加/改 `{ id, name, stage, grade }`，并让单词的 `u` 对上 |
| 改配色、圆角、按钮样式 | `src/style.css` | 顶部 `:root` 里的颜色变量是全局主色 |
| 改每日默认词量、默认模式、默认阶段 | `src/composables/useStudyStore.ts` 的 `DEFAULT_SETTINGS` | 改 `daily`、`mode`、`stage` 的默认值 |
| 改复习间隔天数 | `src/utils/schedule.ts` 的 `INTERVALS` | 改数组 `[1, 2, 4, 7, 15, 30, 60]` |
| 改拼写提示规则（如默认给首字母） | `src/components/SpellCard.vue` 的 `revealed` | 把 `ref(0)` 改成 `ref(1)` 即默认露出第一个字母 |
| 改发音语速 / 口音 | `src/composables/useSpeech.ts` | `utterance.lang`（如 `en-GB`）、`utterance.rate` |
| 改首页文案、增加说明卡片 | `src/components/HomeView.vue` | 直接改 `<template>` 里的文字 |
| 增加一个全新页面 | 新建 `src/components/XxxView.vue`，并在 `App.vue`、`TabBar.vue`、`types/tab.ts` 注册 | 照着 `StatView.vue` 复制一份改 |

> 修改后记得 `npm run build` 验证，再提交推送。

---

## 六、词库数据怎么加、怎么改

所有单词都在 `src/data/words.ts` 的 `rows` 数组里，一行一个词，格式如下：

```ts
['borrow', '/ˈbɒrəʊ/', 'v.', '借入', 'May I borrow your ruler?', '我可以借你的尺子吗？', '📥', '借还', 9, 'borrow：从别人那里借进来', 'textbook'],
```

每个位置的含义（**顺序不能错**）：

| 位置 | 示例 | 含义 |
|---|---|---|
| 1 | `borrow` | 英文单词（**必须全库唯一**，用作学习记录的键） |
| 2 | `/ˈbɒrəʊ/` | 音标 |
| 3 | `v.` | 词性，如 `n.` `v.` `adj.` `adv.` `prep.` |
| 4 | `借入` | 中文释义（认词选项和拼写题干都用它） |
| 5 | `May I borrow your ruler?` | 英文例句 |
| 6 | `我可以借你的尺子吗？` | 例句中文翻译 |
| 7 | `📥` | Emoji，只在答题后的揭晓卡与词书列表显示，不会提前泄露答案 |
| 8 | `借还` | **词族名**（决定四选一的干扰项） |
| 9 | `9` | 单元 id，对应下方 `UNITS` 表 |
| 10 | `borrow：从别人那里借进来` | 助记提示 |
| 11 | `textbook` | 来源：`textbook`（课本内）或 `extra`（课外） |

### 词族（第 8 个字段）很关键

认词四选一的 3 个干扰项，是从**同一阶段 + 同一来源 + 同一词族**里抽的，每组**恰好 4 个词**。
例如「借还」这一组 4 个词：`borrow / lend / keep / return`。

> 所以**加词请成组加 4 个近义/易混词**，不要只塞 1 个新词族，否则干扰项不够，会从同词性的词里随机凑，难度就乱了。
> 词族名在同一「阶段 + 来源」内不要重复。

### 单元 id 对照表（`UNITS`）

| id | 名称 | 阶段 | 年级 |
|---|---|---|---|
| 1~6 | 一年级 ~ 六年级 | primary（小学） | 1~6 |
| 7 | 小学·课外拓展 | primary | 0（课外） |
| 8 | 七年级 | junior（初中） | 7 |
| 9 | 八年级 | junior | 8 |
| 10 | 九年级 | junior | 9 |
| 11 | 初中·课外拓展 | junior | 0（课外） |
| 12 | 高一 | senior（高中） | 10 |
| 13 | 高二 | senior（高中） | 11 |
| 14 | 高三 | senior（高中） | 12 |
| 15 | 高中·课外拓展 | senior | 0（课外） |

`stage` 和 `grade` 由单元 id 自动推导，不需要在每行单词里手写。

---

## 七、多人一起做：Git 协作完整流程

### 0. 先弄明白几个词

| 词 | 大白话 |
|---|---|
| 仓库（Repository） | 放在 GitHub 上的项目文件夹，这里就是 `study001` |
| 克隆（clone） | 把远端仓库完整下载到自己电脑 |
| 提交（commit） | 给本地改动拍一张「存档快照」，附带一句说明 |
| 推送（push） | 把本地的存档上传到 GitHub，让别人也能看到 |
| 拉取（pull） | 把 GitHub 上别人最新的改动下载到自己电脑 |
| 分支（branch） | 从主线分出来的一条平行工作线，各自改互不干扰 |
| 合并 / PR | 把自己分支的改动申请合进主线，由管理员审核 |

### 1. 让管理员把你加进协作者

只有被加为协作者，才有权限推送代码：

1. 自己注册 GitHub 账号（https://github.com/signup）
2. 把你的 GitHub 用户名发给项目负责人
3. 负责人在仓库页面进 **Settings → Collaborators → Add people**，输入你的用户名并邀请
4. 你打开邮箱或 GitHub 通知，**接受邀请**，否则仍然没有写权限

### 2. 配置 SSH 密钥（只需做一次）

配置后推送不用每次输密码，也不用令牌。

**Windows 操作步骤：**

1. 打开 **Git Bash**（开始菜单搜 `Git Bash`）
2. 输入下面命令（邮箱换成你自己的 GitHub 邮箱），一路回车：

```bash
ssh-keygen -t ed25519 -C "你的GitHub邮箱@example.com"
```

3. 显示公钥内容：

```bash
cat ~/.ssh/id_ed25519.pub
```

4. 复制终端打印出来的**整行**（以 `ssh-ed25519` 开头），打开 https://github.com/settings/keys → **New SSH key**：
   - Title：填 `我的电脑`
   - Key type：选 **Authentication key**
   - Key：粘贴刚才那一行 → **Add SSH key**
5. 回到 Git Bash 验证：

```bash
ssh -T git@github.com
```

显示 `Hi 你的用户名! You've successfully authenticated` 就成功了。

> **注意**：GitHub 不允许同一把密钥绑定两个账号。如果你之前给别的账号加过这把公钥，要重新生成一把新的（可指定文件名如 `~/.ssh/id_ed25519_school`）。
> **私钥**（`~/.ssh/id_ed25519`，没有 `.pub` 后缀）绝不能发给任何人、也不能上传到仓库。

### 3. 第一次下载代码

```bash
cd D:/
git clone git@github.com:wusitong2026/study001.git
cd D:/study001
npm install
npm run dev
```

浏览器打开 `http://127.0.0.1:5173/` 确认能跑起来。

### 4. 每次开始改代码前的固定动作

```bash
cd D:/study001
git pull
```

**先拉取**，把同学最新的提交同步下来，避免基于旧版本改。

### 5. 推荐协作方式：分支 + Pull Request（多人强烈推荐）

```bash
# 1) 先确保在主分支且是最新
git checkout main
git pull

# 2) 新建自己的分支（名字用英文，别用中文）
git checkout -b add-grade-words

# 3) 改代码……改完后检查能不能构建
npm run build

# 4) 把改动存成快照
git add .
git commit -m "feat: 补充高一词汇"

# 5) 推送自己的分支到 GitHub
git push -u origin add-grade-words
```

然后打开浏览器进入仓库页面 https://github.com/wusitong2026/study001：

1. 页面上方会出现 **Compare & pull request**，点它
2. 填清楚「做了什么改动」，点 **Create pull request**
3. 等负责人审核合并（Merge）
4. 合并后回到本机切回主分支、同步最新代码：

```bash
git checkout main
git pull
```

### 6. 简化方式：直接推送到 main（小团队、改得很小时可用）

```bash
cd D:/study001
git pull
# 改代码……
npm run build
git add .
git commit -m "fix: 修正九年级一个单词的释义"
git push
```

> 两个人同时改同一个文件时容易冲突，所以**多人协作还是推荐用第 5 步的分支方式**。

### 7. 提交信息怎么写（让人一眼看懂）

格式：`类型: 简短说明`

| 类型 | 什么时候用 | 例子 |
|---|---|---|
| `feat` | 新增功能或新词 | `feat: 新增高二词汇 16 词` |
| `fix` | 修 bug | `fix: 修正 borrow 的例句翻译` |
| `docs` | 改文档 | `docs: 完善 README 协作说明` |
| `style` | 只调样式/排版 | `style: 调整首页按钮间距` |
| `refactor` | 重构代码、不改功能 | `refactor: 拆分词库数据文件` |

### 8. 遇到「冲突」怎么办

如果你 `git push` 或 `git pull` 看到 `CONFLICT` / `merge conflict`，意思是**你和同学改了同一行，Git 不知道听谁的**。

处理步骤：

1. 先别慌，用编辑器打开提示冲突的文件，会看到这样的标记：

```
<<<<<<< HEAD
（你自己的内容）
=======
（别人的内容）
>>>>>>> ...
```

2. 和对方商量后，删掉 `<<<<<<<`、`=======`、`>>>>>>>` 这些标记，只保留最终正确的内容
3. 保存，然后执行：

```bash
git add .
git commit -m "merge: 解决词库冲突"
git push
```

> 如果不确定怎么改，直接找负责人一起看，不要强行覆盖别人的代码。

---

## 八、常用命令速查表

| 场景 | 命令 |
|---|---|
| 进入项目目录 | `cd D:/study001` |
| 下载/同步最新代码 | `git pull` |
| 查看改了哪些文件 | `git status` |
| 查看最近提交记录 | `git log --oneline` |
| 新建分支 | `git checkout -b 分支名` |
| 切换分支 | `git checkout 分支名` |
| 把所有改动加入暂存 | `git add .` |
| 提交存档 | `git commit -m "说明"` |
| 推送到远端 | `git push` |
| 首次推送新分支 | `git push -u origin 分支名` |
| 安装依赖 | `npm install` |
| 启动预览 | `npm run dev` |
| 检查并打包 | `npm run build` |
| 撤销还没提交的文件改动（谨慎） | `git checkout -- 文件名` |

---

## 九、常见问题排查

| 现象 | 原因 | 解决办法 |
|---|---|---|
| `node -v` 提示找不到命令 | Node.js 没装好，或装完没重开终端 | 重装 Node.js LTS 后**关闭并重新打开** Git Bash |
| `npm install` 很慢或超时 | 网络访问 npm 官方源慢 | 切换国内镜像：`npm config set registry https://registry.npmmirror.com`，再重跑 `npm install` |
| `npm run dev` 提示端口 5173 被占用 | 已有另一个窗口在跑服务 | 关掉旧窗口；或改用 `npm run dev -- --port 5174`，浏览器访问 `http://127.0.0.1:5174/` |
| 浏览器打不开 `127.0.0.1:5173` | 服务没启动，或地址写错 | 确认终端显示 `Local: http://127.0.0.1:5173/`，且窗口没被关掉 |
| 改了代码页面没变化 | 改了 `.gitignore` 忽略的文件，或浏览器缓存 | 确认改的是 `src/` 下文件，浏览器按 `Ctrl + F5` 强制刷新 |
| `npm run build` 报红色错误 | 语法或类型写错 | 按报错提示找到文件和行号修正；看不懂就把报错发给负责人 |
| 点发音没声音 | 浏览器不支持或系统音量/语音包问题 | Chrome / Edge 效果最好；Windows 设置里确认已安装「英语语音包」 |
| `git push` 报 `Permission denied (publickey)` | SSH 密钥没配好，或公钥加错了账号 | 重做第七节第 2 步，用 `ssh -T git@github.com` 核对显示的用户名 |
| `git push` 报 `Authentication failed` / `Password authentication is not supported` | 用了 GitHub 密码推送 | GitHub 已禁用密码推送，改用 SSH 密钥（第七节第 2 步）或 Personal Access Token |
| `git push` 报 `rejected` / `fetch first` | 别人推了新提交，你本地落后 | 先 `git pull`，解决可能的冲突后再 `git push` |
| 学习进度突然没了 | 清了浏览器缓存，或换了浏览器/设备 | 进度只在本机浏览器里；平时可在「词书」页导出 JSON 备份 |
| `node_modules` 或 `dist` 要不要上传？ | — | **不要**，已在 `.gitignore` 中忽略，提交时会自动跳过 |

---

## 十、团队协作约定

1. **先拉取再动手**：每次改代码前先 `git pull`，减少冲突。
2. **不要提交敏感信息**：密码、Token、私钥、身份证号等一律不要写进代码或提交信息。
3. **不要手动改 `package-lock.json`**：它通过 `npm install` 自动生成，改动依赖时让它自动更新即可。
4. **单词不要重复**：`words.ts` 中英文单词是学习记录的唯一标识，重复会导致进度串词；加词前可搜索一下是否已存在。
5. **加词按词族成组加**：每组 4 个近义/易混词，保证认词题有辨识度。
6. **提交前跑一次 `npm run build`**：保证不会把写坏的代码推给同学。
7. **提交信息写清楚**：让别人不用点开 diff 就知道这次改了什么。
8. **不确定就先问**：尤其是涉及词库结构、状态存储、复习算法的改动，先在群里沟通一下再动手。

---

## 附：第一次参与的完整流程（照抄即可）

```bash
# ① 安装 Node.js 和 Git（只做一次）
# ② 配置 SSH 密钥并加到 GitHub（只做一次，见第七节第 2 步）
# ③ 接受负责人的协作者邀请

cd D:/
git clone git@github.com:wusitong2026/study001.git
cd D:/study001
npm install
npm run dev
# 浏览器打开 http://127.0.0.1:5173/ 确认能跑

# ④ 以后每次来改代码
git checkout main
git pull
git checkout -b my-change
# ……用编辑器改代码……

npm run build          # 检查没问题
git add .
git commit -m "feat: 补充五年级词汇"
git push -u origin my-change
# 到 GitHub 网页提 Pull Request，等负责人合并
```

有问题直接在团队群里问，附上**完整报错文字**和**你执行到哪一步**，最容易定位。
