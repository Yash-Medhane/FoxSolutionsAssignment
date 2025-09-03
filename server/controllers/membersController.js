const express = require("express");
const Member = require("../models/memberModel");
const Library = require("../models/libraryModel");

const router = express.Router({ mergeParams: true });

router.get("/getMembers", async (req, res) => {
  try {
    const { libraryId } = req.params;
    const members = await Member.find({ libraryId });
    res.status(200).json(members);
  } catch (error) {
    res.status(500).json("Internal Server Error " + error);
  }
});

router.post("/addMember", async (req, res) => {
  try {
    const { memberId, memberName, address, phone, email, membershipFee, feesPaid } = req.body;
    const { libraryId } = req.params;

    const alreadyExist = await Member.findOne({ memberId, libraryId });
    if (alreadyExist) {
      return res.status(400).json("Member already exists");
    }

    const member = await Member.create({
      memberId,
      memberName,
      libraryId,
      address,
      phone,
      email,
      membershipFee,
      feesPaid,
      registerDate: Date.now(),
    });
    const library = await Library.findOne({ libraryId });
    library.members += 1;
    if(feesPaid){
        library.clearedPayments += 1;
    }
    else{
        library.pendigPayments += 1;
    }

    await library.save();

    res.status(200).json(member);
  } catch (error) {
    res.status(500).json("Internal Server Error " + error);
  }
});

router.delete("/deleteMember/:memberId", async (req, res) => {
  try {
    const { memberId, libraryId } = req.params;
    const member = await Member.findOne({ _id:memberId, libraryId });

    if (!member) {
      return res.status(400).json("Member does not exist");
    }

    await Member.findOneAndDelete({ _id:memberId, libraryId });
     const library = await Library.findOne({ libraryId });
    library.members -= 1;
    await library.save();
    res.status(200).json("Member deleted successfully");
  } catch (error) {
    res.status(500).json("Internal Server Error " + error);
  }
});

router.get("/getMemberName/:memberId", async (req,res) => {
  try {
    const { memberId, libraryId } = req.params;
    const member = await Member.findOne({ memberId, libraryId });

    if (!member) {
      return res.status(404).send("Member not found");
    }

    res.status(200).send(member.memberName);
  } catch (error) {
    res.status(500).send("Internal Server Error " + error);
  }
});

router.put("/updateMember/:memberId", async (req, res) => {
  try {
    const { memberId, libraryId } = req.params;
    const { memberName, address, phone, email, membershipFee, feesPaid } = req.body;

    console.log(req.params);

    const member = await Member.findOneAndUpdate(
      { _id: memberId, libraryId },
      { memberName, address, phone, email, membershipFee, feesPaid },
      { new: true }
    );
    if (!member) {
      return res.status(400).json("Member does not exist");
    }

    res.status(200).json(member);
  } catch (error) {
    res.status(500).json("Internal Server Error " + error);
  }
});

module.exports = router;
