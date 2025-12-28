# AI Idea Foundry & Vibeverse
**About AI Foundry & Why I Built It**
AI Foundry was created to help students, beginners, and aspiring creators turn vague ideas into clear, actionable projects.
As a beginner myself, I often found myself stuck at the very first step. I had ideas I was excited about, but I didn’t know how to plan them properly or move forward with confidence. After talking to other students and creators, I realized this wasn’t just my problem—many people struggle with the same “idea paralysis.” AI Foundry was built to solve that exact gap.
The goal of the platform is simple: help users go from a messy idea to a clear plan without losing momentum. It combines AI assistance, structured planning, and creativity to guide users step by step, instead of overwhelming them. To keep the experience light and motivating, I also added VibeVerse, an entertainment-focused feature designed to make learning and creating feel enjoyable rather than stressful.

---

## ✨ Features
  **AI Idea Foundry** :
- **Idea Refinement Suggestions** - AI-powered feedback to improve ideas creatively, technically, and from a business perspective.
- **Problem & Solution Definition** -Clear statements that help users understand what problem they are solving and how their idea addresses it.
- **7-Day MVP Plan** - A simple, day-by-day roadmap to build a minimal viable product within a week.
- **Pitch Deck Outline** -  A structured pitch deck template that helps users present their idea clearly and professionally.
- **Competitor Analysis** -  Insights into competitors, market gaps, opportunities, and differentiators.
- **Landing Page Content** - Pre-generated headlines, sections, CTAs, and marketing copy to quickly showcase the idea.
- **Cost Estimation** -  A breakdown of development, hosting, AI usage, third-party tools, and potential scaling costs.
- **Architecture & Roadmap** - A high-level technical structure and phased development roadmap.
- **Wireframes & UI Mockups** - Visual guidance to help users imagine and communicate their product interface.
- **Monetization Strategy** -  Suggestions for revenue models and long-term growth.
- **Target Audience & Success Metrics** -  Helps define who the product is for and how progress should be measured.
- **Tech Stack Recommendations** -  Guidance on suitable technologies based on the project’s needs.
- **Sustainability & Adoption Plan** -  Strategies to encourage long-term usage and user adoption.
- **Documentation Plan** - Ensures proper documentation for smoother development and future scalability.

- Searched Ideas get automatically saved to users Profile and user can download it as PDF Formate.

  **VibeVerse** :
  It generate the content according mood. Just type your mood and it will give a small story, meme idea, motivation quote, images and music to shine your day.

---

## 🏗️ Tech Stack

| Layer | Tech |
|-------|------|
| **Frontend** | HTML, CSS, JavaScript |
| **Backend** | Node.js + Express |
| **Database** | MySQL |
| **AI Model** | GitHub Model, Hugging Face, Google Console Cloud |
| **Version Control** | Git + GitHub |

---
## 🚀 Setup & Installation

### 1️⃣ Clone the repository
```bash
git clone https://github.com/rutujayadav72/AI-Idea-Foundry-VibeVerse.git
cd AI-Idea-Foundry-VibeVerse

```

### 2. Install Dependencies
```bash
npm intall

```
### 3. Set Up Environment Variables

```dotenv.

PORT=3000

MYSQLHOST=Your_Mysql_host
MYSQLUSER=root
MYSQLPASSWORD=Your_mysql_password
MYSQL_DATABASE=railway

JWT_SECRET=Your_JWT_SECRET
YOUTUBE_API_KEY=Your_API_Key  (Google cloud console)
HF_API_KEY = Your_API_Key  (Hugging Face)
GITHUB_TOKEN=Your_Token (GitHub Model)


```
### 4. Set Up the MySQL Database

```sql

CREATE DATABASE ai_idea_foundry;

USE ai_idea_foundry;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE,
    username VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255),
    provider VARCHAR(50) DEFAULT 'local'
);

CREATE TABLE ideas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    problem_statement LONGTEXT,
    solution_overview LONGTEXT,
    architecture LONGTEXT,
    roadmap LONGTEXT,
    ui_wireframe LONGTEXT,
    monetization LONGTEXT,
    target_audience LONGTEXT,
    challenges LONGTEXT,
    success_metrics LONGTEXT,
    tech_stack LONGTEXT,
    sustainability LONGTEXT,
    adoption_plan LONGTEXT,
    documentation_plan LONGTEXT,
    image_url LONGTEXT,
    refinement LONGTEXT,
    pitch_deck LONGTEXT,
    competitor_analysis LONGTEXT,
    mvp_7day_plan LONGTEXT,
    landing_page_content LONGTEXT,
    cost_estimation LONGTEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

```
### 6. Start the Server
 ```bash
 npm start

```
