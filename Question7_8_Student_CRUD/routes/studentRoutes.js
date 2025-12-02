const express = require('express');
const router = express.Router();

const homeController = require('../controller/homeController');
const registerController = require('../controller/registerController');
const searchController = require('../controller/searchController');
const updateController = require('../controller/updateController');
const deleteController = require('../controller/deleteController');

// Home
router.get('/', homeController.getHomePage);

// Register
router.get('/page/register', registerController.getRegisterPage);
router.post('/customer/register', registerController.addStudent);

// Search
router.get('/page/search', searchController.getSearchPage);
router.post('/student/fetch', searchController.searchByRollNo);

// Update
router.get('/page/update', updateController.getUpdatePage);
router.post('/customer/update', updateController.updateStudent);

// Delete
router.get('/page/delete', deleteController.getDeletePage);
router.post('/customer/delete', deleteController.deleteStudent);

module.exports = router;
