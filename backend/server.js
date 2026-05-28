const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/profile", (req, res) => {
  const { name, bio, image } = req.body;

  const profileData = {
    name,
    bio,
    image,
  };

  res.json(profileData);
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
