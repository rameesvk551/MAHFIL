import Redis from 'ioredis'

const redisUrl = process.env.UPSTASH_REDIS_REST_URL || 'redis://localhost:6379';
const redis = new Redis(redisUrl);

export default redis;
