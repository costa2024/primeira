const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Endpoint que retorna a mensagem escolhida pelo usuário
app.post('/api/mensagem', (req, res) => {
    const { mensagem } = req.body;

    if (!mensagem) {
        return res.status(400).json({ erro: 'Por favor, envie uma mensagem.' });
    }

    // Retorna um objeto com a mensagem recebida e um timestamp
    res.json({
        resposta: `Você disse: "${mensagem}"`,
        data: new Date().toLocaleString(),
        status: 'sucesso'
    });
});

// Iniciando o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
