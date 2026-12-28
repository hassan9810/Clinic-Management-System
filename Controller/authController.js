const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const users = require("../Models/usersModel");
exports.login = async (request, response, next) => {
  try {
    const { email, password } = request.body;
    const foundUser = await users.findOne({_email: email});
    // same answer for both cases, so that nobody can find out who has an account
    if (!foundUser) {
      return response.status(401).json({ message: "Invalid Credentials" });
    }
    const isMatch = await bcrypt.compare(password, foundUser._password);
    if (!isMatch) {
      return response.status(401).json({ message: "Invalid Credentials" });
    }
    
    const token = jwt.sign(
      {
        role: foundUser._role,
        email,
        id: foundUser._idInSchema,
        forClinic: foundUser._forClinic || undefined,
        id: foundUser._idInSchema,
      },
      process.env.SECRET_KEY,
      { expiresIn: "1h" }
    );    
    return response.status(200).json({ message: `${foundUser._role.charAt(0).toUpperCase() + foundUser._role.slice(1)} login successful`, token });
  } catch (error) {next(error);}
};
