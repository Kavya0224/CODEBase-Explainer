// Import service that will handle repo cloning
const repoService = require("../services/repoService");


// Controller function
exports.analyzeRepo = async (req, res) => {

    try {

        // Get repo URL from request body
        const { repoUrl } = req.body;

        if (!repoUrl) {
            return res.status(400).json({
                error: "Repository URL required"
            });
        }

        // Call service to clone repo
        const result = await repoService.cloneRepository(repoUrl);

        res.json({
            message: "Repository cloned successfully",
            data: result
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to analyze repository"
        });

    }

};