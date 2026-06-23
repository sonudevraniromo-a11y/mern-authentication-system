const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASS,
    },
});

console.log(process.env.EMAIL);
console.log(process.env.EMAIL_PASS);
    
module.exports = transporter;
