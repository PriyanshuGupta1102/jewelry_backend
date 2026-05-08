require('dotenv').config(); // Sabse upar line 1 par
const router = require('express').Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');

// --- Nodemailer Transporter Setup ---
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// 1. REGISTER (Sign Up)
router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check user
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json("Email already exists!");

        const hashedPassword = await bcrypt.hash(password, 10);
        const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: '1d' });

        const newUser = new User({
            name, email, password: hashedPassword,
            verificationToken: token,
            isVerified: false
        });

        await newUser.save();

        // Verification Link
        const url = `http://localhost:5000/api/auth/verify/${token}`;

        try {
            await transporter.sendMail({
                to: email,
                subject: 'Verify Your LUMINA Account',
                html: `<h1>Welcome to LUMINA</h1><p>Please verify your email by clicking: <a href="${url}">Verify Now</a></p>`
            });
            console.log("✅ Email Sent Successfully to:", email);
            res.status(201).json("Signup successful! Please check your email.");
        } catch (mailErr) {
            console.log("❌ Nodemailer Error:", mailErr);
            res.status(201).json("User registered, but email failed. Verify manually in DB.");
        }

    } catch (err) {
        console.log("❌ Server Error:", err);
        res.status(500).json("Error during registration.");
    }
});

// 2. VERIFY EMAIL
router.get('/verify/:token', async (req, res) => {
    try {
        const user = await User.findOneAndUpdate(
            { verificationToken: req.params.token },
            { isVerified: true, verificationToken: null },
            { new: true }
        );
        if (!user) return res.status(400).send("Invalid Token");
        res.send("<h1>Email Verified! You can now <a href='http://localhost:3000/login'>Login</a></h1>");
    } catch (err) { res.status(500).send("Verification Error"); }
});

// 3. LOGIN
router.post('/login', async (req, res) => {
    try {
        const user = await User.findOne({ email: req.body.email });
        if (!user) return res.status(404).json("User not found!");

        const validPassword = await bcrypt.compare(req.body.password, user.password);
        if (!validPassword) return res.status(400).json("Wrong password!");

        if (!user.isVerified) return res.status(401).json("Please verify your email first!");

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
        res.status(200).json({ token, user: { name: user.name, email: user.email } });
    } catch (err) { res.status(500).json(err); }
});

module.exports = router;