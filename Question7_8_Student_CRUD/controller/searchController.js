const Student = require('../model/student.js')

module.exports = {
    getSearchPage: (req, res) => {
        res.render('search', { stuData: [], view: false });
    },

    searchByRollNo: (req, res) => {
        Student.find({ id: req.body.rollno }, (error, student) => {
            if (error) {
                console.log(error);
                res.render('search', { stuData: [], view: true });
            } else {
                console.log(student);
                res.render('search', { stuData: student, view: true });
            }
        });
    }
}
