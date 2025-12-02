const Student = require('../model/student.js')

module.exports = {
    getDeletePage: (req, res) => {
        res.render('delete', { status: '' });
    },

    deleteStudent: async (req, res) => {
        try {
            await Student.findOneAndDelete({ id: req.body.rollno });
            res.render('delete', { status: 'Student deleted successfully' });
        } catch (error) {
            res.render('delete', { status: 'Error deleting student' });
        }
    }
}
