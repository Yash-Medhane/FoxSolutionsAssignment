const express = require("express");
const Book = require("../models/bookModel");
const Library = require("../models/libraryModel");

const router = express.Router({ mergeParams: true });

router.get("/getBooks", async (req, res) => {
  try {
    const { libraryId } = req.params;
    console.log(libraryId);
    const books = await Book.find({ libraryId: libraryId });
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json("Internal Server Error " + error);
  }
});

router.get("/getBookName/:bookId", async(req,res)=>{
  try {
    const {bookId} = req.params;
    const book = await Book.findOne({ bookId: bookId });
    res.status(200).json(book.bookName);
  } catch (error) {
    res.status(500).json("Internal Server Error "+ error);
  }
});

router.post("/addBook", async (req, res) => {
  try {
    const { bookId, bookName, author, price } = req.body;
    const { libraryId } = req.params;

    const alreadyExist = await Book.findOne({ bookId, libraryId });
    if (alreadyExist) {
      return res.status(400).json("Book already exists");
    }

    const library = await Library.findOne({ libraryId });
    if (!library) {
      return res.status(400).json("Library does not exist");
    }

    library.totalBooks += 1;
    await library.save();

    const book = await Book.create({
      bookId,
      bookName,
      author,
      libraryId,
      price,
      registerDate: Date.now(),
    });

    res.status(200).json(book);
  } catch (error) {
    res.status(500).json("Internal Server Error " + error);
  }
});

router.delete("/deleteBook/:bookId", async (req, res) => {
  try {
    const { bookId, libraryId } = req.params;

    const book = await Book.findOne({ bookId, libraryId });
    if (!book) {
      return res.status(400).json("Book does not exist");
    }

    const library = await Library.findOne({ libraryId });
    if (!library) {
      return res.status(400).json("Library does not exist");
    }

    library.totalBooks = Math.max(library.totalBooks - 1, 0);
    await library.save();

    await Book.findOneAndDelete({ bookId, libraryId });
    res.status(200).json("Book deleted successfully");
  } catch (error) {
    res.status(500).json("Internal Server Error " + error);
  }
});

router.put("/updateBook/:bookId", async (req, res) => {
  try {
    const { bookId, libraryId } = req.params;
    const { bookName, author, price } = req.body;
    const book = await Book.findOneAndUpdate(
      { _id: bookId, libraryId },
      { bookName, author, price },
      { new: true }
    );

    if (!book) {
      return res.status(400).json("Book does not exist");
    }

    res.status(200).json(book);
  } catch (error) {
    res.status(500).json("Internal Server Error " + error);
  }
});

module.exports = router;
