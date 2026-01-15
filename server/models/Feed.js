import mongoose from "mongoose";

const feedSchema = new mongoose.Schema({
    title: String,
    url: {
        type: String,
        required: true,
        unique: true
    }
});

export default mongoose.model("Feed", feedSchema);