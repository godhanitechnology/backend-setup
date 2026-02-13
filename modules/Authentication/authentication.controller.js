const { logger } = require("../../utils/logger");
const { InternalServerError } = require("../../helpers/responseHelpers");
const {
  userRegistrationService,
  userLoginService,
} = require("./authentication.service");
const { handleServiceResponse } = require("../../constants");

const userRegistrationController = async (req, res) => {
  try {
    const data = await userRegistrationService(req.body);
    handleServiceResponse(res, data, "User Registration Failed");
  } catch (error) {
    logger.error(error);
    logger.error(
      "------------  ERROR FROM : userRegistrationController ------------ "
    );
    InternalServerError(res, "SOMETHING WENT WRONG, PLEASE TRY AGAIN..!");
  }
};

const userLoginController = async (req, res) => {
  try {
    const data = await userLoginService(req.body);
    handleServiceResponse(res, data, "User Login Failed");
  } catch (error) {
    logger.error(error);
    logger.error(
      "------------  ERROR FROM : userLoginController ------------ "
    );
    InternalServerError(res, "SOMETHING WENT WRONG, PLEASE TRY AGAIN..!");
  }
};

module.exports = {
  userRegistrationController,
  userLoginController,
};
