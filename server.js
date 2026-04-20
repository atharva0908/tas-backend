const express = require("express");
const cors = require("cors");

const app = express();   // 

app.use(cors());         // 
app.use(express.json());

const appointmentRoutes = require("./routes/appointmentRoutes");
app.use("/api/appointments", appointmentRoutes);

app.get("/", (req, res) => {
  res.send("TAS Backend Running 🚀");
});

app.listen(5000, () => {
  console.log("Server running on port 5000 🔥");
});