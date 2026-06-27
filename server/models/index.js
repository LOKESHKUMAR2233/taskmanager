const sequelize = require("../config/db");

const UserModel = require("./User")(sequelize);
const TaskModel = require("./Task")(sequelize);

// Relations
UserModel.hasMany(TaskModel, { foreignKey: "userId", onDelete: "CASCADE" });
TaskModel.belongsTo(UserModel, { foreignKey: "userId" });

module.exports = {
  sequelize,
  User: UserModel,
  Task: TaskModel,
};