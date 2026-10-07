const fs = require("fs");

const filePath = "largefile.txt";

const stream = fs.createReadStream(filePath, {
    highWaterMark: 64 * 1024 // 64 KB chunks
});

let totalBytes = 0;

stream.on("data", (chunk) => {
    totalBytes += chunk.length;
    console.log(`Received chunk: ${chunk.length} bytes`);
});

stream.on("end", () => {
    console.log("File reading completed.");
    console.log(`Total bytes read: ${totalBytes}`);
});

stream.on("error", (err) => {
    console.error("Error:", err.message);
});const fs = require("fs");

const filePath = "largefile.txt";

const stream = fs.createReadStream(filePath, {
    highWaterMark: 64 * 1024 // 64 KB chunks
});

let totalBytes = 0;

stream.on("data", (chunk) => {
    totalBytes += chunk.length;
    console.log(`Received chunk: ${chunk.length} bytes`);
});

stream.on("end", () => {
    console.log("File reading completed.");
    console.log(`Total bytes read: ${totalBytes}`);
});

stream.on("error", (err) => {
    console.error("Error:", err.message);
});