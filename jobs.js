const express = require("express");
const router = express.Router();
const Job = require("../models/job");

// add job
router.post("/add", async (req, res) => {

    const job = new Job({
        title: req.body.title,
        description: req.body.description,
        location: req.body.location,
        type: req.body.type
    });

    await job.save();

    res.json({message:"Job added"});
});

// get all jobs
router.get("/all", async (req, res) => {

    const jobs = await Job.find();

    res.json(jobs);
});

module.exports = router;