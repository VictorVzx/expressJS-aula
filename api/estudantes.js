const express = require('express');
const router = express.Router()

router.get('/', (req, res) => {
    res.send('Aba de estudantes!')
})


module.exports = router