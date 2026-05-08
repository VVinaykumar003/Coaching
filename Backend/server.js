const app = require("./src/app");
const chalk = require("chalk").default;

const PORT = process.env.PORT

app.listen(PORT,()=>{
    console.log(chalk.green(`Server is running at ${PORT}`))
})