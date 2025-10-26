import mongoose from "mongoose";

function generateApplicationNumber() {
    const randomNum = Math.floor(10000000 + Math.random() * 90000000);
    return `WV${randomNum}`;
}

function generateClientNumber() {
    return Math.floor(10000000 + Math.random() * 90000000);
}

const VisaSchema = new mongoose.Schema({
    loginName: { type: String, required: true },
    familyName: { type: String, default: "" },
    firstName: { type: String, required: true },
    dob: { type: Date, required: true },
    gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
    visaType: { type: String, default: "" },
    visaStartDate: { type: Date, required: true },
    firstEntryBefore: { type: String, default: "" },
    passportNationality: { type: String, default: "" },
    passportNumber: { type: String, required: true },
    clientNumber: { type: Number, default: generateClientNumber, unique: true },
    visaExpiryDate: { type: Date, required: true },
    numberOfEntries: { type: String, default: "" },
    expirtyDate: { type: Date, required: true },
    applicationNumber: { type: String, default: generateApplicationNumber, unique: true },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Visas || mongoose.model("Visas", VisaSchema);
