const fs = require("fs");
const path = require("path");


// folders we don't want to scan
const IGNORED_FOLDERS = [
    "node_modules",
    ".git",
    "dist",
    "build"
];


// allowed file types (code files)
const ALLOWED_EXTENSIONS = [
    ".js",
    ".ts",
    ".py",
    ".java",
    ".cpp",
    ".c",
    ".cs",
    ".go",
    ".rb"
];


// Recursive function to scan directory
function scanDirectory(directoryPath, fileList = []) {

    // Read all items in the directory
    const items = fs.readdirSync(directoryPath);

    items.forEach(item => {

        const fullPath = path.join(directoryPath, item);

        const stat = fs.statSync(fullPath);

        // If item is a directory
        if (stat.isDirectory()) {

            // Ignore unnecessary folders
            if (!IGNORED_FOLDERS.includes(item)) {

                scanDirectory(fullPath, fileList);

            }

        } else {

            // Get file extension
            const ext = path.extname(item);

            // Only include code files
            if (ALLOWED_EXTENSIONS.includes(ext)) {

                fileList.push(fullPath);

            }

        }

    });

    return fileList;

}

module.exports = scanDirectory;