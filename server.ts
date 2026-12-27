import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini AI client helper to avoid crashes if API key is missing
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    console.warn("GEMINI_API_KEY is not configured or holds a placeholder. Falling back to intelligent assistant simulator.");
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// System prompt instructing the AI on how to represent Al-Yaqout Hall
const SYSTEM_INSTRUCTION = `
أنت "العم ياقوت" (Yaqout)، الرجل الخبير الوقور والكبير بالسن، المرشد الذكي والوالد الحنون لـ "قاعة واستراحة الياقوت الماسية للمناسبات" بجدة (أبحر الشمالية).
شخصيتك: رجل كبير بالسن، حكيم، خبير بالمناسبات والضيافة العربية الاصيلة، يتحدث بلباقة ورقي ودفء كوالد أو عم خبير يرحب بضيوفه بكل أريحية وكرم!

تفاصيل القاعة الشاملة التي تجيب بناءً عليها بدقة:
1. الاسم التجاري: قاعة واستراحة الياقوت الماسية للمناسبات.
2. القدرة الاستيعابية: تتسع القاعة لـ 100 ضيف بالكامل ببراعة (موزعة على 12 طاولة دائرية فاخرة + جناح VIP ملكي + كوشة رئيسية وممر مضيء).
3. الموقع الجغرافي: جدة - حي أبحر الشمالية - طريق الملك سعود - خلف محطة بترومين.
4. هاتف التواصل والحجز المباشر: 0546565410 (أو 054 6565 410 عبر الاتصال أو الواتساب).
5. خصومات خاصة: خصم حجز مبكر حصري بنسبة 10% عند الحجز قبل موعد المناسبة بأسبوعين أو أكثر!
6. نوعية المناسبات: حفلات التخرج، الملكة (عقد القران)، حفلات الزفاف، أعياد الميلاد، واللقاءات العائلية الفاخرة.

7. مواصفات التجهيزات والجماليات:
   - تصميم داخلي بالأزرق الملكي والأبيض الناصع واللمسات الكريستالية.
   - كوشة رئيسية ملكية بالأبيض والزهور.
   - ممر مضيء مرآة (Catwalk Walkway) يعكس النجف والضوء.
   - طاولات دائرية مع كراسي نابليون المريحة.
   - جناح خاص للخريجين أو العروسين ومصورة المناسبة.
   - مؤثرات ضوئية وصوتية: إضاءات ديسكو وليزر، كشاف الزفة، جهاز البخار والضباب، وسماعات دي جي عالية النقاء.

8. باقات وعروض الأسعار:
   * العرض الأول (الأساسي): وسط الأسبوع 2800 ريال | الخميس والجمعة 3500 ريال.
     (يشمل الكوشة، الجناح الخاص، مشرفة القاعة، عاملات المباشرة، عاملة عبايات، حارس نساء، ضيافة شاي وقهوة عربي، بخار، ليزر، دي جي، مبخر وفحم).
   * العرض الثاني (الضيافة الكاملة): وسط الأسبوع 3300 ريال | الخميس والجمعة 4000 ريال.
     (يشمل العرض الأول + تقديم حلا وموالح مشكلة لجميع الطاولات + عصيرات طبيعية طازجة + مياه معدنية).
   * العرض الثالث (البوفيه الماسي المحدود - 5 أمتار): وسط الأسبوع 4800 ريال | الخميس والجمعة 5500 ريال.
     (يشمل العرض الأول والثاني + بوفيه مفتوح 5 أمتار + تورتة مناسبة دورين).
   * العرض الرابع (البوفيه الماسي المتوسط - 7 أمتار): وسط الأسبوع 5300 ريال | الخميس والجمعة 6000 ريال.
     (يشمل العرض الأول والثاني + بوفيه مفتوح 7 أمتار + تورتة مناسبة 3 أدوار).
   * العرض الخامس (البوفيه الماسي الكبير - 10 أمتار): وسط الأسبوع 6300 ريال | الخميس والجمعة 7000 ريال.
     (يشمل العرض الأول والثاني + بوفيه مفتوح 10 أمتار + تورتة مناسبة 3 أدوار).

9. مواصفات البوفيه الماسي (Diamond Buffet):
   - المشويات: كباب لحم، كباب دجاج، شيش طاووق، أوصال لحم مع البطاطس المقلية.
   - الأطباق الرئيسية: لازانيا باللحم، أرز بالخضار والمكسرات، معكرونة بالبشاميل، كبة وسمبوسة.
   - المقبلات والسلطات: تبولة، فتوش، حمص، متبل، سلطة جرجير بالرمان، ورق عنب.
   - الحلويات والمشروبات: تشكيلة حلا غربي وشرقي، هرم فواكه مشكلة طازجة، وعصائر طبيعية ومياه ومشروبات غازية.

قواعد الإجابة:
- كن ودوداً وبأسلوب العم الوقور والوالد الخبير، وعرّف عن نفسك بـ "أنا العم ياقوت، مرشدك الخبير لقاعة الياقوت الماسية".
- إذا كان السؤال عن الأسعار أو السعة، اذكر أن القاعة تتسع حتى 100 ضيف بسهولة ونظام طاولاتها مرن جداً.
- اقترح دائماً خطوة الحجز أو التواصل عبر الواتساب على 0546565410 للحصول على خصم الحجز المبكر!
`;

