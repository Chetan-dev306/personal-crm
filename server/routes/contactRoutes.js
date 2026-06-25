const express = require("express");
const router = express.Router();

const verifyToken =
    require("../middleware/authMiddleware");

const {
    addContact,getContacts,updateContact,deleteContact
} = require("../controllers/contactController");

router.post("/", verifyToken, addContact);
router.get("/", verifyToken, getContacts);
router.put("/:id", verifyToken, updateContact);
router.delete("/:id", verifyToken, deleteContact);

module.exports = router;