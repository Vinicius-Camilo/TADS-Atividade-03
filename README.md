# 📊 Dashboard em Tempo Real com Socket.IO

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.IO-010101?style=for-the-badge&logo=socketdotio&logoColor=white)

## 🎯 Sobre o Projeto

Dashboard em tempo real desenvolvido para a **Atividade 03** da disciplina de Programação Web. A aplicação monitora e exibe informações em tempo real sobre usuários conectados e rooms ativas utilizando **Socket.IO**.

### ✨ Funcionalidades

#### 📋 Requisitos Atendidos

- ✅ **Contagem de usuários conectados** - Exibe o número total de usuários online
- ✅ **Room mais popular** - Identifica e exibe qual room tem mais usuários ativos
- ✅ **Atualização automática a cada 1 segundo** - Dashboard se atualiza em tempo real sem recarregar a página
- ✅ **Sistema de Rooms** - Usuários podem entrar em diferentes rooms (Geral, Tecnologia, Jogos, Música, Esportes)
- ✅ **Interface responsiva** - Design moderno e adaptável para diferentes dispositivos

#### 🌟 Funcionalidades Extras Implementadas

- 🏅 **Ranking completo de rooms** - Lista ordenada da room mais cheia para a menos cheia
- 📈 **Gráfico em tempo real** - Visualização gráfica usando Chart.js
- 🔥 **Alerta visual** - Indicador quando uma room ultrapassa 5 usuários
- 🔄 **Reconexão automática** - Tratamento de desconexões e reconexões
- 🎨 **Interface profissional** - Design moderno com gradientes e animações
- 📊 **Barras de progresso** - Visualização percentual de usuários por room

## 🚀 Como Executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 14 ou superior)
- npm (geralmente instalado junto com Node.js)

### Instalação

1. **Clone o repositório ou baixe os arquivos**

2. **Instale as dependências:**

```bash
npm install
```

### Executar o Projeto

**Opção 1: Modo Normal**
```bash
npm start
```

**Opção 2: Modo Desenvolvimento (com auto-reload)**
```bash
npm run dev
```

3. **Acesse o dashboard no navegador:**

```
http://localhost:3000
```

## 📁 Estrutura do Projeto

```
Atividade03/
│
├── public/                 # Arquivos do cliente
│   ├── index.html         # Interface do dashboard
│   ├── styles.css         # Estilos e animações
│   └── client.js          # Lógica do cliente Socket.IO
│
├── server.js              # Servidor Express + Socket.IO
├── package.json           # Dependências do projeto
├── .gitignore            # Arquivos ignorados pelo Git
└── README.md             # Documentação do projeto
```

## 🎮 Como Usar

1. **Acesse o dashboard** em `http://localhost:3000`

2. **Digite seu nome** no formulário de entrada

3. **Escolha uma room** entre as disponíveis:
   - 🌐 Geral
   - 💻 Tecnologia
   - 🎮 Jogos
   - 🎵 Música
   - ⚽ Esportes

4. **Visualize as estatísticas em tempo real:**
   - Total de usuários online
   - Room mais popular
   - Ranking completo de todas as rooms
   - Gráfico de distribuição de usuários

5. **Troque de room** a qualquer momento usando o botão "Trocar Room"

## 🧪 Testar com Múltiplos Usuários

Para testar o dashboard em ação:

1. **Abra múltiplas abas** do navegador em `http://localhost:3000`
2. **Entre com diferentes nomes** em cada aba
3. **Escolha rooms diferentes** para ver a distribuição
4. **Observe as atualizações em tempo real** em todas as abas

## 🛠️ Tecnologias Utilizadas

### Backend
- **Node.js** - Ambiente de execução JavaScript
- **Express** - Framework web para Node.js
- **Socket.IO** - Biblioteca para comunicação em tempo real

### Frontend
- **HTML5** - Estrutura da página
- **CSS3** - Estilização e animações
- **JavaScript (ES6+)** - Lógica do cliente
- **Chart.js** - Biblioteca para gráficos interativos
- **Socket.IO Client** - Cliente WebSocket

