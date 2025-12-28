import { db } from '../db.js';
import axios from 'axios';



const githubAI = axios.create({
  baseURL: "https://models.inference.ai.azure.com",
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${process.env.GITHUB_TOKEN}`
  },
  timeout: 35000
});

async function test() {
  const res = await githubAI.post("/chat/completions", {
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: "Say hi as JSON" }],
    response_format: { type: "json_object" }
  });

  console.log(res.data.choices[0].message);
}

test();

async function generateIdeaText(title, description) {
  const prompt = `
You are an AI that outputs ONLY valid JSON.

Generate a complete, professional, and innovative project idea based on the following:

TITLE: "${title}"
DESCRIPTION: "${description}"

Your JSON must include all the fields below and provide detailed, realistic, and implementable content:

{
  "problem_statement": "Describe the specific problem this project solves, why it matters, who the target audience is, and any pain points. Make it original, imaginative, and creative to maximize innovation points.",
  "solution_overview": "Explain the solution clearly, highlighting creative approaches, AI-driven components, unique features, and practical value. Include real-world applicability and potential impact.",
  "architecture": "Provide a high-level technical architecture including backend, frontend, database schema, APIs, AI models, integrations, cloud services, and any relevant technical considerations. Ensure technical completeness and feasibility.",
  "roadmap": "Give a phased implementation plan with milestones, features per phase, estimated timelines, and steps for scaling. Include testing, deployment, and maintenance strategies.",
  "ui_wireframe": "Describe the user interface layout, main screens, interactions, navigation, and user experience considerations. Include how the design enhances usability, engagement, and overall impact.",
  "monetization": "Provide realistic revenue generation strategies, including subscriptions, freemium models, ads, partnerships, or other creative approaches. Highlight scalability and sustainability.",
  "target_audience": "Specify the primary users, demographics, and use cases. Explain why this audience would adopt and benefit from the solution.",
  "challenges": "Identify potential obstacles in development, deployment, or adoption. Suggest ways to mitigate these challenges.",
  "success_metrics": "Define measurable criteria to evaluate project success, including KPIs, user engagement, adoption rate, revenue targets, and technical performance indicators.",
  "tech_stack": "List recommended technologies, frameworks, libraries, AI models, databases, cloud services, and tools required to implement the project effectively.",
  "sustainability": "Explain how the project can remain viable long-term, including maintenance, scaling, and environmental or social considerations if applicable.",
  "adoption_plan": "Describe how the solution will be marketed or introduced to users, including launch strategies, onboarding, and engagement tactics.",
  "documentation_plan": "Provide guidance for documenting the project clearly, including README structure, inline comments, diagrams, demo or walkthrough suggestions, and best practices for maintainability."
}

Rules:
- Output ONLY valid JSON
- Do NOT include markdown, headings, explanations, or extra text
- Every field MUST be filled with meaningful content
- Focus on innovation, technical execution, impact, usefulness, scalability, and clarity of documentation
- Make the idea detailed, impressive, and practically implementable in the real world
- Include creative and unconventional approaches where possible to maximize innovation points
`;
  try {
    const res = await githubAI.post("/chat/completions", {
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        { role: "user", content: prompt }
      ]
    });

    const json = res.data.choices?.[0]?.message?.content;
    return JSON.parse(json);
  } catch (err) {
    console.error("GitHub Models Error (IdeaText):", err.response?.data || err.message);
    return null;
  }
}

async function generateExtraFields(title, description) {
  const prompt = `
You are an AI that outputs ONLY valid JSON.

Generate the following extra project fields in a **structured JSON format**:

{
  "refinement": {
    "creative": ["List of creative improvement ideas as strings"],
    "technical": ["List of technical improvement ideas as strings"],
    "business": ["List of business improvement ideas as strings"]
  },
  "pitch_deck": [
    {
      "title": "Slide title",
      "bullet_points": ["Bullet point 1", "Bullet point 2", "..."]
    }
  ],
  "competitor_analysis": [
    {
      "name": "Competitor name",
      "gaps": ["List of gaps"],
      "opportunities": ["List of opportunities"],
      "differentiators": ["List of differentiators"]
    }
  ],
  "mvp_7day_plan": [
    {"day": "Day 1", "tasks": ["Task 1", "Task 2"]},
    {"day": "Day 2", "tasks": ["Task 1", "Task 2"]}
  ],
  "landing_page_content": {
    "headline": "Headline text",
    "subheader": "Subheader text",
    "sections": [
      {"title": "Section title", "content": "Section content", "cta": "Call to action text"}
    ],
    "ctas": ["CTA 1", "CTA 2"],
    "marketing_copy": "Marketing description text"
  },
  "cost_estimation": {
    "development": {"frontend": 0, "backend": 0, "database": 0, "testing": 0},
    "hosting": {"aws": 0, "google_cloud": 0, "azure": 0},
    "ai_costs": {"ocr_api": 0, "nlp_api": 0, "ml_models": 0},
    "third_party_tools": {"tool_name": 0},
    "scaling_cost": {"server_expansion": 0, "data_storage": 0, "customer_support": 0}
  }
}

TITLE: "${title}"
DESCRIPTION: "${description}"

Rules:
- Output ONLY valid JSON
- Do NOT include markdown, headings, explanations, or extra text
- Every field MUST be structured as indicated above (use objects or arrays instead of plain text)
- Provide realistic, implementable, and detailed content
- Focus on innovation, technical execution, impact, usefulness, scalability, and clarity of documentation
- Include creative and unconventional approaches to maximize innovation points
`;



  try {
    const res = await githubAI.post("/chat/completions", {
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        { role: "user", content: prompt }
      ]
    });

    const json = res.data.choices?.[0]?.message?.content;
    return JSON.parse(json);
  } catch (err) {
    console.error("GitHub Models Error (ExtraFields):", err.response?.data || err.message);
    return null;
  }
}

async function generateImage(prompt) {
  const HF_API_KEY = process.env.HF_API_KEY || "";

  if (!HF_API_KEY) {
    console.error("Missing HuggingFace API key");
    return "";
  }

  const model = "black-forest-labs/FLUX.1-schnell"; 

  try {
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
        timeout: 60000
      }
    );

    const base64 = Buffer.from(response.data).toString("base64");
    return `data:image/png;base64,${base64}`;

  } catch (err) {
    if (err.response?.data) {
      try {
        const decoded = Buffer.from(err.response.data).toString("utf8");
        console.error("HuggingFace ERROR:", JSON.parse(decoded));
      } catch {
        console.error("HF RAW ERROR:", Buffer.from(err.response.data).toString("utf8"));
      }
    }

    if (err.response?.status === 503) {
      console.log("Model cold-starting… retry in 5 seconds.");
      await new Promise(r => setTimeout(r, 5000));
      return await generateImage(prompt);
    }

    console.error("HF UNKNOWN ERROR:", err.message);
    return "";
  }
}


export const generateIdea = async (req, res) => {
  const { title, description } = req.body;
  const userId = req.user?.id || 0;

  try {
    const ideaText = (await generateIdeaText(title, description)) || {};
    const extraFields = (await generateExtraFields(title, description)) || {};
    const imageUrl = await generateImage(
      `A creative futuristic illustration representing the project: "${title}". ${description}`
    );

    const defaults = {
      user_id: userId,
      title: title || "",
      problem_statement: "",
      solution_overview: "",
      architecture: "",
      roadmap: "",
      ui_wireframe: "",
      monetization: "",
      target_audience: "",
      challenges: "",
      success_metrics: "",
      tech_stack: "",
      sustainability: "",
      adoption_plan: "",
      documentation_plan: "",
      image_url: imageUrl || "",
      refinement: "",
      pitch_deck: "",
      competitor_analysis: "",
      mvp_7day_plan: "",
      landing_page_content: "",
      cost_estimation: ""
    };

    // Merge all AI fields over defaults
    const ideaData = { ...defaults, ...ideaText, ...extraFields, image_url: imageUrl || "" };

   const ideaDataSafe = { ...ideaData };
Object.keys(ideaDataSafe).forEach(key => {
  if (ideaDataSafe[key] === undefined || ideaDataSafe[key] === null) ideaDataSafe[key] = "";
  if (typeof ideaDataSafe[key] === "object") ideaDataSafe[key] = JSON.stringify(ideaDataSafe[key]);
});


await db.query(
  `INSERT INTO ideas (
    user_id, title, problem_statement, solution_overview, architecture, roadmap, ui_wireframe, monetization,
    target_audience, challenges, success_metrics, tech_stack, sustainability, adoption_plan, documentation_plan,
    image_url, refinement, pitch_deck, competitor_analysis, mvp_7day_plan, landing_page_content, cost_estimation
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  [
    ideaDataSafe.user_id,
    ideaDataSafe.title,
    ideaDataSafe.problem_statement,
    ideaDataSafe.solution_overview,
    ideaDataSafe.architecture,
    ideaDataSafe.roadmap,
    ideaDataSafe.ui_wireframe,
    ideaDataSafe.monetization,
    ideaDataSafe.target_audience,
    ideaDataSafe.challenges,
    ideaDataSafe.success_metrics,
    ideaDataSafe.tech_stack,
    ideaDataSafe.sustainability,
    ideaDataSafe.adoption_plan,
    ideaDataSafe.documentation_plan,
    ideaDataSafe.image_url,
    ideaDataSafe.refinement,
    ideaDataSafe.pitch_deck,
    ideaDataSafe.competitor_analysis,
    ideaDataSafe.mvp_7day_plan,
    ideaDataSafe.landing_page_content,
    ideaDataSafe.cost_estimation
  ]
);


    res.json(ideaData);

  } catch (err) {
    console.error("ERROR generating idea:", err.response?.data || err.message);
    res.status(500).json({ message: "Error generating idea" });
  }
};

export const getSavedIdeas = async (req, res) => {
  const userId = req.user?.id || 0;

  try {
    const [rows] = await db.query(
      "SELECT * FROM ideas WHERE user_id=? ORDER BY created_at DESC",
      [userId]
    );
    res.json(rows);
  } catch (err) {
    console.error("ERROR fetching ideas:", err.message);
    res.status(500).json({ message: "Failed to fetch ideas" });
  }
};




















