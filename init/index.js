const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });
const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

const MONGOOSE_URL = process.env.ATLASDB_URL || "mongodb://127.0.0.1:27017/wanderLust";

const DEMO_OWNER = {
    username: "wanderlust",
    email: "demo@wanderlust.com",
    password: "wanderlust123",
};

async function main() {
    await mongoose.connect(MONGOOSE_URL);
    console.log("Connected to DB");
}

const initDB = async () => {
    let ownerUser = await User.findOne({ username: DEMO_OWNER.username });
    if (!ownerUser) {
        const newUser = new User({
            username: DEMO_OWNER.username,
            email: DEMO_OWNER.email,
        });
        ownerUser = await User.register(newUser, DEMO_OWNER.password);
        console.log(`Created demo owner user: ${DEMO_OWNER.username}`);
    } else {
        await ownerUser.setPassword(DEMO_OWNER.password);
        await ownerUser.save();
        console.log(`Using existing demo owner user: ${DEMO_OWNER.username}`);
    }

    await Listing.deleteMany({});

    initData.data = initData.data.map((obj) => ({
        ...obj,
        owner: ownerUser._id,
    }));

    await Listing.insertMany(initData.data);

    console.log("Data was initialized");
    console.log(`Login credentials -> Username: ${DEMO_OWNER.username} | Password: ${DEMO_OWNER.password}`);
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
