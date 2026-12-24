import express from "express";
import dotenv from "dotenv";
import sequelize from "./config/database.js";
import routes from "./routes/index.js";
import errorHandler from "./middleware/error.js";
// import User from "./models/User.js";

dotenv.config();
const app = express();

const startServer = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log("Database connected and synchronized successfully.");

    app.use(express.json());
    app.use("/api", routes);
    app.listen(process.env.PORT || 3000, () => {
      console.log(`Server is running on port ${process.env.PORT || 3000}`);
    });
    app.use(errorHandler);
  } catch (error) {
    console.error("Error starting the server:", error);
  }
};

startServer();
