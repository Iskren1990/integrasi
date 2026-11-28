const fs = require("fs");
const path = require("path");
const { isEmail } = require("../utils");

const DATA_DIR = path.join(__dirname, "..", "data");
const MESSAGES_FILE = path.join(DATA_DIR, "messages.json");

function saveMessage(entry) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  let list = [];
  if (fs.existsSync(MESSAGES_FILE)) {
    try {
      list = JSON.parse(fs.readFileSync(MESSAGES_FILE, "utf8"));
    } catch {
      list = [];
    }
  }
  list.push(entry);
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(list, null, 2), "utf8");
}

function postContact(req, res, next) {
  try {
    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "").trim();
    const message = String(req.body.message || "").trim();

    if (!name || !email || !message) {
      return res.status(400).json({
        ok: false,
        message: "Моля, попълнете име, имейл и съобщение.",
      });
    }
    if (!isEmail(email)) {
      return res.status(400).json({
        ok: false,
        message: "Невалиден имейл адрес.",
      });
    }
    if (message.length > 4000 || name.length > 120) {
      return res.status(400).json({
        ok: false,
        message: "Съобщението е твърде дълго.",
      });
    }

    saveMessage({
      name,
      email,
      message,
      at: new Date().toISOString(),
    });

    return res.json({
      ok: true,
      message: "Съобщението е изпратено.",
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  postContact,
};
