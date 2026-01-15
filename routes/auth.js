const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/userSchema");

// Register
router.post("/register", async (req, res) => {
  console.log("Registration Tried");

  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: "All fields required" });

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      email,
      password: hashedPassword,
    });

    const token = jwt.sign(
      { id: user._id, email },
      "imELHx6fCCtFLDH1i1nPvLWqquFGVut7Lqwxqupzweq",
      {
        expiresIn: "1d",
      }
    );

    console.log("Registration Succeeded");

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    res.status(201).json({
      user: { id: user._id, email: user.email },
    });
  } catch (err) {
    console.log("Registration Failed: ", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Login
router.post("/login", async (req, res) => {
  console.log("Login Tried");
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, email },
      "imELHx6fCCtFLDH1i1nPvLWqquFGVut7Lqwxqupzweq",
      {
        expiresIn: "1d",
      }
    );

    console.log("Login Success");

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    res.json({
      user: { id: user._id, email: user.email },
    });
  } catch (err) {
    console.log("Login Failed");
    res.status(500).json({ message: "Server error" });
  }
});

router.post('/logout', (req, res) => {
  res.clearCookie('token');
  console.log("User Logged Out");
  res.json({ message: 'Logged out' });
});


module.exports = router;