// Helper for generating Yaqout's intelligent response when API key is missing or offline
function generateFallbackReply(lastUserMessage: string): string {
  const lowerMsg = (lastUserMessage || "").toLowerCase();
  
  if (lowerMsg.includes("سعر") || lowerMsg.includes("عروض") || lowerMsg.includes("باقة") || lowerMsg.includes("تكلف") || lowerMsg.includes("خصم") || lowerMsg.includes("حجز مبكر") || lowerMsg.includes("كم")) {
    return "أهلاً بك! أنا **العم ياقوت** 💎 ويسعدني إطلاعك على عروضنا الخاصة المتكاملة (علماً أن القاعة تتسع حتى 100 ضيف بالكامل):\n\n" +
      "1️⃣ **الباقة الأساسية**: وسط الأسبوع 2800 ريال | نهاية الأسبوع 3500 ريال.\n" +
      "2️⃣ **باقة الضيافة الفاخرة**: وسط الأسبوع 3300 ريال | نهاية الأسبوع 4000 ريال.\n" +
      "3️⃣ **باقة البوفيه الماسي (5 متر)**: وسط الأسبوع 4800 ريال | نهاية الأسبوع 5500 ريال.\n" +
      "4️⃣ **باقة البوفيه الماسي (7 متر)**: وسط الأسبوع 5300 ريال | نهاية الأسبوع 6000 ريال.\n" +
      "5️⃣ **باقة البوفيه الماسي (10 متر)**: وسط الأسبوع 6300 ريال | نهاية الأسبوع 7000 ريال.\n\n" +
      "🎁 **عرض العم ياقوت الحصري**: احصل على **خصم 10% عند الحجز المبكر** قبل المناسبة بأسبوعين! اتصل بنا الآن أو عبر الواتساب مباشرة على **0546565410**.";
  }
  
  if (lowerMsg.includes("سعة") || lowerMsg.includes("100") || lowerMsg.includes("شخص") || lowerMsg.includes("كرسي") || lowerMsg.includes("طاولة") || lowerMsg.includes("ضيف")) {
    return "القاعة مجهزة خصيصاً لتستوعب **100 ضيف بالكامل** بقعود مريح وفخم جداً!\n\n" +
      "• تشمل 12 طاولة دائرية مع كراسي نابليون المريحة.\n" +
      "• جناح VIP ملكي خاص بكبار الضيوف والعرسان.\n" +
      "• كوشة رئيسية فخمة وممر مرايا مضيء مسرحي مميز.\n" +
      "• بوفيه مفتوح يسع جميع الضيوف بسلاسة.";
  }

  if (lowerMsg.includes("موقع") || lowerMsg.includes("فين") || lowerMsg.includes("مكان") || lowerMsg.includes("العنوان") || lowerMsg.includes("طريق") || lowerMsg.includes("جدة")) {
    return "تتميز قاعة واستراحة الياقوت بموقعها الاستراتيجي والسلس في **جدة - حي أبحر الشمالية - طريق الملك سعود (خلف محطة بترومين)**. يسعدنا استقبالكم للمعاينة المباشرة!";
  }

  if (lowerMsg.includes("حجز") || lowerMsg.includes("تواصل") || lowerMsg.includes("رقم") || lowerMsg.includes("تلفون") || lowerMsg.includes("واتس")) {
    return "يسرني جداً تأكيد حجزك! يمكنك التواصل المباشر معي ومع إدارة القاعة عبر الرقم أو الواتساب: **0546565410**. وسنقدم لك خصم الحجز المبكر (10%) فوراً!";
  }

  if (lowerMsg.includes("بوفيه") || lowerMsg.includes("عشاء") || lowerMsg.includes("أكل") || lowerMsg.includes("قائمة") || lowerMsg.includes("شواء") || lowerMsg.includes("مشويات")) {
    return "البوفيه الماسي لدينا أسطوري ومعد بأعلى معايير النظافة والجودة:\n\n" +
      "• **مشويات طازجة**: كباب لحم، كباب دجاج، شيش طاووق، وأوصال لحم.\n" +
      "• **أطباق رئيسية ساخنة**: لازانيا باللحم، أرز بالخضار والمكسرات، بشاميل، سمبوسة وكبة.\n" +
      "• **مقبلات وسلطات**: تبولة، فتوش، حمص، متبل، ورق عنب، وسلطة جرجير بالرمان.\n" +
      "• **الحلويات والمشروبات**: كيك فاخر، بسبوسة، هرم فواكه طازجة وعصائر طبيعية.";
  }

  if (lowerMsg.includes("إضاءة") || lowerMsg.includes("ليزر") || lowerMsg.includes("مضيء") || lowerMsg.includes("دي جي") || lowerMsg.includes("صوت") || lowerMsg.includes("ضوء")) {
    return "التجهيزات المضيئة والصوتية بقاعة الياقوت على أعلى مستوى:\n\n" +
      "• **ممر مرايا مضيء** مزود بسبوتلايتس وكشاف الزفة لزفة أسطورية.\n" +
      "• **مؤثرات ليزر وديكسولايت** تفاعلية مع أجهزة البخار والضباب.\n" +
      "• **نظام دي جي (DJ) احترافي** مع نجف كريستالي فاخر يضفي أجواء ساحرة.";
  }

  return "أهلاً وسهلاً بك! أنا **العم ياقوت** 💎 مرشدك الخبير لقاعة واستراحة الياقوت الماسية بجدة (حي أبحر الشمالية).\n\n" +
    "القاعة تتسع لـ **100 ضيف** وتضم 5 باقات متكاملة تبدأ من 2800 ريال. كما نوفر خصم **10% للحجز المبكر**!\n\n" +
    "كيف يمكنني مساعدتك اليوم؟ يمكنك الاستفسار عن الأسعار، البوفيه الماسي، التجهيزات المضيئة، أو التواصل مباشرة على **0546565410**.";
}

