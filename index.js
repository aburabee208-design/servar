const express = require("express");
const crypto = require("crypto");

const app = express();
const PORT = process.env.PORT || 3000;

// Secret key - غيّرها لشيء خاص فيك
const SECRET = process.env.SECRET_KEY || "my-super-secret-key-2024";

// ========== Helper ==========
function generateSig(data) {
  return crypto
    .createHmac("sha256", SECRET)
    .update(JSON.stringify(data))
    .digest("hex");
}

// ========== Routes ==========

// الصفحة الرئيسية
app.get("/", (req, res) => {
  res.json({
    status: "online",
    message: "Validation Server is running ✅",
    endpoints: {
      validate: "/validate",
      check: "/check?key=YOUR_KEY",
    },
  });
});

// /validate - يرجع valid مباشرة (زي الموقع اللي شاركته)
app.get("/validate", (req, res) => {
  const payload = {
    valid: true,
    reason: "ok",
    expires: "2099-12-31T23:59:59Z",
  };

  const sig = generateSig(payload);

  res.json({ ...payload, sig });
});

// /check?key=xxx - تحقق من مفتاح معين
app.get("/check", (req, res) => {
  const { key } = req.query;

  // قائمة المفاتيح الصالحة (ممكن تخزنها في ENV)
  const validKeys = (process.env.VALID_KEYS || "key123,key456,demo").split(",");

  if (!key) {
    return res.status(400).json({
      valid: false,
      reason: "no_key_provided",
      expires: null,
      sig: null,
    });
  }

  if (validKeys.includes(key.trim())) {
    const payload = {
      valid: true,
      reason: "ok",
      expires: "2099-12-31T23:59:59Z",
    };
    const sig = generateSig({ ...payload, key });
    return res.json({ ...payload, sig });
  } else {
    const payload = {
      valid: false,
      reason: "invalid_key",
      expires: null,
    };
    const sig = generateSig({ ...payload, key });
    return res.json({ ...payload, sig });
  }
});

// ========== Start ==========
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
