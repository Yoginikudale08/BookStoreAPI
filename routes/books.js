import express from "express";
import Book from "../models/Books.js"; 


const router = express.Router();

// ✅ Get All Books
router.get("/", async (req, res) => {
    const books = await Book.find();
    res.json(books);
});

// ✅ Add New Book
router.post("/", async (req, res) => {
    const { title, author, genre } = req.body;
    if (!title || !author || !genre) return res.status(400).json({ error: "All fields are required" });

    const newBook = new Book({ title, author, genre });
    await newBook.save();
    res.json(newBook);
});

// ✅ Search Books by Title
router.get("/search", async (req, res) => {
    const { query } = req.query;
    const books = await Book.find({ title: new RegExp(query, "i") });
    res.json(books);
});

export default router;
