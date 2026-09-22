const fs = require('fs');
const watcher = fs.watch("intro.txt", (eventType, filename) => {
    console.log("Event Type:", eventType);
    console.log("Filename:", filename);
});