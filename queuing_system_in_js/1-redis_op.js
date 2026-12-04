import { createClient, print } from "redis";

const client = createClient();

client.on("error", (err) =>
    console.log("Redis client not connected to the server:", err.message)
);

client.on("ready", () => {
    console.log("Redis client connected to the server");
    client.quit();
});

function setNewSchool(schoolName, value) {
    // Set a key/value pair in Redis
    client.set(schoolName, value, print);
}

function displaySchoolValue(schoolName) {
    // Read and log a value from Redis
    client.get(schoolName, (err, reply) => {
        if (err) {
            console.log(err);
        } else {
            console.log(reply);
        }
    });
}

displaySchoolValue('Holberton');
setNewSchool('HolbertonSanFrancisco', '100');
displaySchoolValue('HolbertonSanFrancisco');
