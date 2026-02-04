document.getElementById('enviarBtn').addEventListener('click', enviarMensagem);

// Permitir enviar com Enter
document.getElementById('mensagemInput').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        enviarMensagem();
    }
});

async function enviarMensagem() {
    const input = document.getElementById('mensagemInput');
    const loading = document.getElementById('loading');
    const resultado = document.getElementById('resultado');
    const jsonOutput = document.getElementById('jsonOutput');

    const mensagem = input.value.trim();

    if (!mensagem) {
        alert('Por favor, digite uma mensagem.');
        return;
    }

    loading.classList.remove('hidden');
    resultado.classList.add('hidden');

    try {
        const response = await fetch('http://localhost:3000/api/mensagem', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ mensagem })
        });

        const data = await response.json();

        loading.classList.add('hidden');
        resultado.classList.remove('hidden');

        // Formata o JSON para exibição bonita
        jsonOutput.textContent = JSON.stringify(data, null, 2);

    } catch (error) {
        console.error('Erro:', error);
        loading.classList.add('hidden');
        alert('Ocorreu um erro ao conectar com o servidor.');
    }
}
