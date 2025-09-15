import express from 'express'; // Import the Express framework

const app = express(); // Create an Express application

app.use(express.static('public')); // Serve static files from the "public" folder
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies (form submissions)
app.use(express.json()); // Parse JSON request bodies

app.get("/users", async (req, res) => { // Define GET route at "/users"
    setTimeout(async () => { // Delay response by 2 seconds
        const limit = +req.query.limit || 10; // Get 'limit' query param, default to 10
        const response = await fetch(`https://jsonplaceholder.typicode.com/users?_limit=${limit}`); // Fetch users from API with limit
        const users = await response.json(); // Convert response to JSON

        res.send(` // Send back HTML response
            <h2>Users</h2>
            <ul class="list-group">
                ${users.map((user) => `<li class="list-group-item">${user.name}</li>`).join('')} // Loop through users and display names
            </ul>
        `);
    }, 2000); // wait 2 seconds before sending response
});

app.listen(3000, () => { // Start server on port 3000
    console.log("Server is running on port: 3000"); // Log message when server starts
});
