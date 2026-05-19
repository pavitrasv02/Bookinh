const Redis = require("ioredis");

const redis = new Redis({
  host: "redis-14782.c99.us-east-1-4.ec2.cloud.redislabs.com",
  port: 14782,
  username: "default",
  password: "BsyQ4UvcSwGKzoXhCxGSSeAXMQd8gxUj",
});

redis.on("connect", () => {
  console.log("Redis Connected");
});

redis.on("error", (err) => {
  console.log("Redis Error:", err.message);
});

async function testRedis() {
  await redis.set("foo", "bar");

  const value = await redis.get("foo");

  console.log(value);
}

testRedis();