const jwt = require("jsonwebtoken");

const SECRET_KEY = "hello_this_is_pratham";

function generateToken(email, id = null, verify = false) {

    const payload = {
        email: email,
        id: id,
        verify: verify
    };

    const token = jwt.sign(payload, SECRET_KEY, {
        expiresIn: "1h"
    });

    return token;
}

module.exports = { generateToken };