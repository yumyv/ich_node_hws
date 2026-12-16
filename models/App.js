const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class App extends Model {}

App.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: true },
    },
    size: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: { min: 0 },
    },
  },
  {
    sequelize,
    modelName: 'App',
    tableName: 'Apps',
    timestamps: false,
  }
);

module.exports = App;
