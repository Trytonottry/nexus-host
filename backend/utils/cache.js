const redis = require('redis');
const client = redis.createClient({ url: process.env.REDIS_URL });

client.on('error', (e) => console.error('Redis error:', e));
client.connect().catch(console.error);

module.exports = {
  async get(key) {
    const data = await client.get(key);
    return data ? JSON.parse(data) : null;
  },
  async set(key, value, ttl = 3600) {
    await client.setEx(key, ttl, JSON.stringify(value));
  },
  async invalidate(key) {
    await client.del(key);
  }
};