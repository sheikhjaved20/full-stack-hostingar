const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:3000",
      //add production url
    ],
    credentials: true,
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// API route
app.get("/api/message", (req, res) => {
  res.json({ message: "Hello from the API!" });
});

const PORT = 4000;
app.listen(PORT, () =>
  console.log(`Server is running on port at http://localhost:${PORT}`),
);
