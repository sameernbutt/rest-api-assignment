const express = require('express');
const crypto = require('crypto');
const app = express();
const port = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// **************************************************************
// Put your implementation here
// If necessary to add imports, please do so in the section above

let users = []; // to store users

// generate unique id
function generateId() {
    return crypto.randomBytes(8).toString('hex');
}

// find user by id
function findUserById(id) {
    return users.find(user => user.id === id);
}

app.get('/', (req, res) => {
    res.send('Hello World!');
});

// POST /users - Creates a new user
app.post('/users', (req, res) => {
    const { name, email } = req.body;
    
    // Validate required fields
    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
    }
    
    // create user
    const newUser = {
        id: generateId(),
        name: name,
        email: email
    };
    
    users.push(newUser);
    
    // created user so 201 status
    res.status(201).json(newUser);
});

// GET /users/:id - Retrieves a user by ID
app.get('/users/:id', (req, res) => {
    const { id } = req.params;
    const user = findUserById(id);
    
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    
    res.status(200).json(user);
});

// PUT /users/:id - Update a user
app.put('/users/:id', (req, res) => {
    const { id } = req.params;
    const { name, email } = req.body;
    
    // Validate required fields
    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
    }
    
    const user = findUserById(id);
    
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    
    // do the update
    user.name = name;
    user.email = email;
    
    // we good so 200 status
    res.status(200).json(user);
});

// DELETE /users/:id - Deletes a user by ID
app.delete('/users/:id', (req, res) => {
    const { id } = req.params;
    const userIndex = users.findIndex(user => user.id === id);
    
    if (userIndex === -1) {
        return res.status(404).json({ error: 'User not found' });
    }
    
    // Remove user from array
    users.splice(userIndex, 1);
    
    // Return 204 No Content (no response body)
    res.status(204).send();
});

// Do not touch the code below this comment
// **************************************************************

// Start the server (only if not in test mode)
if (process.env.NODE_ENV !== 'test') {
    app.listen(port, () => {
        console.log(`Server running at http://localhost:${port}`);
    });
}

module.exports = app; // Export the app for testing