const Notes = require("../models/Notes");
const Note = require("../models/Notes");

const getAllNotes = async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 }); 
    res.status(200).json(notes);
  } catch (error) {
    console.error("Error in getAllNotes:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};


const getNotesById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!getNotesById) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json(note);
  } catch (error) {
    console.error("Error in getNotesById controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    const note = new Note({ title, content });

    const savedNote = await note.save();
    res.status(201).json(savedNote);
  } catch (error) {
    console.error("Error in createNote controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const updateNotes = async (req, res) => {
  try {
    const { title, content } = req.body;

    const updatedNote = await Notes.findByIdAndUpdate(
      req.params.id,
      { title, content }, // <-- no extra braces
      { new: true } // <-- return the updated document
    );

    if (!updatedNote) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.status(200).json(updatedNote);
  } catch (error) {
    console.error("Error in updateNotes controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const deleteNotes = async (req, res) => {
  try {
    const { title, content } = req.body;
    await Notes.findByIdAndDelete(req.params.id, { title, content });

    if (!deleteNotes) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.status(201).json({ message: "Note  deleted sucessfully" });
  } catch (error) {
    console.error("Error in deleteNotes controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  getAllNotes,
  createNote,
  updateNotes,
  deleteNotes,
  getNotesById,
};
