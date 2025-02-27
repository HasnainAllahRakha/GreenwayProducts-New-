const jwt = require("jsonwebtoken");
const Admin = require("../Models/adminModel");

// @desc      verify jwt GWP_Token
exports.verifyJwt = async (req, res, next) => {
  try {
    let GWP_Token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      // set Token for Bearer Token
      GWP_Token = req.headers.authorization.split(" ")[1];
    }
    // Make Sure Token Is Exist
    if (!GWP_Token) {
      if (req.query.GWP_Token) {
        GWP_Token = req.query.GWP_Token;
      }
      if (!GWP_Token) {
        console.log("no TOken");
        return res.status(401).json({
          success: false,
          message: "Not Authorize to Accesss this Route",
        });
      }
    }
    try {
      // verify Token
      const decoded = jwt.verify(GWP_Token, process.env.JWT_SECRET);
      req.admin = await Admin.findById(decoded.id).select("+password");
      if (!req.admin) {
        return res
          .status(404)
          .json({
            success: false,
            message: "Admin not found or Invalid GWP_Token",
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
