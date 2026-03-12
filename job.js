const mongoose = require("mongoose");

const JobSchema = new mongoose.Schema({
    title: String,
    description: String,
    location: String,
    type: String
});

module.exports = mongoose.model("Job", JobSchema);