const express = require('express');
const { PrismaClient } = require('@prisma/client');

const app = express();
app.use(express.json());

const prisma = new PrismaClient();

app.get('/health', (req, res) => {
    res.json({status: 'ok', timestamp: new Date().toISOString()});
});

app.get('/test-db', async (req, res) => {
    try {        
        const newUser = await prisma.users.create({
            data: {
                full_name: "Test user 1",
                email: `test-${Date.now()}@example.com`
            }
        });

        const fetchedUsers = await prisma.users.findMany();

        res.json({
            message: "Database connection successful",
            inserted: newUser,
            fetchedUsers
        });
    } catch (error) {
        console.error('Database test error:', error);
        res.status(500).json({
            error: 'Database operation failed',
            details: error.message
        });
    }
})

app.get('/get-users', async (req, res) => {
    try {
        const fetchedUsers = await prisma.users.findMany();
        res.json(fetchedUsers);
    } catch (error) {
        console.error(error);
    }
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});