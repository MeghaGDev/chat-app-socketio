require('dotenv').config();
const http =require('http');
const app =require('./app');
const connectDB = require('./src/config/db');

const { initSocket } = require('./src/sockets/chatSocket');

connectDB();


const server = http.createServer(app);

initSocket(server);

server.listen(process.env.port,()=>{
    console.log(`Server running on port ${process.env.port}`);
});