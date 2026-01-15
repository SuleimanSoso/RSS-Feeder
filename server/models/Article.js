import mongoose from "mongoose";

const articleSchema = new mongoose.Schema({
    feedId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Feed",
    },
    title: String,
    link: String,
    content: String,
    pubDate: String,
});

export default mongoose.model("Article", articleSchema);