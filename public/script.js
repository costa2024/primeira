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
        // SIMULAÇÃO DE BACKEND (Já que o servidor não está rodando)
        // const response = await fetch('/api/mensagem', ...);

        // Simula um delay de rede de 500ms
        await new Promise(resolve => setTimeout(resolve, 500));

        // Mock da resposta que o servidor daria
        const data = {
            resposta: `Você disse: "${mensagem}"`,
            data: new Date().toLocaleString(),
            status: 'sucesso'
        };

        loading.classList.add('hidden');
        resultado.classList.remove('hidden');

        // Formata o JSON para exibição bonita
        jsonOutput.textContent = JSON.stringify(data, null, 2);

    } catch (error) {
        console.error('Erro:', error);
        loading.classList.add('hidden');
        alert('Ocorreu um erro ao conectar com o servidor.');
        document.getElementById('mensagemInput').focus();
    }
    document.getElementById('mensagemInput').focus();
    document.getElementById('mensagemInput').focus();
}
