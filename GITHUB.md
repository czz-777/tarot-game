# 上传到 GitHub + 分享给朋友

按顺序做即可，全程约 **15 分钟**。

---

## 第一步：在 GitHub 网站新建仓库

1. 登录 https://github.com  
2. 右上角 **+** → **New repository**  
3. 填写：
   - **Repository name**：`tarot-game`（或你喜欢的名字）
   - **Public**
   - **不要**勾选 “Add a README”（本地已有代码）
4. 点 **Create repository**  
5. 记下页面上的仓库地址，形如：  
   `https://github.com/你的用户名/tarot-game.git`

---

## 第二步：在终端上传代码

打开 **终端**，复制下面命令（把 `你的用户名` 换成真实 GitHub 用户名）：

```bash
cd ~/Desktop/tarot-game

# 若从未配置过 git 身份（只需做一次）：
# git config --global user.name "你的名字"
# git config --global user.email "你的邮箱"

git init
git add .
git commit -m "神秘塔罗：22张大阿尔克纳网页占卜"
git branch -M main
git remote add origin https://github.com/你的用户名/tarot-game.git
git push -u origin main
```

第一次 `git push` 时，浏览器可能弹出 GitHub 登录，按提示授权即可。

**若提示 remote origin 已存在：**

```bash
git remote set-url origin https://github.com/你的用户名/tarot-game.git
git push -u origin main
```

---

## 第三步：用 Vercel 部署（免费公开链接）

1. 打开 https://vercel.com ，用 **GitHub 账号** 登录  
2. **Add New…** → **Project** → 选择刚上传的 `tarot-game`  
3. **重要设置**（Configure Project）：
   - **Root Directory**：点 Edit → 填 `frontend`
   - Framework 一般会自动识别为 Vite  
   - Build Command：`npm run build`  
   - Output Directory：`dist`  
4. 点 **Deploy**，等约 1 分钟  
5. 得到 `https://tarot-game-xxx.vercel.app`，**发给朋友这个链接**

以后你改代码并 `git push`，Vercel 会自动更新网站。

---

## 以后更新网站

```bash
cd ~/Desktop/tarot-game
git add .
git commit -m "描述你改了什么"
git push
```

等 Vercel 部署完成（约 1～2 分钟），朋友刷新链接即可看到新版。

---

## 常见问题

**`git push` 要输入密码？**  
GitHub 已不支持密码推送，请用浏览器登录，或安装 [GitHub CLI](https://cli.github.com/) 后执行 `gh auth login`。

**仓库想改成私有？**  
可以 Private，但 Vercel 免费版连私有库也行；朋友仍通过 Vercel 的公开链接访问，看不到你的源码。

**不想用 Vercel？**  
可在 GitHub 仓库 → **Settings** → **Pages**，Source 选 GitHub Actions 或部署 `frontend/dist`（需额外配置 `base` 路径）。
