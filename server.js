const WebSocket = require('ws');

const port = process.env.PORT || 10000;
const wss = new WebSocket.Server({ port });

console.log("服务器启动在端口:", port);

wss.on('connection', (ws) => {
  console.log('有客户端连接');

  ws.on('message', (msg) => {
    const message = msg.toString();
    console.log('收到:', message);

    // 广播给所有人
    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  });

  ws.on('close', () => {
    console.log('有人断开连接');
  });

  ws.send(JSON.stringify({ type: "system", text: "连接成功" }));
});