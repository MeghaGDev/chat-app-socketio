const { Server} = require('socket.io');
const chatService =require('./../services/chatService');

const initSocket = (server)=>{

    const io = new Server(server);

    io.on('connection',async(socket)=>{
        console.log('A user connected');
        // Send last 50 messages to the newly connected user
        const messages = await chatService.getMessages();
        socket.emit('Load Messages',messages);

        // Listen for new messages
        socket.on('chat message',async(msg)=>{
            const saved = await chatService.saveMessage(msg);
            io.emit('chat message',saved);
        })

        socket.on('disconnect',()=>{
            console.log('User Disconnected');
        })
    });


};

module.exports = { initSocket };