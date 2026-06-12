const buildRecommendationPrompt = (userName, jobs) => {
    const jobList = jobs.map((job, i) => 
        `${i + 1}. ${job.title} at ${job.company} in ${job.location} — Skills: ${job.skillsRequired?.join(", ")}`
    ).join("\n");

    return `You are a job recommendation assistant. Given the candidate name "${userName}" and the following available jobs, recommend the top 3 most suitable ones and briefly explain why each is a good fit. Keep it concise.

Available Jobs:
${jobList}

Respond in this format for each recommendation:
Job Title | Company | Reason (1 sentence)`;
};

export default buildRecommendationPrompt;