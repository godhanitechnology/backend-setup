const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const UserModel = sequelize.define(
  "users",
  {
    u_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true,
    },
    full_name: {
      type: DataTypes.STRING,
      defaultValue: null,
    },
    mo_no: {
      type: DataTypes.STRING,
      defaultValue: null,
    },
    email: {
      type: DataTypes.TEXT,
      defaultValue: null,
    },
    password: {
      type: DataTypes.STRING,
      defaultValue: null,
    },
    auth_token: {
      type: DataTypes.STRING,
      defaultValue: null,
    },
    token_expires_at: {
      type: DataTypes.STRING,
      defaultValue: null,
    },
  },
  {
    tableName: "users",
    timestamps: true,
  },
);

module.exports = UserModel;
