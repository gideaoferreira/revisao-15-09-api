import { Sequelize } from "sequelize";

const sequelize = new Sequelize("sys_commerce", "root", "", {
    host: "localhost",
    dialect: "mysql",
})

async function dbConnection() {
    try {
        await sequelize.authenticate()
        await sequelize.sync({ force: false })
        console.info("Banco de dados conectado com sucesso!");
    } catch (error) {
        console.error(`Erro ao tentar conectar ao banco de dados: ${error}`);
    }
}

dbConnection()

export default sequelize