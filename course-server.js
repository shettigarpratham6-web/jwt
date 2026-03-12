const express = require('express');
const students = require('./students');
const sendVerificationEmail = require('./mailer');
const { generateToken, verifyAccess } = require('./logic');

const app = express();
app.use(express.json());

app.post('/register', (req, res) => {

    const { name, email, password, confirm_password } = req.body;

    if (password !== confirm_password) {
        return res.status(400).json({
            message: "Passwords do not match"
        });
    }

    const token = generateToken(email, null, true);

    students.push({
        name,
        email,
        password,
        token,
        verified: false,
        access: false
    });

    sendVerificationEmail(email, token);

    res.json({
        message: "Registration successful. Check your email for verification."
    });

});

app.get('/verify', (request, response) => {

    try {

        const token = request.query.token;
        console.log(token);

        const user = verifyAccess(token);
        console.log(user);

        if (!user) {
            return response.status(401).json({
                message: "Invalid token"
            });
        }

        const student = students.find((stu) => stu.email === user.email);

        if (!student) {
            return response.status(404).json({
                message: "No user exist"
            });
        }

        student.access = true;
        student.verified = true;

        response.json({
            message: "Email verified successfully"
        });

    } catch (error) {
        response.status(500).json(error);
    }

});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});