let ws = null;

export const connectWS = (onUpdate) => {
  ws = new WebSocket('wss://api.nexus.host');

  ws.onmessage = (e) => {
    const data = JSON.parse(e.data);
    if (data.type === 'SERVICES_UPDATE') {
      onUpdate(data.payload);
      alert(`⚡ Новая услуга: ${data.payload.name}`);
    }
  };
};