const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);
const path = require('path');

// Servir arquivos estáticos da pasta public
app.use(express.static(path.join(__dirname, 'public')));

// Estrutura para armazenar informações
const connectedUsers = new Map(); // socketId -> { id, username, room }
const rooms = new Map(); // roomName -> Set of socketIds

// Rooms disponíveis
const availableRooms = ['Geral', 'Tecnologia', 'Jogos', 'Música', 'Esportes'];

// Inicializar rooms vazias
availableRooms.forEach(room => {
    rooms.set(room, new Set());
});

// Função para calcular estatísticas
function getStatistics() {
    const stats = {
        totalUsers: connectedUsers.size,
        roomsInfo: [],
        mostPopularRoom: null,
        mostPopularRoomCount: 0
    };

    // Calcular informações de cada room
    rooms.forEach((users, roomName) => {
        const userCount = users.size;
        stats.roomsInfo.push({
            name: roomName,
            count: userCount
        });

        if (userCount > stats.mostPopularRoomCount) {
            stats.mostPopularRoomCount = userCount;
            stats.mostPopularRoom = roomName;
        }
    });

    // Ordenar rooms por popularidade (mais cheia para menos cheia)
    stats.roomsInfo.sort((a, b) => b.count - a.count);

    return stats;
}

// Função para emitir estatísticas para todos os clientes
function broadcastStatistics() {
    const stats = getStatistics();
    io.emit('statistics-update', stats);
}

// Conexão do Socket.IO
io.on('connection', (socket) => {
    console.log(`Novo usuário conectado: ${socket.id}`);

    // Evento: usuário entra em uma room
    socket.on('join-room', (data) => {
        const { username, room } = data;

        // Sair da room anterior se existir
        const previousUser = connectedUsers.get(socket.id);
        if (previousUser && previousUser.room) {
            socket.leave(previousUser.room);
            if (rooms.has(previousUser.room)) {
                rooms.get(previousUser.room).delete(socket.id);
            }
        }

        // Entrar na nova room
        socket.join(room);
        
        // Atualizar estruturas de dados
        connectedUsers.set(socket.id, {
            id: socket.id,
            username: username || `Usuário-${socket.id.substring(0, 5)}`,
            room: room
        });

        if (!rooms.has(room)) {
            rooms.set(room, new Set());
        }
        rooms.get(room).add(socket.id);

        console.log(`${username} entrou na room: ${room}`);

        // Enviar confirmação ao cliente
        socket.emit('room-joined', {
            room: room,
            username: username
        });

        // Enviar estatísticas atualizadas imediatamente
        broadcastStatistics();
    });

    // Evento: obter lista de rooms disponíveis
    socket.on('get-rooms', () => {
        socket.emit('rooms-list', availableRooms);
    });

    // Evento: desconexão
    socket.on('disconnect', () => {
        const user = connectedUsers.get(socket.id);
        
        if (user) {
            console.log(`Usuário desconectado: ${user.username} da room ${user.room}`);
            
            // Remover da room
            if (user.room && rooms.has(user.room)) {
                rooms.get(user.room).delete(socket.id);
            }
            
            // Remover dos usuários conectados
            connectedUsers.delete(socket.id);
            
            // Enviar estatísticas atualizadas imediatamente
            broadcastStatistics();
        }
    });
});

// Emitir estatísticas a cada 1 segundo
setInterval(() => {
    broadcastStatistics();
}, 1000);

// Rota principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
    console.log(`📊 Dashboard disponível em http://localhost:${PORT}`);
});
