const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const token = req.cookies.token;
  console.log("USer cookies: ", req.cookies)

  if (!token) {
    console.log("User Not Athenticated");
    return res.status(401).json({ message: "No token, access denied" });
  }

  try {
    const decoded = jwt.verify(
      token,
      "imELHx6fCCtFLDH1i1nPvLWqquFGVut7Lqwxqupzweq"
    );
    req.user = decoded.id;
    console.log("User Athenticated");
    next();
  } catch (err) {
    console.log("User Not Athenticated");
    res.status(401).json({ message: "Invalid token" });
  }
};
