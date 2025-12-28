const API_BASE = '/api/ideas';
const spinner = document.getElementById('spinner');
const savedContainer = document.getElementById('saved-ideas');
const token = localStorage.getItem('token');

if (!token) window.location = '/';

function closeModal() {
    document.getElementById('idea-modal').style.display = 'none';
}

function logout() {
    localStorage.removeItem('token');
    window.location = '/';
}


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


function openIdeaModal(idea) {
  const modalBody = document.getElementById('modal-body');

  const refinement = safeParseJSON(idea.refinement);
  const pitchDeck = safeParseJSON(idea.pitch_deck);
  const competitorAnalysis = safeParseJSON(idea.competitor_analysis);
  const mvpPlan = safeParseJSON(idea.mvp_7day_plan);
  const landingPage = safeParseJSON(idea.landing_page_content);
  const costEstimation = safeParseJSON(idea.cost_estimation);
  const roadmap = safeParseJSON(idea.roadmap);
  const Wireframe = safeParseJSON(idea.ui_wireframe);
  const success_metrics = safeParseJSON(idea.success_metrics);
  const tech_stack = safeParseJSON(idea.tech_stack);
  const architecture = safeParseJSON(idea.architecture);
  const monetization = safeParseJSON(idea.monetization);
  const target_audience = safeParseJSON(idea.target_audience);
  const challenges = safeParseJSON(idea.challenges);
  const sustainability = safeParseJSON(idea.sustainability);
  const adoption_plan = safeParseJSON(idea.adoption_plan);
  const documentation_plan = safeParseJSON(idea.documentation_plan);

  modalBody.innerHTML = `
  <h2 class="idea-title">${escapeHTML(idea.title)}</h2>

  <section class="pretty-card">
  <h3>🧩 Problem Statement</h3>
  <p>${formatForDisplay(idea.problem_statement)}</p>
  </section>
  <section class="pretty-card">
  <h3>💡 Solution Overview</h3>
  <p>${formatForDisplay(idea.solution_overview)}</p>
  </section>
  <section class="pretty-card">
  <h3>🛠 Architecture</h3>
  <pre>${formatForDisplay(architecture)}</pre>
  </section>
  <section class="pretty-card">
  <h3>🗺 Roadmap</h3>
  <pre>${formatForDisplay(roadmap)}</pre>
  </section>
  <section class="pretty-card">
  <h3>📱 Wireframe</h3>
  <pre>${formatForDisplay(Wireframe)}</pre>
  </section>
  <section class="pretty-card">
  <h3>💰 Monetization</h3>
  <p>${formatForDisplay(monetization)}</p>
  </section>
  <section class="pretty-card">
  <h3>👥 Target Audience</h3>
  <p>${formatForDisplay(target_audience)}</p>
  </section>
  <section class="pretty-card">
  <h3>⚠️ Challenges</h3>
  <p>${formatForDisplay(challenges)}</p>
  </section>
  <section class="pretty-card">
  <h3>📊 Success Metrics</h3>
  <p>${formatForDisplay(success_metrics)}</p>
  </section>
  <section class="pretty-card">
  <h3>💻 Tech Stack</h3>
  <p>${formatForDisplay(tech_stack)}</p>
  </section>
  <section class="pretty-card">
  <h3>🌱 Sustainability</h3>
  <p>${formatForDisplay(sustainability)}</p>
  </section>
  <section class="pretty-card">
  <h3>🚀 Adoption Plan</h3>
  <p>${formatForDisplay(adoption_plan)}</p>
  </section>
  <section class="pretty-card"><h3>📝 Documentation Plan</h3><p>${formatForDisplay(documentation_plan)}</p></section>

  <section class="pretty-card"><h3>🔧 Refinement Suggestions</h3>${formatForDisplay(refinement)}</section>
  <section class="pretty-card"><h3>📈 Pitch Deck Outline</h3>${formatForDisplay(pitchDeck)}</section>
  <section class="pretty-card"><h3>🏆 Competitor Analysis</h3>${formatForDisplay(competitorAnalysis)}</section>
  <section class="pretty-card"><h3>🛠 7-Day MVP Plan</h3>${formatForDisplay(mvpPlan)}</section>
  <section class="pretty-card"><h3>🌐 Landing Page Content</h3>${formatForDisplay(landingPage)}</section>
  <section class="pretty-card"><h3>💵 Cost Estimation</h3>${formatForDisplay(costEstimation)}</section>

  ${idea.image_url ? `<div class="pretty-card image-wrap"><img src="${idea.image_url}" /></div>` : ""}
  <button id="downloadPdfBtn" class="download-button">⬇️ Download PDF</button>
`;


  document.getElementById('idea-modal').style.display = 'flex';

  // Attach PDF download handler
  setTimeout(() => {
    const btn = document.getElementById("downloadPdfBtn");
    if (btn) btn.addEventListener("click", () => generatePDF(idea.title));
  }, 50);
}


function generatePDF(title) {
    const element = document.getElementById("modal-body");

    const opt = {
        margin: 0.4,
        filename: `${title.replace(/\s+/g, "_")}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: "in", format: "a4", orientation: "portrait" }
    };

    html2pdf().set(opt).from(element).save();
}

// Load Saved Ideas 
async function loadSavedIdeas() {
    savedContainer.innerHTML = '';
    spinner.style.display = 'block';

    try {
        const res = await fetch(`${API_BASE}/saved`, {
            headers: { 'Authorization': 'Bearer ' + token }
        });

        spinner.style.display = 'none';

        if (!res.ok) throw new Error('Failed to fetch saved ideas');

        const ideas = await res.json();

        if (!ideas.length) {
            savedContainer.innerHTML = '<p>No saved ideas yet.</p>';
            return;
        }

        savedContainer.innerHTML = ideas.map((idea, index) => `
            <div class="idea-card" data-index="${index}">
                ${idea.image_url ? `<div class="image-wrap"><img src="${idea.image_url}" /></div>` : ''}
                <h3 class="idea-title">${idea.title}</h3>
            </div>
        `).join('');

        document.querySelectorAll('.idea-card').forEach(card => {
            card.addEventListener('click', () => {
                const index = card.getAttribute('data-index');
                openIdeaModal(ideas[index]);
            });
        });

    } catch (err) {
        spinner.style.display = 'none';
        savedContainer.innerHTML = '<p>Error loading saved ideas.</p>';
        console.error(err);
    }
}

// Initial Load 
loadSavedIdeas();


