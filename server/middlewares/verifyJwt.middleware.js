const jwt = require("jsonwebtoken");
const Admin = require("../Models/adminModel");

// @desc      verify jwt token
exports.verifyJwt = async (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      // set Token for Bearer Token
      token = req.headers.authorization.split(" ")[1];
    }
    // Make Sure Token Is Exist
    if (!token) {
      if (req.query.token) {
        token = req.query.token;
      }
      if (!token) {
        console.log("no TOken");
        return res.status(401).json({
          success: false,
          message: "Not Authorize to Accesss this Route",
        });
      }
    }
    try {
      // verify Token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.admin = await Admin.findById(decoded.id).select("+password");
      if (!req.admin) {
        return res
          .status(404)
          .json({
            success: false,
            message: "Admin not found or Invalid token",
          });
      }
      next();
    } catch (err) {
      res
        .status(401)
        .json({
          success: false,
          message: "Not Authorize to Access this Route",
        });
    }
  } catch (err) {
    console.log("err", err);
    return res
      .status(401)
      .json({ success: false, message: "Not Authorize to Access this Route" });
  }
};
