const Student = require('../model/student.js')

function getHomePage(req, res) {
    res.render('home');
}

module.exports = {
    getHomePage
}
