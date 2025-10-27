const { MongoClient } = require("mongodb");

// MongoDB connection URI (replace with your details)
const uri = "mongodb+srv://nzapp:nzapp%40mongodb@nz-app.uvhvzs0.mongodb.net/nzapp?appName=nz-app";

const dbName = "nzapp";
const collectionName = "visas";

// Function to generate random application number like WV00851132
function generateApplicationNumber() {
    const randomNum = Math.floor(10000000 + Math.random() * 90000000); // 8-digit random
    return `WV${randomNum}`;
}

// Function to generate random client number like 81683823
function generateClientNumber() {
    return Math.floor(10000000 + Math.random() * 90000000); // 8-digit random
}

// Function to generate random passport number like P1234567
function generatePassportNumber() {
    const randomNum = Math.floor(1000000 + Math.random() * 9000000); // 7-digit
    return `P${randomNum}`;
}

// Example DOB (replace with actual value or generate randomly)
const dob = new Date("1993-12-18");
const visaStartDate = new Date()
const visaExpiryDate = new Date("2026-01-01")
const expirtyDate = new Date("2033-10-04")

const newDocument = {
    loginName: "Anshul",
    familyName: "Anshul",
    firstName: "Anshul",
    dob: "16/11/2006",
    gender: "Male",
    visaType: "Work",
    visaStartDate: "27/10/2025",
    firstEntryBefore: "firstEntryBefore",
    passportNationality: "India",
    passportNumber: "Y1564756",
    clientNumber: generateClientNumber(),
    visaExpiryDate: visaExpiryDate,
    numberOfEntries: "numberOfEntries",
    expirtyDate: expirtyDate,
    applicationNumber: generateApplicationNumber()
};

async function run() {
    const client = new MongoClient(uri);

    try {
        await client.connect();
        console.log("Connected to MongoDB");

        const database = client.db(dbName);
        const collection = database.collection(collectionName);

        const result = await collection.insertOne(newDocument);
        console.log(`Document inserted with _id: ${result.insertedId}`);
        console.log("Inserted Document:", newDocument);

    } catch (err) {
        console.error("Error inserting document:", err);
    } finally {
        await client.close();
        console.log("Connection closed");
    }
}

run();
