import Job from "../models/Job.js";

export const createJob = async (req, res) => {
    try {
        const { title, description, company, location, salary, skillsRequired, jobType } = req.body;

        const job = await Job.create({
            title,
            description,
            company,
            location,   
            salary, 
            skillsRequired, 
            jobType,
            postedBy: req.user._id
        });

        res.status(201).json(job);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET ALL JOBS - anyone can see this
export const getAllJobs = async (req, res) => {
    try {
        const jobs = await Job.find().populate("postedBy", "name email");
        res.status(200).json(jobs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET SINGLE JOB BY ID
export const getJobById = async (req, res) => {
    try {
        const id = req.params.id;

        const job = await Job.findById(id).populate("postedBy", "name email");
        if(!job){
            return res.status(404).json({ message: "Job not found" });
        }
        res.status(200).json(job);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE JOB - only the recruiter who posted it
export const updateJob = async (req, res) => {
    try {
        const id = req.params.id;

        const job = await Job.findById(id);
        if(!job){
            return res.status(404).json({ message: "Job not found" });
        }
        if(job.postedBy.toString() !== req.user._id.toString()){
            return res.status(403).json({ message: "Not authorized" });
        }
        const updatedJob = await Job.findByIdAndUpdate(id, req.body, { new: true });
        res.status(200).json(updatedJob);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE JOB
export const deleteJob = async (req, res) => {
    try {
        const id = req.params.id;

        const job = await Job.findById(id);
        if(!job){
            return res.status(404).json({ message: "Job not found" });
        }

        if(job.postedBy.toString() !== req.user._id.toString()){
            return res.status(403).json({ message: "Not authorized" });
        }
        const deletedJob = await Job.findByIdAndDelete(id);
        res.status(200).json({message : "Job deleted succesfully"});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};