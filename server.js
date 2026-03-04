require('dotenv').config()
const app=require('./src/app');
const connecteDB=require('./src/db/db');

connecteDB();

app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port ${process.env.PORT}`);
})