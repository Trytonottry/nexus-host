import { useEffect, useState } from 'react';
import { BackButton, MainButton } from '@vkruglikov/react-telegram-web-app';

function TelegramApp() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetch('/api/services').then(r => r.json()).then(setServices);
    connectWS((s) => setServices(prev => [...prev, s]));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>🎮 Nexus Host в Telegram</h1>
      {services.map(s => (
        <div key={s.id} style={{ margin: '10px 0', padding: 10, border: '1px solid #333' }}>
          <strong>{s.name}</strong> — {s.price} ₽
        </div>
      ))}
      <MainButton text="Оплатить" onClick={() => alert('Оплата')} />
    </div>
  );
}

export default TelegramApp;