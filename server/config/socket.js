const { Server } = require('socket.io');

const initializeSockets = (server) => {

    const io = new Server(server, {
        cors: {
            origin: "*",
            methods: ["GET", "POST"],
        },
        transports: ["websocket", "polling"],
    }); 
    return io;
    
};

module.exports = initializeSockets;