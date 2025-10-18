const express = require("express");
const path = require("path");
const app = express();
const port = 8080;
const { v4: uuidv4 } = require('uuid');
var methodOverride = require('method-override') 

// Set EJS as template engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Serve static files
app.use(express.static(path.join(__dirname, "public")));
 
// Parse form data
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'))
// Sample posts data
let posts = [
  { id: uuidv4(), username: "Ritwick", content: "I love Football" },
  { id: uuidv4(), username: "Messi", content: "I love Barcelona" },
  { id: uuidv4(), username: "Xavi", content: "I love Spain" },
];

// Route: show all posts
app.get("/posts", (req, res) => {
  res.render("index", { posts });
});

// Route: show new post form
app.get("/posts/new", (req, res) => {
  res.render("new");
});

// Route: handle form submission (POST)
app.post("/posts", (req, res) => {
  const { username, content } = req.body;
  let id=uuidv4();
  posts.push({ id,username, content });
  res.redirect("/posts");
});

// Route: show individual post by ID
app.get("/posts/:id", (req, res) => {
  const { id } = req.params;
  const post = posts.find((p) => p.id === id);
  if (!post) return res.send("Post not found");
  res.render("show.ejs", { post });
});

app.patch("/posts/:id",(req,res)=>{
  const { id } = req.params;
  const newcontent=req.body.content;
  const post = posts.find((p) => p.id === id);
  post.content=newcontent;
  res.redirect("/posts");
})

app.get("/posts/:id/edit",(req,res)=>{
  const { id } = req.params;
  const post = posts.find((p) => p.id === id);
  res.render("edit.ejs",{post});
})
app.delete("/posts/:id", (req, res) => {
  const { id } = req.params;
  posts = posts.filter((p) => p.id !== id); // remove the post from array
  res.redirect("/posts");
});
app.listen(port, () => {
  console.log("✅ Server started at http://localhost:" + port);
});
