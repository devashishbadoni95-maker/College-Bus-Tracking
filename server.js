const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// 🔐 LOGIN API
app.post("/login", (req, res) => {
  const { username, password, role } = req.body;

  console.log("LOGIN REQUEST:", username, password, role);

  // DRIVER
  if (role === "driver" && username === "driver01" && password === "bus@123") {
    return res.json({ success: true });
  }

  // STUDENT
  if (role === "student" && username === "student01" && password === "std@123") {
    return res.json({ success: true });
  }

  res.json({ success: false });
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("🚀 Server running on port " + PORT);
});



