let wss = null;

exports.setWebSocket = (server) => {
  wss = server;
};

const broadcast = (data) => {
  if (wss) {
    wss.clients.forEach((client) => {
      if (client.readyState === client.OPEN) {
        client.send(JSON.stringify({ type: 'SERVICES_UPDATE', payload: data }));
      }
    });
  }
};

router.get('/', async (req, res) => {
  const cached = await cache.get('services:all');
  if (cached) return res.json(cached);

  const services = await Service.getAll();
  await cache.set('services:all', services);
  res.json(services);
});

router.post('/', auth, async (req, res) => {
  if (!req.user.isAdmin) return res.status(403).send('No access');

  const service = await Service.create(req.body);
  await cache.invalidate('services:all');
  broadcast(service);

  res.json(service);
});