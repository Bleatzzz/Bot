const fs = require("fs");

module.exports = ( Client ) => {

    fs.readdir("./handlers/", (err, files) => {
        if (err) console.error(err);
        let jsfiles = files.filter(f => f.split(".").pop() === "js");
        if (jsfiles.length <= 0) return 
        jsfiles.forEach((f, i) => {
            require(`./handlers/${f}`);
        });
    });
}