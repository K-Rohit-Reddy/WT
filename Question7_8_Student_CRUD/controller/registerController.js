const Student = require('../model/student.js')

module.exports = {
    getRegisterPage: (req, res) => {
        res.render('register', { status: '' });
    },

    addStudent: async (req, res) => {
        try {
            const student = new Student({
                name: req.body.name,
                id: req.body.id,
                course: req.body.course,
                branch: req.body.branch
            });
            await student.save();
            res.render('register', { status: 'Student added successfully' });
        } catch (error) {
            res.render('register', { status: 'Error adding student' });
        }
    }
}
