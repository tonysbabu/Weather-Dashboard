import redis from "redis";

const client = redis.createClient()

client.on("connect", () => console.log("Connected to Redis!"));
client.on("error", (err) => console.error("Redis connection error:", err));

// Connect the client when the server starts
client.connect(); // The modern node_redis client requires an explicit connect call

export default client;