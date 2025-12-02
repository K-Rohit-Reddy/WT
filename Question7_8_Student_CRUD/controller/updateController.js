const Student = require('../model/student.js')

module.exports = {
    getUpdatePage: (req, res) => {
        res.render('update', { status: '' });
    },

    updateStudent: async (req, res) => {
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
}
