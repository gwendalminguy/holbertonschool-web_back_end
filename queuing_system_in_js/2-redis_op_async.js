import { createClient, print } from "redis";
import { promisify } from "util";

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

async function displaySchoolValue(schoolName) {
    // Read and log a value from Redis
    const getValue = promisify(client.get).bind(client);
    const value = await getValue(schoolName);

    console.log(value);
}

displaySchoolValue('Holberton');
setNewSchool('HolbertonSanFrancisco', '100');
displaySchoolValue('HolbertonSanFrancisco');
