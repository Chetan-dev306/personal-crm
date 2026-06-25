const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

router.get("/profile", verifyToken, (req, res) => {
    res.json({
        message: "Protected Route Accessed",
        userId: req.user.id
    });
});

module.exports = router;