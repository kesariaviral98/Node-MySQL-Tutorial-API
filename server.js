const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
require("./app/models/db.js");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("Server running");
});

require("./app/routes/tutorial.routes.js")(app);

app.listen(8080, () => {
  console.log("Server running");
});
