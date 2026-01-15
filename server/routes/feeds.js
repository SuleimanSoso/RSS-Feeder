import express from "express";
import Parser from "rss-parser";
import Feed from "../models/Feed.js";
import Article from "../models/Article.js";

const router = express.Router();
const parser = new Parser();

router.post("/", async (req, res) => {
    try {
        const {url} = req.body;

        const feedData = await parser.parseURL(url);

        const feed = await Feed.create({
            title: feedData.title,
            url,
        });

        const articles = feedData.items.map(item => ({
            feedId: feed._id,
            title: item.title,
            link: item.link,
            content: item.contentSnippet,
            pubDate: item.pubDate,
        }));

        await Article.insertMany(articles);

        res.status(201).json(feed);

    } catch (error) {
        res.status(500).json({error: "Failed to add feed"});
    }
} );

router.get("/articles", async (req, res) => {
    const articles = await Article.find().sort({pubDate: -1});
    res.json(articles);
});

export default router;
