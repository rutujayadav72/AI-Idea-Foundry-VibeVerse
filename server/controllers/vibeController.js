
import axios from "axios";

const HF_API_KEY = process.env.HF_API_KEY || "";

const githubAI = axios.create({
  baseURL: "https://models.inference.ai.azure.com",
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${process.env.GITHUB_TOKEN}`
  },
  timeout: 60000
});

function stringifyContent(obj) {
  if (typeof obj === "string") return obj;
  if (obj?.text) return obj.text;
  return JSON.stringify(obj);
}


async function generateMoodText(mood) {
  if (!mood) return null;

  const prompt = `
You are an imaginative AI that outputs ONLY valid JSON.

Generate 3 creative outputs based on the mood "${mood}":

Return JSON in this EXACT format:
{
  "content": [
    {
      "type": "Short story",
      "title": "Title here",
      "story": "Story text here"
    },
    {
      "type": "Meme idea",
      "title": "Meme title",
      "description": "Meme description"
    },
    {
      "type": "Motivational quote",
      "quote": "Quote text",
      "author": "Optional author"
    }
  ]
}

Do not include any extra text.
`;

  try {
    const res = await githubAI.post("/chat/completions", {
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [{ role: "user", content: prompt }]
    });

    const rawContent = res.data.choices?.[0]?.message?.content;
    if (!rawContent) return null;

    let parsed = JSON.parse(rawContent);

    if (!Array.isArray(parsed.content)) parsed.content = [parsed.content];

    return parsed;

  } catch (err) {
    console.error("GitHub Mood Text Error:", err.response?.data || err.message);
    return null;
  }
}

// Generate mood-based images using HuggingFace
async function generateMoodImages(mood, count = 3) {
  if (!HF_API_KEY) return [];

  const model = "black-forest-labs/FLUX.1-schnell";
  const images = [];

  for (let i = 0; i < count; i++) {
    try {
      const prompt = `A colorful, creative illustration representing the mood "${mood}". Include random variation #${i + 1}.`;
      const response = await axios.post(
        `https://router.huggingface.co/hf-inference/models/${model}`,
        { inputs: prompt },
        {
          headers: {
            Authorization: `Bearer ${HF_API_KEY}`,
            "Content-Type": "application/json",
            Accept: "image/png"
          },
          responseType: "arraybuffer",
          timeout: 60000,
        }
      );

      const base64 = Buffer.from(response.data).toString("base64");
      images.push(`data:image/png;base64,${base64}`);
    } catch (err) {
      console.error("HF ERROR:", err.message);
    }
  }

  return images;
}

const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;

export const generateMoodMusic = async (mood, count = 4) => {
  if (!YOUTUBE_API_KEY || !mood) return [];

  // Mood → search keywords mapping
 const moodMap = {
  happy: "happy lofi songs, chillhop vibes, english hindi marathi",
  sad: "sad lofi songs, emotional chill beats, english hindi marathi",
  romantic: "romantic lofi songs, soft love beats, english hindi marathi",
  energetic: "uplifting lofi beats, feel good chillhop, english hindi marathi",
  chill: "chill lofi beats, relaxing chillhop, english hindi marathi",
  calm: "calm lofi music, peaceful instrumental beats, english hindi marathi",
  angry: "dark lofi beats, intense chillhop instrumental, english hindi marathi",
  focus: "study lofi beats, focus instrumental chillhop, english hindi marathi"
};

  const query =
    moodMap[mood.toLowerCase()] || `${mood} indian songs`;

  const url = "https://www.googleapis.com/youtube/v3/search";

  try {
    const response = await axios.get(url, {
      params: {
        part: "snippet",
        type: "video",
        videoCategoryId: "10", 
        maxResults: count,
        q: query,
        key: YOUTUBE_API_KEY
      },
      timeout: 10000
    });

    if (!response.data?.items) return [];

    return response.data.items.map(item => ({
      title: item.snippet.title,
      channel: item.snippet.channelTitle,
      videoId: item.id.videoId,
      thumbnail: item.snippet.thumbnails?.medium?.url || ""
    }));

  } catch (err) {
    console.error("YOUTUBE MUSIC ERROR:", err.message);
    return [];
  }
};



export const generateMoodContent = async (req, res) => {
  const { mood } = req.body;
  if (!mood) {
    return res.status(400).json({ message: "Mood is required" });
  }

  try {
    const moodTextJson = await generateMoodText(mood);
    if (!moodTextJson) {
      return res.status(500).json({ message: "Failed to generate mood text" });
    }
    const images = await generateMoodImages(mood, 3);
    const music = await generateMoodMusic(mood, 4);
    return res.json({
      content: moodTextJson.content, 
      images,                        
      music                         
    });

  } catch (err) {
    console.error("SERVER ERROR:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};


