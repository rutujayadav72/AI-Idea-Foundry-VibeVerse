const API_BASE = '/api/ideas';
let token = localStorage.getItem('token');

function saveToken(t) {
  token = t;
  localStorage.setItem('token', t);
}

function getToken() { return token; }

function showIdeaGenerator() {
  document.getElementById('auth').style.display = 'none';
  document.getElementById('idea-generator').style.display = 'block';
}

async function login() {
  const identifier = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  if (!identifier || !password) return alert("Please enter username/email & password");

  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier, password })
    });

    const data = await res.json();
    if (data.token) {
      saveToken(data.token);
      showIdeaGenerator();
    } else {
      alert(data.message || "Login failed");
    }
  } catch (err) {
    console.error(err);
    alert("Login failed");
  }
}

function register() {
  alert(
    "🚫 This is a demo website. Registration is disabled."
  );
}

function logout() {
  localStorage.removeItem('token');
  token = null;
  document.getElementById('auth').style.display = 'block';
  document.getElementById('idea-generator').style.display = 'none';
}

// Auto-login if token exists
if (token) showIdeaGenerator();


function safeParseJSON(str) {
  if (!str) return "";
  try {
    return JSON.parse(str);
  } catch {
    return str; 
  }
}
function escapeHTML(str) {
  if (typeof str !== "string") return str;
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/^\s*\*\s+/gm, ""); 
}

function formatForDisplay(data) {
  if (!data) return "";

  if (typeof data === "string") return escapeHTML(data);

  if (Array.isArray(data)) {
    return `<ul>${data.map(item => `<li>${formatForDisplay(item)}</li>`).join("")}</ul>`;
  }

  if (typeof data === "object") {
    return `<ul>${Object.entries(data)
      .map(([key, value]) => `<li><strong>${escapeHTML(key)}:</strong> ${formatForDisplay(value)}</li>`)
      .join("")}</ul>`;
  }

  return escapeHTML(String(data));
}





