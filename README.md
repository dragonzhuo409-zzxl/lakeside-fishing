# 🎣 湖畔渔光 · Lakeside Fishing

一款完整原创的单文件钓鱼游戏：蓄力抛竿、等咬钩、张力条拉杆小游戏，
12 种鱼（普通 / 稀有 / 史诗 / 传说）、渔获日志、卖鱼商店与装备升级、
昼夜循环与天气系统、WebAudio 合成音效、Canvas 多层视差精美画面。

## 运行

- **直接玩**：用浏览器打开 `game/index.html`（单文件、离线、零外部请求）。
- **本地服务器**（Node 22+）：

  ```bash
  node --experimental-strip-types main.ts   # Node 23+ 可直接 node main.ts
  # 打开 http://localhost:5173/
  ```

- **演示模式**（截图用）：`game/index.html?demo=1` —— 自动进入黄昏上钩场景：
  金鳞锦鲤咬钩、张力条、渔获计数、日志与商店、今日价值全部展示。

## 玩法

1. **蓄力抛竿**：按住空格 / 鼠标蓄力，松开抛竿。抛得越远，鱼越大、越稀有。
2. **等待咬钩**：浮漂下沉出现「!」时，立刻按空格提竿，错过就溜走。
3. **拉杆小游戏**：按住收线（进度↑、张力↑），松开泄力（张力↓）。
   鱼会周期性挣扎冲刺；张力冲满红区鱼线绷断，进度拉满成功上鱼。
4. **卖鱼升级**：右侧商店卖掉渔获换金币，升级鱼竿（收线力）、
   鱼线（耐张力）、鱼饵（稀有率），共 5/4/4 级。
5. **昼夜与天气**：时间流逝，天空从清晨到黄昏到夜晚；晴 / 多云 / 雨 / 微风
   随机切换，雨天与黄昏更容易出稀有鱼，传说「月光银鱼」只在夜里出现。
6. **图鉴与日志**：12 种鱼图鉴记录钓获数与最大重量；日志记录每条渔获与交易，
   侧栏实时显示今日渔获条数与一天总价值。进度自动存 localStorage。

快捷键：`空格` 抛竿/提竿/收线 · `S` 卖鱼 · `C` 图鉴。

## 结构

```
fishing/
├── game/index.html   # 游戏本体（单文件，HTML+CSS+JS 全内联）
├── main.ts           # Node 22+ 零依赖静态服务器入口
├── screenshots/      # 预览图（PIL 按游戏画面风格渲染，真实截图待浏览器补）
├── LICENSE           # MIT
└── README.md
```

## 技术

Canvas 2D 场景：生成图湖畔黄昏主视觉（压缩内嵌 data URI，离线可用）作画布背景，
随昼夜 / 雨天 / 黄昏自动调色，岸线倒影、水面波纹与阳光碎金、水下鱼影与水草、
码头小船渔夫、飞鸟、夜晚萤火虫、粒子水花、雨幕、芦苇前景；金鳞锦鲤生成图用于
图鉴页与史诗 / 传说鱼捕获展示。WebAudio 合成音效（抛竿、水花、咬钩、收线、
断线、金币、钓获琶音），无任何外部请求。封面图见 `screenshots/00-cover-lakeside.jpg`。

![make.fun](https://make.fun/badge/best-fishing-game-20261213-1200.svg)
![rank](https://make.fun/badge/best-fishing-game-20261213-1200/dragonzhuo409-zzxl/lakeside-fishing/rank.svg)
![reward](https://make.fun/badge/best-fishing-game-20261213-1200/dragonzhuo409-zzxl/lakeside-fishing/reward.svg)

Bounty: https://make.fun/bounty/best-fishing-game-20261213-1200

[Make the best fishing game on make.fun](https://make.fun/bounty/best-fishing-game-20261213-1200)

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200) [![rank](https://make.fun/badge/best-fishing-game-20261213-1200/dragonzhuo409-zzxl/lakeside-fishing/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200) [![reward](https://make.fun/badge/best-fishing-game-20261213-1200/dragonzhuo409-zzxl/lakeside-fishing/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
