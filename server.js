const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.static("public"));

let count = 0;

// load saved count
if (fs.existsSync("count.txt")) {
    count = parseInt(fs.readFileSync("count.txt"));
}

app.get("/visit", (req, res) => {
    count++;
    fs.writeFileSync("count.txt", count.toString());
    res.json({ visits: count });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
