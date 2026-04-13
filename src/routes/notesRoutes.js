// routes/notesRoutes.js

const express = require("express");
const router = express.Router();

const { getAllNotes, createNote, updateNotes, deleteNotes,getNotesById} = require("../controller/notesController");

router.get("/", getAllNotes);
router.get("/:id", getNotesById);

router.post("/", createNote);
router.put("/:id", updateNotes);
router.delete("/:id", deleteNotes);

module.exports = router;

