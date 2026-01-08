const express = require('express');
const http = require('http');
const WebSocket = require('ws');

const app = express();
app.use(express.static('client/dist'));
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

let pixels = {};

wss.on('connection', (ws) => {
    ws.send(JSON.stringify({ action: 'init', data: pixels }));

    ws.on('message', (message) => {
        const { action, data, id } = JSON.parse(message);
        console.log(action, data, id)
        if (action === 'draw') {
            pixels[data.id] = data;
            wss.clients.forEach(client => {
                if (client.readyState === WebSocket.OPEN) {
                    client.send(JSON.stringify({action,data}));
                }
            });
        }
        else if (action === 'chat') {

             const chatData = {
                message: data.message,
                username: data.username
             };
         
            wss.clients.forEach(client => {
                if (client !== ws && client.readyState === WebSocket.OPEN) {
                    client.send(JSON.stringify({
                        action: 'chat',
                         data: chatData
                    }));
                }
            });
        }
    });
});

server.listen(8080, () => {
    console.log('Server is listening on port 8080')
    console.log('Bienvenue Alexandre');
});