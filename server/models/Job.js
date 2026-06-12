import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        description: { type: String, required: true },
        company: { type: String, required: true },
        location: { type: String, required: true },
        salary: Number, 
        skillsRequired: [String],
        jobType: { type : String, enum: ["full-time", "part-time", "internship", "remote"]},
        postedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User"},
        status: { type: String, enum: ["open", "closed"], default: "open" }
    },
    { timestamps: true }
);

export default mongoose.model("Job", jobSchema);