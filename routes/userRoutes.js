const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');

router.get('/', userController.getUsers);
router.get('/get-one-user', userController.getSingleUsers);

// localhost:3000/users/get-one-user

module.exports = router;



