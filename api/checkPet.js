// checkPet.js – für Vercel Serverless Functions
export default function handler(req, res) {
  const TARGET_PET = "Los Combinasion";
  const TARGET_KEY = "Luca123";

  const { pet, key } = req.query;

  if (key !== TARGET_KEY)
    return res.status(401).json({ success: false, message: "❌ Ungültiger Key" });

  if (pet !== TARGET_PET)
    return res.status(400).json({ success: false, message: "❌ Nur Los Combinasion wird unterstützt" });

  res.status(200).json({
    success: true,
    found: true,
    server: "server_1",
    message: `${TARGET_PET} gefunden auf server_1`
  });
}
