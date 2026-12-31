const REPO = process.env.GITHUB_REPO || "Darkstar637/Marks-Tracker";
const FILE_PATH = "data/board-state.json";
const API = "https://api.github.com";
function safeEqual(a, b) {
  const crypto = require("crypto");
  const x = Buffer.from(String(a || ""));
  const y = Buffer.from(String(b || ""));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}
async function github(path, options = {}) {
  const response = await fetch(API + path, {
    ...options,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: "Bearer " + process.env.GITHUB_TOKEN,
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok && response.status !== 404) {
    const error = new Error(data.message || "GitHub API request failed");
    error.status = response.status;
    throw error;
  }
  return { response, data };
}
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (!["GET", "PUT"].includes(req.method)) {
    res.setHeader("Allow", "GET, PUT");
    return res.status(405).json({ error: "Method not allowed" });
  }
  if (!process.env.GITHUB_TOKEN || !process.env.SYNC_PASSWORD) {
    return res.status(503).json({ error: "Cloud storage is not configured on the server yet." });
  }
  if (!safeEqual(req.headers["x-sync-password"], process.env.SYNC_PASSWORD)) {
    return res.status(401).json({ error: "Incorrect sync password." });
  }
  const [owner, repo] = REPO.split("/");
  if (!owner || !repo) return res.status(500).json({ error: "GITHUB_REPO must use owner/repository format." });
  const path = "/repos/" + owner + "/" + repo + "/contents/" + FILE_PATH;
  try {
    const current = await github(path);
    if (req.method === "GET") {
      if (current.response.status === 404) return res.status(200).json({ payload: null, updatedAt: null });
      const decoded = Buffer.from(current.data.content.replace(/\n/g, ""), "base64").toString("utf8");
      const saved = JSON.parse(decoded);
      return res.status(200).json({ payload: saved.payload, updatedAt: saved.updatedAt });
    }
    const payload = req.body && req.body.payload;
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return res.status(400).json({ error: "A valid study data object is required." });
    }
    const content = Buffer.from(JSON.stringify({ updatedAt: new Date().toISOString(), payload }), "utf8").toString("base64");
    const body = {
      message: "Update private ICSE study backup",
      content,
      ...(current.response.status === 200 ? { sha: current.data.sha } : {})
    };
    const saved = await github(path, { method: "PUT", body: JSON.stringify(body) });
    return res.status(200).json({ ok: true, sha: saved.data.content && saved.data.content.sha });
  } catch (error) {
    console.error("GitHub storage error:", error.message);
    return res.status(error.status || 500).json({ error: error.status === 403 ? "GitHub denied access. Check token repository access and Contents read/write permission." : "Could not access GitHub storage. Check server configuration and try again." });
  }
};
