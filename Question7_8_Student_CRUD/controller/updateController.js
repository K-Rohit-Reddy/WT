const Student = require('../model/student.js')

function getUpdatePage(req, res) {
    res.render('update', { status: '' });
}

async function updateStudent(req, res) {
    try {
        await Student.findOneAndUpdate(
            { id: req.body.rollno },
            {
                name: req.body.name,
                course: req.body.course,
                branch: req.body.branch
            }
        );
        res.render('update', { status: 'Student updated successfully' });
    } catch (error) {
        res.render('update', { status: 'Error updating student' });
    }
}

module.exports = {
    getUpdatePage,
    updateStudent
}
