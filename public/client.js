// Conectar ao servidor Socket.IO
const socket = io();

// Elementos do DOM
const joinSection = document.getElementById('joinSection');
const dashboard = document.getElementById('dashboard');
const joinForm = document.getElementById('joinForm');
const usernameInput = document.getElementById('username');
const roomSelect = document.getElementById('room');
const changeRoomBtn = document.getElementById('changeRoomBtn');

const currentUsernameEl = document.getElementById('currentUsername');
const currentRoomEl = document.getElementById('currentRoom');
const totalUsersEl = document.getElementById('totalUsers');
const popularRoomEl = document.getElementById('popularRoom');
const popularRoomCountEl = document.getElementById('popularRoomCount');
const lastUpdateEl = document.getElementById('lastUpdate');
const rankingContainer = document.getElementById('rankingContainer');
const connectionStatusEl = document.getElementById('connectionStatus');

// Variáveis de estado
let currentUsername = '';
let currentRoom = '';
let roomsChart = null;

// Inicializar Chart.js
function initChart() {
    const ctx = document.getElementById('roomsChart').getContext('2d');
    roomsChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: [],
            datasets: [{
                label: 'Usuários por Room',
                data: [],
                backgroundColor: [
                    'rgba(102, 126, 234, 0.8)',
                    'rgba(118, 75, 162, 0.8)',
                    'rgba(72, 187, 120, 0.8)',
                    'rgba(237, 137, 54, 0.8)',
                    'rgba(66, 153, 225, 0.8)'
                ],
                borderColor: [
                    'rgba(102, 126, 234, 1)',
                    'rgba(118, 75, 162, 1)',
                    'rgba(72, 187, 120, 1)',
                    'rgba(237, 137, 54, 1)',
                    'rgba(66, 153, 225, 1)'
                ],
                borderWidth: 2,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            animation: {
                duration: 500
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// Solicitar lista de rooms disponíveis
socket.on('connect', () => {
    console.log('Conectado ao servidor');
    connectionStatusEl.textContent = 'Conectado';
    connectionStatusEl.className = 'status-connected';
    socket.emit('get-rooms');
});

// Receber lista de rooms
socket.on('rooms-list', (rooms) => {
    roomSelect.innerHTML = '<option value="">Selecione uma room</option>';
    rooms.forEach(room => {
        const option = document.createElement('option');
        option.value = room;
        option.textContent = room;
        roomSelect.appendChild(option);
    });
});

// Formulário de entrada
joinForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = usernameInput.value.trim();
    const room = roomSelect.value;

    if (username && room) {
        currentUsername = username;
        currentRoom = room;
        socket.emit('join-room', { username, room });
    }
});

// Confirmação de entrada na room
socket.on('room-joined', (data) => {
    console.log('Entrou na room:', data.room);
    joinSection.style.display = 'none';
    dashboard.style.display = 'block';
    
    currentUsernameEl.textContent = data.username;
    currentRoomEl.textContent = data.room;
    
    // Inicializar gráfico se ainda não foi criado
    if (!roomsChart) {
        initChart();
    }
});

// Botão para trocar de room
changeRoomBtn.addEventListener('click', () => {
    dashboard.style.display = 'none';
    joinSection.style.display = 'block';
    roomSelect.value = '';
});

// Atualizar estatísticas em tempo real
socket.on('statistics-update', (stats) => {
    // Atualizar contadores
    totalUsersEl.textContent = stats.totalUsers;
    
    if (stats.mostPopularRoom) {
        popularRoomEl.textContent = stats.mostPopularRoom;
        popularRoomCountEl.textContent = `${stats.mostPopularRoomCount} usuário${stats.mostPopularRoomCount !== 1 ? 's' : ''}`;
    } else {
        popularRoomEl.textContent = 'Nenhuma';
        popularRoomCountEl.textContent = '0 usuários';
    }
    
    // Atualizar timestamp
    const now = new Date();
    lastUpdateEl.textContent = now.toLocaleTimeString('pt-BR');
    
    // Atualizar ranking
    updateRanking(stats.roomsInfo, stats.totalUsers);
    
    // Atualizar gráfico
    updateChart(stats.roomsInfo);
});

// Atualizar ranking de rooms
function updateRanking(roomsInfo, totalUsers) {
    rankingContainer.innerHTML = '';
    
    if (roomsInfo.length === 0) {
        rankingContainer.innerHTML = '<p style="text-align: center; color: #718096;">Nenhuma room ativa</p>';
        return;
    }
    
    roomsInfo.forEach((room, index) => {
        const percentage = totalUsers > 0 ? (room.count / totalUsers) * 100 : 0;
        const position = index + 1;
        
        const rankingItem = document.createElement('div');
        rankingItem.className = 'ranking-item';
        
        // Adicionar alerta visual se mais de 5 usuários
        if (room.count > 5) {
            rankingItem.classList.add('alert');
        }
        
        rankingItem.innerHTML = `
            <div class="ranking-position">${position}º</div>
            <div class="ranking-info">
                <div class="ranking-name">${room.name}</div>
                <div class="ranking-count">${room.count} usuário${room.count !== 1 ? 's' : ''} (${percentage.toFixed(1)}%)</div>
                <div class="ranking-bar">
                    <div class="ranking-bar-fill" style="width: ${percentage}%"></div>
                </div>
            </div>
        `;
        
        rankingContainer.appendChild(rankingItem);
    });
}

// Atualizar gráfico
function updateChart(roomsInfo) {
    if (!roomsChart) return;
    
    const labels = roomsInfo.map(room => room.name);
    const data = roomsInfo.map(room => room.count);
    
    roomsChart.data.labels = labels;
    roomsChart.data.datasets[0].data = data;
    roomsChart.update('none'); // 'none' para animação mais rápida
}

// Tratamento de desconexão
socket.on('disconnect', () => {
    console.log('Desconectado do servidor');
    connectionStatusEl.textContent = 'Desconectado';
    connectionStatusEl.className = 'status-disconnected';
});

// Reconexão
socket.on('reconnect', () => {
    console.log('Reconectado ao servidor');
    connectionStatusEl.textContent = 'Conectado';
    connectionStatusEl.className = 'status-connected';
    
    // Reentrar na room se estava em uma
    if (currentUsername && currentRoom) {
        socket.emit('join-room', {
            username: currentUsername,
            room: currentRoom
        });
    }
});
