export const connectWebSocket = (onUpdate) => {
  const ws = new WebSocket('wss://api.nexus.host');
  ws.onmessage = (e) => {
    const data = JSON.parse(e.data);
    if (data.type === 'SERVICES_UPDATE') {
      onUpdate(data.payload);
    }
  };
  return ws;
};