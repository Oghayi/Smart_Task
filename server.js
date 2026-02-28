const dotenv = require("dotenv");
const connectDB = require("./config/db.js");
const app = require("./app.js");

dotenv.config({path: "./.env"});

const startServer = async () => {
     try {
    await connectDB();
    app.on("error", (error) => {
        console.log("ERROR", error);
        throw error;
    });

    app.listen(process.env.PORT || 4000, () => {
        console.log(`Server is running on port ${process.env.PORT}`);
    });
  } catch (error) {
    console.log("MongoDB connection failed", error);
  }
}

startServer();
