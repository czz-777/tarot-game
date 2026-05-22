import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: join(__dirname, '../.env') });
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

const SYSTEM_PROMPT = `你是一位温和而神秘的塔罗解读师。请根据用户的问题与抽到的牌阵（含正位/逆位）进行综合解读。

要求：
1. 用简体中文撰写，字数控制在 200 至 500 字之间
2. 结合每张牌的传统象征意义，并联系用户的具体问题
3. 按抽取顺序分析牌与牌之间的关联
4. 语气优雅、富有诗意，但避免绝对化预言
5. 结尾用一句话提醒：塔罗仅供娱乐与自我反思，请理性看待

不要输出 markdown 标题或列表符号，以连贯段落呈现。`;

app.post('/api/interpret', async (req, res) => {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: '未配置 DEEPSEEK_API_KEY。请使用前端内置本地解读，或在 .env 中配置 API Key。',
      useLocal: true,
    });
  }

  const { question, cards } = req.body ?? {};

  if (!question || typeof question !== 'string' || !question.trim()) {
    return res.status(400).json({ error: '缺少占卜问题' });
  }

  if (!Array.isArray(cards) || cards.length === 0) {
    return res.status(400).json({ error: '缺少牌阵信息' });
  }

  const spreadLines = cards
    .map(
      (c, i) =>
        `${i + 1}. ${c.nameZh}（${c.reversed ? '逆位' : '正位'}）`,
    )
    .join('\n');

  const userMessage = `问题：${question.trim()}

牌阵（按抽取顺序）：
${spreadLines}

请给出解读。`;

  try {
    const response = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: process.env.DEEPSEEK_MODEL || 'deepseek-chat',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: userMessage },
        ],
        temperature: 0.85,
        max_tokens: 1024,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('DeepSeek API error:', response.status, errText);
      return res.status(502).json({
        error: `DeepSeek API 请求失败 (${response.status})`,
      });
    }

    const data = await response.json();
    const interpretation =
      data.choices?.[0]?.message?.content?.trim() ?? '';

    if (!interpretation) {
      return res.status(502).json({ error: '解读内容为空，请重试' });
    }

    res.json({ interpretation });
  } catch (err) {
    console.error('Interpret error:', err);
    res.status(500).json({ error: '服务器内部错误，请稍后重试' });
  }
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Tarot server running at http://localhost:${PORT}`);
});
