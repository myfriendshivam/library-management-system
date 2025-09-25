const express = require("express");
const router = express.Router();
const Book = require("../models/book");


// Homepage - show only available books
router.get("/", async (req, res) => {
  try {
    const books = await Book.find({available: true}); // fetch only available books
    res.render("content", { books });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching books");
  }
});






module.exports = router;
