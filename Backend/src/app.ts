import express from "express"; 
import sequelize from "./config/database";
import cors from "cors";
import userRoute from "./router/user.route";

//const DNS = process.env.DNS;

//alter

const conectionDB = async () => {
    console.log("iniciando DB...");
    try{
        await sequelize.authenticate();
        console.log("Data Base connection OK");

        await sequelize.sync({ alter: true });
    }
    catch(error){
        console.error("Data Base connection FAIL: "+error);
    }    
}

(async () => {
    await conectionDB();
})();

const app = express();

app.use(express.json())

app.use(cors());

app.use("/api", userRoute);

export default app;