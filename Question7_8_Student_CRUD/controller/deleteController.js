const Student = require('../model/student.js')

module.exports = {
    getDeletePage: (req, res) => {
        res.render('delete', { status: '' });
    },

    deleteStudent: (req, res) => {
        Student.findOneAndDelete({ id: req.body.rollno }, (error) => {
            if (error) {
                res.render('delete', { status: 'Error deleting student' });
            } else {
                res.render('delete', { status: 'Student deleted successfully' });
            }
        });
    }
}
