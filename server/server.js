const express = require("express");
const path = require("path");

const app = express();

const PORT = 3000;


app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));


app.set("view engine", "ejs");


app.get("/", (req, res) => {
  res.render("index");
});


app.post("/submit", (req, res) => {

  const {
  name,
  email,
  college,
  year,
  skills,
  role
} = req.body;

  res.render("success", {
  name,
  email,
  college,
  year,
  skills,
  role
});

});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});