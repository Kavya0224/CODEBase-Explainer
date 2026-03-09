const simpleGit = require("simple-git");
const path = require("path");
const fs = require("fs");

const scanDirectory = require("../utils/fileScanner");
const readFileContent = require("../utils/fileReader");


// Clone repo and scan files
exports.cloneRepository = async (repoUrl) => {

    // Force Git binary path (Windows fix)
    const git = simpleGit({
        binary: "C:\\Program Files\\Git\\cmd\\git.exe",
        unsafe: {
            allowUnsafeCustomBinary: true
        }
    });

    // Extract repository name
    const repoName = repoUrl.split("/").pop().replace(".git", "");

    // Local repo path
    const repoPath = path.join(__dirname, "../../repos", repoName);

    // Delete repo if it already exists
    if (fs.existsSync(repoPath)) {
        fs.rmSync(repoPath, { recursive: true, force: true });
    }

    // Clone repository
    await git.clone(repoUrl, repoPath);

    console.log("Repository cloned at:", repoPath);

    // ---------------------------
    // SCAN REPOSITORY FILES
    // ---------------------------
    const files = scanDirectory(repoPath);

    console.log("Total files found:", files.length);

    // ---------------------------
    // READ FILE CONTENTS
    // ---------------------------
    const fileData = files.map((file) => {
        return {
            path: file,
            content: readFileContent(file)
        };
    });

    return {
        repoName,
        totalFiles: files.length,

        // limit response for now
        files: fileData.slice(0, 20)
    };
};