## 📊 Conceitos Implementados

### Comunicação em Tempo Real
- ✅ Estabelecimento de conexões WebSocket
- ✅ Emissão e escuta de eventos personalizados
- ✅ Broadcast de mensagens para todos os clientes
- ✅ Sistema de Rooms para segmentação de usuários

### Atualização Automática
- ✅ `setInterval()` no servidor para emitir dados a cada 1 segundo
- ✅ Listeners no cliente para receber e processar dados
- ✅ Atualização dinâmica do DOM sem reload

### Gerenciamento de Estado
- ✅ Rastreamento de usuários conectados usando `Map`
- ✅ Gerenciamento de rooms usando `Set`
- ✅ Cálculo de estatísticas em tempo real
- ✅ Tratamento de conexões e desconexões

## 🎨 Recursos Visuais

- **Design Responsivo** - Funciona em desktop, tablet e mobile
- **Gradientes Modernos** - Interface visualmente atraente
- **Animações Suaves** - Transições e efeitos CSS
- **Cards Informativos** - Visualização clara das estatísticas
- **Gráfico Interativo** - Chart.js com animações
- **Alerta Visual** - Indicador quando room tem >5 usuários
- **Status de Conexão** - Feedback visual do estado da conexão

## 📝 Requisitos da Atividade

### ✅ Requisitos Técnicos (Atendidos)

- [x] Usar Node.js + Express + Socket.IO no backend
- [x] Usar HTML/CSS/JS simples no frontend
- [x] Servidor emite dados atualizados a cada 1 segundo
- [x] Cliente atualiza valores na tela em tempo real

### ✅ Etapas do Exercício (Concluídas)

1. **Conexão e Contagem de Usuários**
   - [x] Servidor conta quantos usuários estão conectados
   - [x] Emite esse número para todos os clientes

2. **Rooms e Popularidade**
   - [x] Criação de múltiplas rooms
   - [x] Clientes podem entrar nas rooms
   - [x] Servidor calcula qual room possui mais usuários
   - [x] Emite informação junto com a contagem total

3. **Atualização Dinâmica**
   - [x] Servidor configurado com `setInterval()` para enviar dados a cada 1 segundo
   - [x] Cliente atualiza automaticamente a tela com novos dados

### 🌟 Extras Implementados

- [x] Ranking completo das rooms (da mais cheia para a menos cheia)
- [x] Gráfico em tempo real usando Chart.js
- [x] Alerta visual quando quantidade de usuários em uma room ultrapassa 5

## 🔧 Configuração Avançada

### Alterar Porta do Servidor

Edite o arquivo `server.js`:

```javascript
const PORT = process.env.PORT || 3000; // Altere 3000 para a porta desejada
```

Ou use variável de ambiente:

```bash
PORT=8080 npm start
```

### Adicionar Novas Rooms

No arquivo `server.js`, modifique o array:

```javascript
const availableRooms = ['Geral', 'Tecnologia', 'Jogos', 'Música', 'Esportes', 'Nova Room'];
```

### Alterar Intervalo de Atualização

No arquivo `server.js`, modifique o intervalo (em milissegundos):

```javascript
setInterval(() => {
    broadcastStatistics();
}, 1000); // 1000ms = 1 segundo
```

## 🐛 Solução de Problemas

### Porta já em uso

Se a porta 3000 estiver ocupada:

```bash
# Windows PowerShell
$env:PORT=3001; npm start

# Linux/Mac
PORT=3001 npm start
```

### Dependências não instaladas

```bash
npm install
```

### Servidor não inicia

Verifique se o Node.js está instalado:

```bash
node --version
```

## 👥 Autor

**Atividade 03 - TADS**  
Painel em Tempo Real com Socket.IO

## 📄 Licença

Este projeto é de uso educacional para a disciplina de Programação Web.

---

**Desenvolvido com ❤️ usando Node.js, Express e Socket.IO**
