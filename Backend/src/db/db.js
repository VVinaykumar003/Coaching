const mongoose = require("mongoose");
const  defaultAdmin  = require("../utils/defaultAdmin");
const { default: chalk } = require("chalk");

const connectDb = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log(chalk.yellow("DB Connected✅"))
        await defaultAdmin();
    } catch (error) {
        console.log(error);
    }
}

module.exports = connectDb;