// Importing our required packages
const express = require("express");
const cors = require("cors");
require("dotenv").config();

//initializing our express app and establishing a PORT
const app = express();
const PORT = process.env.PORT || 3000;

//setup our middleware
app.use(cors());
app.use(express.json());

//set up our test route
app.get("/api/test", (req, res) => {
  res.json({
    status: "BACKEND is ALIVE!",
    timestamp: new Date().toISOString(),
  });
});

//set app to listen on PORT || port 3000
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
