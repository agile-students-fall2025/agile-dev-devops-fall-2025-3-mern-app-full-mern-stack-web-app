const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.json({
        name: "Haroon Shafi",
        bio: "Hi! I'm a Computer Science student passionate about Agile workflow practices, full-stack development and building useful applications.",
        imageUrl: "/haroon.jpg"
    });
});

module.exports = router;