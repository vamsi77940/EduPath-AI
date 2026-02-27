import express from "express";
import { createServer as createViteServer } from "vite";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 5000;

  app.use(express.json());

  // Load college data
  const collegesPath = path.join(__dirname, "src", "colleges.json");
  const colleges = JSON.parse(fs.readFileSync(collegesPath, "utf-8"));

  // API Routes
  app.get("/api/colleges", (req, res) => {
    res.json(colleges);
  });

  app.post("/api/recommend", (req, res) => {
    const { rank, budget, location, category } = req.body;

    // Filter by category if provided
    let filteredColleges = colleges;
    if (category && category !== "All") {
      filteredColleges = colleges.filter((c: any) => c.category === category);
    }

    // Ranking Algorithm
    const scoredColleges = filteredColleges.map((college: any) => {
      let score = 0;

      // 1. Rank Fit (Higher is better)
      if (rank <= college.cutoff_rank) {
        score += 40;
        const margin = (college.cutoff_rank - rank) / college.cutoff_rank;
        score += Math.min(margin * 10, 10);
      } else {
        const diff = rank - college.cutoff_rank;
        const penalty = (diff / college.cutoff_rank) * 40;
        score += Math.max(0, 40 - penalty);
      }

      // 2. Budget Fit
      if (budget >= college.annual_fees) {
        score += 30;
      } else {
        const diff = college.annual_fees - budget;
        const penalty = (diff / budget) * 30;
        score += Math.max(0, 30 - penalty);
      }

      // 3. Rating
      score += (college.rating / 5) * 20;

      // 4. Location Fit
      if (location && college.location.toLowerCase().includes(location.toLowerCase())) {
        score += 10;
      }

      return { ...college, score: Math.min(Math.round(score), 100) };
    });

    // Sort by score descending
    const recommendations = scoredColleges
      .sort((a: any, b: any) => b.score - a.score)
      .slice(0, 8); // Show more results

    res.json(recommendations);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
