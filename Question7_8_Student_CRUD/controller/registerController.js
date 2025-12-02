const Student = require('../model/student.js')

module.exports = {
    getRegisterPage: (req, res) => {
        res.render('register', { status: '' });
    },

    addStudent: (req, res) => {
        const student = new Student({
            name: req.body.name,
            id: req.body.id,
            course: req.body.course,
            branch: req.body.branch
        });
        student.save((error) => {
            if (error) {
                res.render('register', { status: 'Error adding student' });
            } else {
                res.render('register', { status: 'Student added successfully' });
            }
        });
    }
}
