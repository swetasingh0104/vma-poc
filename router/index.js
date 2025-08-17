const express = require("express");
const router = express.Router();

// Example route
router.get("/test", (req, res) => {
  res.send("Test API is working!");
});

router.get("/", function (req, res) {
  const token = req.query.token;
  console.log(token);
  if (token !== process.env.VERIFY_TOKEN) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  res.send("Welcome");
});

router.post("/webhook", function (req, res) {
  const { event, attribute, metadata } = req.body;
  return res.json({
    response: [
      {
        type: "text",
        value: "Hi there, this is a webhook",
      },
    ],
  });
});

module.exports = router;
