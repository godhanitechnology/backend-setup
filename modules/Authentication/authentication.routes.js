const {
  userRegistrationController,
  userLoginController,
} = require("./authentication.controller");

const router = require("express").Router();

router.post("/userregister", userRegistrationController);
router.post("/userlogin", userLoginController);

module.exports = router;