async function generateIdea() {
  const title = document.getElementById("title").value.trim();
  const desc = document.getElementById("desc").value.trim();
  const output = document.getElementById("output");
  const spinner = document.getElementById("spinner");

  if (!title || !desc) return alert("Enter both title and description");

  output.innerHTML = "";
  spinner.style.display = "block";

  try {
    const res = await fetch(`${API_BASE}/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + getToken()
      },
      body: JSON.stringify({ title, description: desc })
    });
    const data = await res.json();
    spinner.style.display = "none";

   output.innerHTML = `
  <div class="idea-card">

    <h2 class="idea-title">${escapeHTML(title)}</h2>

    <section class="pretty-card">
    <h3>🧩 Problem Statement</h3>
    <p>${formatForDisplay(data.problem_statement)}</p>
    </section>
    <section class="pretty-card">
    <h3>💡 Solution Overview</h3>
    <p>${formatForDisplay(data.solution_overview)}</p>
    </section>
    <section class="pretty-card">
    <h3>🛠 Architecture</h3>
    <pre>${formatForDisplay(data.architecture)}</pre>
    </section>
    <section class="pretty-card">
    <h3>🗺 Roadmap</h3>
    <pre>${formatForDisplay(data.roadmap)}</pre>
    </section>
    <section class="pretty-card">
    <h3>📱 Wireframe</h3>
    <pre>${formatForDisplay(data.ui_wireframe)}</pre>
    </section>
    <section class="pretty-card">
    <h3>💰 Monetization</h3>
    <p>${formatForDisplay(data.monetization)}</p>
    </section>
    <section class="pretty-card">
    <h3>👥 Target Audience</h3>
    <p>${formatForDisplay(data.target_audience)}</p>
    </section>
    <section class="pretty-card">
    <h3>⚠️ Challenges</h3>
    <p>${formatForDisplay(data.challenges)}</p>
    </section>
    <section class="pretty-card">
    <h3>📊 Success Metrics</h3>
    <p>${formatForDisplay(data.success_metrics)}</p>
    </section>
    <section class="pretty-card">
    <h3>💻 Tech Stack</h3>
    <p>${formatForDisplay(data.tech_stack)}</p>
    </section>
    <section class="pretty-card">
    <h3>🌱 Sustainability</h3><p>${formatForDisplay(data.sustainability)}</p>
    </section>
    <section class="pretty-card">
    <h3>🚀 Adoption Plan</h3>
    <p>${formatForDisplay(data.adoption_plan)}</p>
    </section>
    <section class="pretty-card">
    <h3>📝 Documentation Plan</h3>
    ${formatForDisplay(data.documentation_plan)}</section>

    <section class="pretty-card"><h3>🔧 Refinement Suggestions</h3>${formatForDisplay(safeParseJSON(data.refinement))}</section>
    <section class="pretty-card"><h3>📈 Pitch Deck Outline</h3>${formatForDisplay(safeParseJSON(data.pitch_deck))}</section>
    <section class="pretty-card"><h3>🏆 Competitor Analysis</h3>${formatForDisplay(safeParseJSON(data.competitor_analysis))}</section>
    <section class="pretty-card"><h3>🛠 7-Day MVP Plan</h3>${formatForDisplay(safeParseJSON(data.mvp_7day_plan))}</section>
    <section class="pretty-card"><h3>🌐 Landing Page Content</h3>${formatForDisplay(safeParseJSON(data.landing_page_content))}</section>
    <section class="pretty-card"><h3>💵 Cost Estimation</h3>${formatForDisplay(safeParseJSON(data.cost_estimation))}</section>

    ${data.image_url ? `<div class="pretty-card image-wrap"><img src="${data.image_url}" alt="Idea Image"/></div>` : ""}

    <button id="downloadPdfBtn" class="download-button">⬇️ Download PDF</button>
  </div>
`;



  setTimeout(() => {
      const btn = document.getElementById("downloadPdfBtn");
      if (btn) btn.addEventListener("click", () => generatePDF(title));
    }, 100);

  } catch (err) {
    spinner.style.display = "none";
    output.textContent = "Error generating idea";
    console.error(err);
  }
  
}

// Auto-login 
if (token) showIdeaGenerator();


function generatePDF(title) {
  const element = document.getElementById("output");

  const opt = {
    margin: 0.4,
    filename: `${title.replace(/\s+/g, "_")}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" }
  };

  html2pdf().set(opt).from(element).save();
}

async function generateIdeasList() {
  const topic = document.getElementById("topic").value.trim();
  const output = document.getElementById("output");
  const spinner = document.getElementById("spinner2");

  if (!topic) return;

  spinner.style.display = "block";
  output.innerHTML = "";

  // Stronger prompt to avoid extra text
  const prompt = encodeURIComponent(
     `Give me a list of 10 professional-level coding or product ideas related to ${topic}.
Each idea should:
- Solve a real-world or business problem
- Be suitable for production-ready or scalable applications
- Reflect industry best practices
- Be appropriate for experienced developers or startup teams
Include a brief explanation for each idea.
Return ONLY a numbered list in this format:
1. Idea Title: Short description
Do not add any introduction or conclusion text.`

  );

  try {
    const res = await fetch(`https://text.pollinations.ai/${prompt}`);
    const text = await res.text();

    spinner.style.display = "none";

    // Extract only numbered lines
    const ideas = text
      .split("\n")
      .filter(line => /^\d+\./.test(line));

    let html = `
      <div class="ideas-container">
        <h3 class="ideas-title">Professional Ideas for "${topic}"</h3>
    `;

    ideas.forEach(line => {
      const clean = line.replace(/^\d+\.\s*/, "");
      const [title, ...descParts] = clean.split(":");
      const desc = descParts.join(":").trim();

      html += `
        <div class="idea-card">
          <h4 class="idea-name">${title.trim()}</h4>
          <p class="idea-desc">${desc || "No description provided."}</p>
        </div>
      `;
    });

    html += `</div>`;
    output.innerHTML = html;

  } catch (err) {
    spinner.style.display = "none";
    output.innerHTML = "<p>Error generating ideas.</p>";
  }
}

