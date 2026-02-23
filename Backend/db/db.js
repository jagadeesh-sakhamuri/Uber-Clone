const mongoose = require('mongoose');

function connectToDb() {
    return mongoose.connect(process.env.DB_CONNECT)
        .then(() => {
            console.log("Connected to DB");
        })
        .catch((err) => {
            console.error("Error connecting to DB:", err);
            process.exit(1);
        });
}

module.exports = connectToDb;