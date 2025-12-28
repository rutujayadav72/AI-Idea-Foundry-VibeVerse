async function generateMoodContent() {
  const mood = document.getElementById("moodInput").value.trim();
  const spinner = document.getElementById("spinnerMood");
  const output = document.getElementById("outputMood");

  if (!mood) {
    alert("Type your feeling first!");
    return;
  }

  spinner.style.display = "block";
  output.innerHTML = "";

  try {
    const res = await fetch("/api/vibe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mood }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Error from API");

    let html = "";

    if (Array.isArray(data.content)) {
      data.content.forEach((c, i) => {
        const item = typeof c === "object" ? c : { type: "Text", story: String(c) };

        let htmlBlock = "";

        switch (item.type) {
          case "Short story":
            htmlBlock = `
              <div class="vibe-card" style="animation-delay:${i * 0.3}s">
                <h3>${item.type}: ${item.title || "Untitled"}</h3>
                <p>${item.story || ""}</p>
              </div>`;
            break;

          case "Meme idea":
            htmlBlock = `
              <div class="vibe-card" style="animation-delay:${i * 0.3}s">
                <h3>${item.type}: ${item.title || "Untitled"}</h3>
                <p>${item.description || ""}</p>
              </div>`;
            break;

          case "Motivational quote":
            htmlBlock = `
              <div class="vibe-card" style="animation-delay:${i * 0.3}s">
                <h3>${item.type}</h3>
                <p>"${item.quote || ""}"</p>
                ${item.author ? `<p>- ${item.author}</p>` : ""}
              </div>`;
            break;

          default:
            htmlBlock = `
              <div class="vibe-card" style="animation-delay:${i * 0.3}s">
                <p>${JSON.stringify(item)}</p>
              </div>`;
        }

        html += htmlBlock;
      });
    }

    if (Array.isArray(data.images) && data.images.length) {
      data.images.forEach((img, i) => {
        html += `
          <div class="vibe-card" style="animation-delay:${i * 0.3}s">
            <img src="${img}" alt="Mood image" />
          </div>`;
      });
    }

    // 🎵 MUSIC SECTION
if (Array.isArray(data.music) && data.music.length) {
  html += `
    <div class="vibe-section">
      <h2 class="vibe-section-title">Mood Music 🎶</h2>
    </div>
  `;

  data.music.forEach((song, i) => {
    html += `
      <div class="vibe-card music-card" style="animation-delay:${i * 0.3}s">
        <h4>${song.title}</h4>
        <p class="music-channel">${song.channel || ""}</p>

        <iframe
          width="100%"
          height="200"
          src="https://www.youtube.com/embed/${song.videoId}"
          loading="lazy"
          frameborder="0"
          allow="autoplay; encrypted-media"
          allowfullscreen>
        </iframe>
      </div>
    `;
  });
}


    output.innerHTML = html;

  } catch (err) {
    console.error("Vibe Error:", err);
    output.innerHTML = `<p style="color:red;">Failed to generate mood content.</p>`;
  } finally {
    spinner.style.display = "none";
  }
}

