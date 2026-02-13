const md5 = require("md5");

const { JWT_SECRET_KEY } = require("../../config/index");
const jwt = require("jsonwebtoken");
const { Op } = require("sequelize");
const { logger } = require("../../utils/logger");
const models = require("../../models/index.model");
const { serviceToController } = require("../../helpers/responseHelpers");

const userRegistrationService = async (userData) => {
  try {
    const { full_name, mo_no, email, password } = userData;

    const findUserCredentials = await models.UserModel.findOne({
      where: {
        [Op.or]: [{ mo_no }, { email }],
      },
    });

    if (!findUserCredentials) {
      const insertUserData = await models.UserModel.create({
        full_name,
        mo_no,
        email,
        password: md5(password),
      });

      if (insertUserData) {
        return serviceToController(1, [], "User Registered Successfully");
      } else {
        return serviceToController(2, [], "User Registration Failed");
      }
    } else {
      return serviceToController(2, [], "Phone Number or Email Already Exist");
    }
  } catch (error) {
    logger.error(error);
    logger.error(
      "------------ ERROR FROM : userRegistrationService ------------"
    );
    return serviceToController(4, [], "ERROR FROM : userRegistrationService");
  }
};

const userLoginService = async (loginData) => {
  try {
    const { email, password } = loginData;

    const findUserCredentials = await models.UserModel.findOne({
      where: {
        email,
        password: md5(password),
      },
    });

    if (!findUserCredentials) {
      return serviceToController(2, [], "Invalid email or password");
    }

    if (findUserCredentials !== null) {
      const token = jwt.sign(
        { u_id: findUserCredentials.u_id, email },
        JWT_SECRET_KEY,
        { expiresIn: "7d" }
      );

      const userData = {
        ...findUserCredentials.dataValues,
        auth_token: token,
      };

      await models.UserModel.update(
        { auth_token: token },
        { where: { u_id: findUserCredentials.u_id } }
      );

      return serviceToController(1, userData, "Login Successful");
    } else {
      return serviceToController(2, [], "User is not verified");
    }
  } catch (error) {
    logger.error(error);
    logger.error("------------ ERROR FROM : userLoginService ------------");
    return serviceToController(4, [], `Login Error: ${error.message}`);
  }
};

module.exports = {
  userRegistrationService,
  userLoginService,
};