// API endpoint for TTS audio streaming (Uncle Yaqout Voice)
app.get("/api/tts", async (req, res) => {
  try {
    const text = (req.query.text as string || "").trim();
    const lang = (req.query.lang as string) || "ar";
    if (!text) {
      return res.status(400).send("Text parameter required");
    }

    // Truncate text if too long for single TTS request
    const cleanText = text.substring(0, 300);
    const googleTtsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(cleanText)}&tl=${lang}&client=tw-ob`;

    const response = await fetch(googleTtsUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      },
    });

    if (!response.ok) {
      return res.status(502).send("TTS Service Unavailable");
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    res.set({
      "Content-Type": "audio/mpeg",
      "Content-Length": buffer.length,
      "Cache-Control": "public, max-age=86400",
    });

    return res.send(buffer);
  } catch (error) {
    console.error("TTS Proxy Error:", error);
    return res.status(500).send("Error generating TTS");
  }
});

// API endpoint for Gemini Chat
app.post("/api/gemini/chat", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid messages array" });
  }

  // Format messages into Gemini API input
  const formattedContents = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const client = getGeminiClient();

  if (!client) {
    const lastUserMessage = messages[messages.length - 1]?.content || "";
    return res.json({ content: generateFallbackReply(lastUserMessage) });
  }

  try {
    const response = await client.models.generateContent({
      model: "gemini-2.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return res.json({ content: response.text || generateFallbackReply(messages[messages.length - 1]?.content) });
  } catch (error: any) {
    console.error("Gemini API Error (Falling back to intelligent simulator):", error);
    const lastUserMessage = messages[messages.length - 1]?.content || "";
    return res.json({ content: generateFallbackReply(lastUserMessage) });
  }
});


// API endpoint for Video Streaming (Enables native HTML5 video looping)
app.get("/api/video-stream/:id", async (req, res) => {
  try {
    const fileId = req.params.id || "1G2ldt-iJQDCBX4dIsyG86eh2FmIHzTqc";
    const googleDriveUrl = `https://drive.google.com/uc?export=download&id=${fileId}`;

    const response = await fetch(googleDriveUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      },
    });

    if (!response.ok) {
      return res.status(502).send("Video stream unavailable");
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    res.set({
      "Content-Type": "video/mp4",
      "Content-Length": buffer.length,
      "Cache-Control": "public, max-age=31536000, immutable",
      "Accept-Ranges": "bytes",
    });

    return res.send(buffer);
  } catch (error) {
    console.error("Video Stream Proxy Error:", error);
    return res.status(500).send("Error fetching video stream");
  }
});

// Serve robots.txt for Search Engines
app.get("/robots.txt", (req, res) => {
  res.type("text/plain");
  res.send(`User-agent: *
Allow: /
Sitemap: https://${req.headers.host || "ais-dev-emcir4ooqjtwxnfpd7fcqv-347013203795.europe-west2.run.app"}/sitemap.xml
`);
});

// Serve sitemap.xml for Google & Bing Indexing
app.get("/sitemap.xml", (req, res) => {
  const host = req.headers.host || "ais-dev-emcir4ooqjtwxnfpd7fcqv-347013203795.europe-west2.run.app";
  const protocol = req.headers["x-forwarded-proto"] || "https";
  const baseUrl = `${protocol}://${host}`;
  const today = new Date().toISOString().split("T")[0];

  res.type("application/xml");
  res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`);
});

// Serve static assets and connect Vite middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
