const Student = require('../model/student.js')

module.exports = {
    getHomePage: (req, res) => {
        res.render('home');
    }
}
