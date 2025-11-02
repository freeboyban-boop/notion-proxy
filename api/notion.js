export default async function handler(req, res) {
  const NOTION_TOKEN = process.env.NOTION_TOKEN;
  const NOTION_VERSION = "2025-09-03";
  const baseUrl = "https://api.notion.com/v1";

  const { path = "/search", method = "POST", body } = req.body || {};

  try {
    const response = await fetch(`${baseUrl}${path}`, {
      method,
      headers: {
        "Authorization": `Bearer ${NOTION_TOKEN}`,
        "Notion-Version": NOTION_VERSION,
        "Content-Type": "application/json",
      },
      body: method === "GET" ? undefined : JSON.stringify(body || {}),
    });

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
