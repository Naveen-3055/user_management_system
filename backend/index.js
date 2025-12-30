const express = require('express')
const dotenv = require('dotenv');
const cors = require('cors')
const { connectDb } = require('./config/db');
const cookieParser = require('cookie-parser');
const { authRouter } = require('./routes/auth.routes');
const { userRouter } = require('./routes/user.routes');
const { adminRouter } = require('./routes/admin.routes');


dotenv.config()

const port = process.env.PORT;

const app = express();

app.use(express.json())
app.use(cors({origin: 'http://localhost:5173',credentials:true}))
app.use(cookieParser())


// auth apis
app.use('/api/auth',authRouter);

// user apis
app.use('/api',userRouter) 

app.use('/api/admin',adminRouter)





app.listen(port,async ()=>{
    await connectDb();
    console.log("server is running in ", port);
}) 
