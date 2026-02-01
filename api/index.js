const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

//starting application
const app = express();
const URL = process.env.DB_URL || "test";
const PORT = 3000;

const allow_origins = [
  "https://lazio-dragons.vercel.app/",
  "http://localhost:5173/",
];

//cors policies
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);

      if (allow_origins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  }),
);

app.use(express.json());

mongoose
  .connect(URL)
  .then(() => {
    console.log(`DB Connected`);
  })
  .catch((er) => {
    console.log(`DB dis-connected due to ${er.message}`);
  });

//main route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Back End",
    status_code: 200,
  });
});

app.use((req, res) => {
  return res
    .status(404)
    .json({ status: "Error", data: { message: "route not found" } });
});

app.use((err, req, res, next) => {
  return res.status(err.statusCode || 500).json({
    status: err.statusText,
    data: { message: err.message || "Request Error ! , Please Try Again" },
  });
});

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});

module.exports = app;
