# 神秘塔罗 — Mystic Tarot

华丽复古风格的塔罗牌网页占卜：22 张大阿尔克纳、洗牌抽牌、正逆位展示，**内置本地解读**（无需 API Key，打开即玩）。

## 功能

- 输入占卜问题与抽牌张数（1–22）
- Fisher-Yates 随机洗牌，按顺序抽牌
- 每张牌随机正位 / 逆位
- 复古 SVG 牌面展示
- **本地牌义解读**（200–500 字，零配置）
- （可选）配置 DeepSeek API 后可切换 AI 深度解读

## 最快开始 — 只需前端

安装 [Node.js](https://nodejs.org/) 后：

```bash
cd ~/Desktop/tarot-game/frontend
npm install
npm run dev
```

浏览器打开 **http://localhost:5173** 即可完整游玩（洗牌、抽牌、解牌全流程）。

> 不需要申请任何 API，不需要启动后端。

## 完整安装（含可选 AI）

```bash
cd ~/Desktop/tarot-game
npm install
cd frontend && npm install
cd ../server && npm install
npm run generate-cards   # 若牌图缺失时运行
```

### 可选：DeepSeek AI 解读

若希望由大模型生成更个性化的解读：

```bash
cp .env.example .env
# 填入 DEEPSEEK_API_KEY
npm run dev   # 同时启动前端 + 后端
```

未配置 API Key 时，游戏仍使用内置本地解读，不受影响。

## 牌面图片

默认已包含 `frontend/public/cards/0.svg` … `21.svg`。重新生成：

```bash
npm run generate-cards
```

## 项目结构

```
tarot-game/
├── frontend/          # React + Vite（本地解读，可单独运行）
├── server/            # 可选 DeepSeek 代理
├── scripts/
└── README.md
```

## 构建生产版本

```bash
cd frontend && npm run build
```

将 `frontend/dist/` 部署到任意静态托管即可（本地解读在浏览器内完成，无需服务器）。

## 发给朋友玩

- 上传 GitHub + Vercel 部署：见 **[GITHUB.md](./GITHUB.md)**（约 15 分钟，可自动更新）
- 其他方式：见 **[SHARE.md](./SHARE.md)**

## 牌面说明

默认使用项目内置的复古风格 SVG 牌面。仅供学习与娱乐。
