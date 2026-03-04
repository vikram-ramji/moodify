const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(express.static("./public"));

/**
 * Routes
 */
const authRouter = require("./routes/auth.routes");
const songRouter = require("./routes/song.routes");

app.use("/api/auth", authRouter);
app.use("/api/songs", songRouter);

module.exports = app;
