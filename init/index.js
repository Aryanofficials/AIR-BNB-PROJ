require("dotenv").config({ path: "../.env" });
const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGOOSE_URL = process.env.ATLASDB_URL;

async function main() {
    await mongoose.connect(MONGOOSE_URL);
    console.log("Connected to DB");
}

const initDB = async () => {
    await Listing.deleteMany({});

    initData.data = initData.data.map((obj) => ({
        ...obj,
        owner: "6a0360354bcc67148eb1c79f"
    }));

    await Listing.insertMany(initData.data);

    console.log("Data was initialized");
};

// Execute everything sequentially
async function start() {
    try {
        await main();
        await initDB();
    } catch (err) {
        console.log(err);
    } finally {
        await mongoose.connection.close();
    }
}

start();
