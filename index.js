const express = require('express')
const app = express()
const PORT = 3000


const users = require('./DB/users.json');

app.get('/', (req, res) => {
    res.send('ok');
});

app.get('/api/users', (req, res) => {
    let result = [...users];
    const { sort, name, limit } = req.query;

    res.set({
        'Cache-control': 'no-store',
        'content-type': 'application/json'
    })

    if (name) {
        const searchUser = name.toLowerCase();
        result = result.filter(u => u.name.toLowerCase().includes(searchUser));

        if (result.length === 0) {
            return res.status(404).json({ error: 'User not found' });
        }
    }

    if (sort === '<') {
        result.sort((a, b) => a.age - b.age);
    } else if (sort === '>') {
        result.sort((a, b) => b.age - a.age);
    }

    if (limit) {
        result = result.slice(0, Number(limit));
    }

    res.json(result);
});

app.get('/api/users/:id', (req, res) => {
    const { id } = req.params;
    const user = users.find(u => u.id === Number(id));

    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
});

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`)
})