const jwt = require("jsonwebtoken");
const Admin = require("../Models/adminModel");

// @desc      verify jwt GWT_Token
exports.verifyJwt = async (req, res, next) => {
  try {
    let GWT_Token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      // set Token for Bearer Token
      GWT_Token = req.headers.authorization.split(" ")[1];
    }
    // Make Sure Token Is Exist
    if (!GWT_Token) {
      if (req.query.GWT_Token) {
        GWT_Token = req.query.GWT_Token;
      }
      if (!GWT_Token) {
        console.log("no TOken");
        return res.status(401).json({
          success: false,
          message: "Not Authorize to Accesss this Route",
        });
      }
    }
    try {
      // verify Token
      const decoded = jwt.verify(GWT_Token, process.env.JWT_SECRET);
      req.admin = await Admin.findById(decoded.id).select("+password");
      if (!req.admin) {
        return res
          .status(404)
          .json({
            success: false,
            message: "Admin not found or Invalid GWT_Token",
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
