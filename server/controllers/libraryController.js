const express = require("express");
const Library = require("../models/libraryModel");
const issueBookModel = require("../models/issueBookModel");

const router = express.Router();

router.get("/:libraryId", async (req, res) => {
    try {
        const { libraryId } = req.params;
        const library = await Library.findOne({libraryId: libraryId});

        res.status(200).json(library);
    } catch (error) {
        res.status(500).json("Internal Server Error "+error);
    }
});

router.post("/addLibrary", async (req, res) => {
    try {
        const { libraryId, libraryName} = req.body;
        const alreadyExist = await Library.findOne({libraryId: libraryId});
        if(alreadyExist){
            return res.status(400).json("Library already exist");
        }
        const library = await Library.create({libraryId, libraryName});
        res.status(200).json(library);
    } catch (error) {
        res.status(500).json("Internal Server Error "+error);
    }
});

module.exports = router;