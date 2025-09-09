import mongoose from "mongoose";

// Define the schema
const bookSchema = new mongoose.Schema({
    title: { type: String, required: true },
    author: { type: String, required: true },
    genre: String,
    publishedYear: Number
});

// Create the model
const Book = mongoose.model("Book", bookSchema);

export default Book; // ✅ Exporting the model correctly

