const express = require("express");
require("dotenv").config();
const cors = require("cors");
const testApis = require("./router");
const app = express();

const port = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/", testApis);

app.listen(port, function () {
  console.log(`listening on port ${port}`);
});
