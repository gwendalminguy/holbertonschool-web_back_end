import { createClient, print } from "redis";

const client = createClient();

client.on("error", (err) =>
    console.log("Redis client not connected to the server:", err.message)
);

client.on("ready", () => {
    console.log("Redis client connected to the server");
    client.quit();
});

const schools = {
    "Portland": 50,
    "Seattle": 80,
    "New York": 20,
    "Bogota": 20,
    "Cali": 40,
    "Paris": 2,
}

function setSchools(name, elements) {
    // Set a hash of key/value pairs in Redis
    for (const key in elements) {
        client.hset(name, key, elements[key], print);
    }
}

function displaySchools(name) {
    // Read and log all key/value pairs of a hash in Redis
    client.hgetall(name, (err, reply) => {
        if (err) {
            console.log(err);
        } else {
            console.log(reply);
        }
    });
}

setSchools("HolbertonSchools", schools);
displaySchools("HolbertonSchools");
