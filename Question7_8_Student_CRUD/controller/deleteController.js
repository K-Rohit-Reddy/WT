const Student = require('../model/student.js')

function getDeletePage(req, res) {
    res.render('delete', { status: '' });
}

async function deleteStudent(req, res) {
    try {
        await Student.findOneAndDelete({ id: req.body.rollno });
        res.render('delete', { status: 'Student deleted successfully' });
    } catch (error) {
        res.render('delete', { status: 'Error deleting student' });
    }
}

module.exports = {
    getDeletePage,
    deleteStudent
}
