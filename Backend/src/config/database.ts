import { Sequelize } from "sequelize";

const sequelize = new Sequelize(String(process.env.DB_SQL_LOCAL!),
    {
        dialect: "mysql",
        logging: false
    }
);

export default sequelize;