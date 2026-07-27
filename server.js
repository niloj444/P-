require('dotenv').config();

const app = require('./src/app');

const connectDB = require('./src/db/db');

connectDB();

//console.log(process.env.MONGO_URI);

app.listen(3000, () => {
    console.log("server is running at port 3000");
});