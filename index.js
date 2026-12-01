const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello, mera FYP server chal raha hai!");
});

app.listen(3000, () => {
  console.log("Server chal raha hai: http://localhost:3000");
});