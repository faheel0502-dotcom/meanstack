const express = require("express");
const cors = require("cors");

require("./db");

const jobRoutes = require("./routes/jobs");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/jobs", jobRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});