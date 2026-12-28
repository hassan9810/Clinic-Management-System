const fs = require("fs");
const { validationResult } = require("express-validator");
module.exports = (request, response, next) => {
  let errors = validationResult(request);
  if (!errors.isEmpty()) {
    // do not keep the uploaded photo of a rejected request
    if (request.file) fs.unlink(request.file.path, () => {});
    let errorMessage = errors
      .array()
      .map((error) => error.msg)
      .join(" , ");
    let error = new Error("💥Validation error💥" + errorMessage + "💥");
    error.status = 422;
    next(error);
  } else next();
};
