const Student = require('../model/student.js')

module.exports = {
    getUpdatePage: (req, res) => {
        res.render('update', { status: '' });
    },

    updateStudent: (req, res) => {
        Student.findOneAndUpdate(
            { name: req.body.cname },
            {
                name: req.body.name,
                id: req.body.id,
                course: req.body.course,
                branch: req.body.branch
            },
            (error) => {
                if (error) {
                    res.render('update', { status: 'Error updating student' });
                } else {
                    res.render('update', { status: 'Student updated successfully' });
                }
            }
        );
    }
}
