const express = require("express");
const path = require("path");
const app = express();
const port = 8080;

// ✅ Set EJS as template engine
app.set("view engine", "ejs");

// ✅ Set views folder path
app.set("views", path.join(__dirname, "views"));

// ✅ Serve static files from "public" folder
app.use(express.static(path.join(__dirname, "public")));

// ✅ To parse form data
app.use(express.urlencoded({ extended: true }));

// ✅ Start server
app.listen(port, () => {
  console.log("✅ Server started at http://localhost:" + port);
});

// ✅ Sample data
let posts = [
  { username: "Ritwick", content: "I love Football" },
  { username: "Messi", content: "I love Barcelona" },
  { username: "Xavi", content: "I love Spain" }
];

// ✅ Route to render EJS page
app.get("/posts", (req, res) => {
  res.render("index.ejs", { posts });
});

// ✅ Route to show form
app.get("/posts/new", (req, res) => {
  res.render("new.ejs");
});

// ✅ Route to handle form submission
app.post("/posts", (req, res) => {
  const { username, content } = req.body;
  posts.push({ username, content }); // add new data
  res.redirect("./posts");
});
