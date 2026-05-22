# 如何发给朋友玩

本项目是**纯前端**（本地解读在浏览器里完成），部署后只需分享一个网址，朋友用手机或电脑打开即可，**不需要**安装 Node.js 或 API Key。

---

## 方式一：Vercel 部署（推荐，免费 + 永久链接）

1. 注册 https://vercel.com （可用 GitHub 登录）

2. 把项目上传到 GitHub（可选但更方便）：
   ```bash
   cd ~/Desktop/tarot-game
   git init
   git add .
   git commit -m "tarot game"
   # 在 GitHub 新建仓库后：
   git remote add origin https://github.com/你的用户名/tarot-game.git
   git push -u origin main
   ```

3. 在 Vercel 点击 **Add New Project** → 导入该仓库

4. 设置：
   - **Root Directory**：`frontend`
   - **Build Command**：`npm run build`
   - **Output Directory**：`dist`

5. 部署完成后，会得到类似 `https://tarot-game-xxx.vercel.app` 的链接，发给朋友即可。

---

## 方式二：Netlify 拖拽上传（不用 GitHub）

1. 本地先打包：
   ```bash
   cd ~/Desktop/tarot-game/frontend
   npm run build
   ```

2. 打开 https://app.netlify.com → **Add new site** → **Deploy manually**

3. 把 `frontend/dist` 文件夹**整个拖进**页面

4. 获得 `https://随机名.netlify.app`，分享该链接。

> 以后改代码需重新 `npm run build` 再拖一次 `dist`。

---

## 方式三：同一 WiFi 临时分享（不部署）

适合当面或同一局域网试玩：

```bash
cd ~/Desktop/tarot-game/frontend
npm run dev -- --host
```

终端会显示 **Network** 地址，例如 `http://192.168.1.5:5173/`。  
朋友连**同一 WiFi**，在手机浏览器输入该地址即可。

> 你关掉终端或离开 WiFi 后，链接会失效。

---

## 方式四：Cloudflare Pages / GitHub Pages

与 Vercel 类似：构建目录选 `frontend`，输出目录 `dist`。GitHub Pages 若仓库名不是 `用户名.github.io`，需在 `vite.config.ts` 里设置 `base: '/仓库名/'`。

---

## 常见问题

**朋友打不开链接？**  
确认部署成功、链接带 `https://`，不要用 localhost（localhost 只有你自己电脑能开）。

**想改网站标题或样式？**  
改 `frontend/index.html` 和 `frontend/src/styles/global.css` 后重新 `npm run build` 再部署。

**需要中文域名？**  
Vercel / Netlify 均支持绑定自己的域名（可选）。
