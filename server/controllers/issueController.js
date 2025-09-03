const express = require("express");
const IssueBook = require("../models/issueBookModel");
const Library = require("../models/libraryModel");
const Member = require("../models/memberModel");
const Book = require("../models/bookModel");

const router = express.Router({ mergeParams: true });

router.get("/getIssueBooks", async (req, res) => {
  try {
    const { libraryId } = req.params;
    const issues = await IssueBook.find({ libraryId });
    res.status(200).json(issues);
  } catch (error) {
    res.status(500).json("Internal Server Error " + error);
  }
});

router.post("/addIssueBook", async (req, res) => {
  try {
    const { bookId, bookName, memberId, memberName, libraryId, returnDate, actualReturnDate, isLost, isLostCleared, lostReason } = req.body;

    const issueDate = new Date();

    const parsedReturnDate = new Date(returnDate);

    if (parsedReturnDate < issueDate) {
      return res.status(400).json("Return date cannot be before the current date.");
    }

    const alreadyExist = await IssueBook.findOne({ bookId, memberId, libraryId });
    if (alreadyExist) {
      return res.status(400).json("Issue already exist");
    }
    const book = await Book.findOne({ bookId, libraryId });
    if (!book) {
      return res.status(400).json("Book does not exist");
    }
    const member = await Member.findOne({ memberId, libraryId });
    if (!member) {
      return res.status(400).json("Member does not exist");
    }

    const issueBook = await IssueBook.create({
      bookId,
      bookName,
      memberId,
      memberName,
      libraryId,
      issueDate,
      returnDate,
      actualReturnDate,
      isLost,
      isLostCleared,
      lostReason
    });
    const library = await Library.findOne({ libraryId });
    if (!library) {
      return res.status(400).json("Library does not exist");
    }

    library.issuedBooks += 1;
    await library.save();

    res.status(200).json(issueBook);
  } catch (error) {
    res.status(500).json("Internal Server Error " + error);
  }
});

router.delete("/deleteIssueBook/:id", async (req, res) => {
  try {
    const { id, libraryId } = req.params;
    const issue = await IssueBook.findById(id);
    if (!issue) {
      return res.status(400).json("Issue does not exist");
    }
    await IssueBook.findByIdAndDelete(id);
    const library = await Library.findOne({ libraryId });
    if (!library) {
      return res.status(400).json("Library does not exist");
    }

    library.issuedBooks -= 1;
    library.recievedBooks += 1;
    await library.save();
    res.status(200).json(issue);
  } catch (error) {
    res.status(500).json("Internal Server Error " + error);
  }
});

router.put("/updateIssueBook/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { bookId, bookName, memberId, memberName, libraryId, issueDate, returnDate, actualReturnDate, isLost, isLostCleared, lostReason } = req.body;

    const issueBook = await IssueBook.findByIdAndUpdate(
      id,
      { bookId, bookName, memberId, memberName, libraryId, issueDate, returnDate, actualReturnDate, isLost, isLostCleared, lostReason },
      { new: true }
    );

    res.status(200).json(issueBook);
  } catch (error) {
    res.status(500).json("Internal Server Error " + error);
  }
});

module.exports = router;
