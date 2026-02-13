const express = require("express");
const { PORT } = require("./config");
const bodyParser = require("body-parser");
const app = express();
const cors = require("cors");
const { logger } = require("./utils/logger");
const sequelize = require("./config/database");

sequelize.sync({ alter: true });

app.use(bodyParser.json());
app.use(
  bodyParser.urlencoded({
    extended: false,
  }),
);

app.get("/", (req, res) => {
  res.send("Hello, Welcome back");
});

app.use(cors({ origin: true }));

app.use(express.static("files"));
app.use(express.static("public"));
app.use(async function (req, res, next) {
  logger.info(`URL ---------:-------- ${req.url}`);
  next();
});

const AuthenticationRoutes = require("./modules/Authentication/authentication.routes");

app.use(AuthenticationRoutes);

app.listen(PORT, async () => {
  console.log(`Server is running on PORT: ${PORT}`);
});
