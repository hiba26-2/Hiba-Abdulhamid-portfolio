const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const profilePath = path.join(__dirname, "profile.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "portfilio", "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "portfilio", "public", "index.html"));
});

function loadProfile() {
  try {
    const data = fs.readFileSync(profilePath, "utf8");
    return JSON.parse(data);
  } catch (error) {
    return {
      name: "Hiba",
      career: "Front-End Web Developer",
      description: "Information Systems student at Addis Ababa University (AAU) | UI/UX Engineer. Passionate about building clean, user-friendly web interfaces and digital solutions."
    };
  }
}

function saveProfile(profile) {
  fs.writeFileSync(profilePath, JSON.stringify(profile, null, 2));
}

let currentProfile = loadProfile();

app.get("/api/profile", (req, res) => {
  res.json(currentProfile);
});

app.post("/api/profile", (req, res) => {
  const updatedProfile = {
    ...currentProfile,
    ...req.body
  };

  currentProfile = updatedProfile;
  saveProfile(currentProfile);
  res.json(currentProfile);
});

app.put("/api/profile", (req, res) => {
  const updatedProfile = {
    ...currentProfile,
    ...req.body
  };

  currentProfile = updatedProfile;
  saveProfile(currentProfile);
  res.json(currentProfile);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});