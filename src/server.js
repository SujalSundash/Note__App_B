const express = require("express");
const notesRoutes = require("./routes/notesRoutes");
const { connectDB } = require("./config/db");
const dotenv = require("dotenv");
const rateLimiter = require("./config/middleware/rateLimiter");
const cors = require('cors')
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

connectDB();

// Middleware
app.use(cors({
  origin: "http://localhost:5173",
}));
app.use(express.json());//This middleware will parse JSON bodies : req.body
app.use(rateLimiter);





app.use("/api/notes", notesRoutes);

app.listen(PORT, () => {
  console.log("Server started on PORT :", PORT);
});
