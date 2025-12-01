const express = require("express");
const path = require("path");
const app = express();

const port = process.env.port || 4000;

console.log("Server will run on PORT:", port);

// Serve static files (HTML, CSS, JS)
app.use(express.static(path.join(__dirname,"public")));

// Redirect root (/) to index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
