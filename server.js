import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// FULL correct API base
const API_BASE = "https://api.theshortfilmshowcase.com/api/v1";

// SAME endpoint your frontend uses
const GET_MOVIES = "/home/getMovie";

function escapeHtml(str = "") {
  return (
    str
      ?.replace(/&/g, "&amp;")
      ?.replace(/</g, "&lt;")
      ?.replace(/>/g, "&gt;")
      ?.replace(/"/g, "&quot;")
      ?.replace(/'/g, "&#39;") || ""
  );
}

async function start() {
  const app = express();

  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "custom",
  });

  app.use(vite.middlewares);

  // ----------- CATCH ALL -------------
  app.use(async (req, res) => {
    try {
      const url = req.originalUrl;

      // MATCH: /browse/<id> and /browse/<id>/?abc
      const match = url.match(/^\/browse\/([^/?#]+)(?:[/?#]|$)/);

      let movie = null;

      if (match) {
        const movieId = match[1];

        // FULL CORRECT URL (THIS IS WHAT FRONTEND CALLS)
        const apiUrl = `${API_BASE}${GET_MOVIES}?_id=${movieId}`;

        const apiRes = await fetch(apiUrl);

        console.log(`📡 API Status: ${apiRes.status} ${apiRes.statusText}`);

        if (apiRes.ok) {
          movie = await apiRes.json();
          console.log("🎬 Movie Response ↓↓↓");
          console.log(JSON.stringify(movie, null, 2));
        } else {
          console.log("❌ API returned non-200");
        }
      } else {
        console.log("⚠️ URL did NOT match /browse/:id");
      }

      let template = fs.readFileSync(
        path.resolve(__dirname, "index.html"),
        "utf-8"
      );

      template = await vite.transformIndexHtml(url, template);

      const ogTitle = escapeHtml(
        movie?.project?.title || "The Short Film Show"
      );
      const ogDesc = escapeHtml(
        movie?.project?.synopsis || "Watch great short films."
      );
      const ogImage = escapeHtml(
        movie?.data?.thumbnail?.url ||
          "https://theshortfilmshowcase.com/Logo.png"
      );
      const ogUrl = `https://theshortfilmshowcase.com${url}`;

      const html = template
        .replace(/<!--og-title-->/g, ogTitle)
        .replace(/<!--og-desc-->/g, ogDesc)
        .replace(/<!--og-image-->/g, ogImage)
        .replace(/<!--og-url-->/g, ogUrl);

      res.setHeader("Content-Type", "text/html");
      res.end(html);
    } catch (err) {
      vite.ssrFixStacktrace(err);
      console.error("🔥 SSR ERROR:", err);
      res.status(500).end(err.message);
    }
  });

  app.listen(5173, () => {
    console.log("🚀 SSR Meta Server running at http://localhost:5173");
  });
}

start();
