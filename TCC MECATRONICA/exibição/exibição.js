const ESP32_IP = "http://192.168.1.100"; 

function atualizarInterface(dados) {
    const fuelLevel = document.getElementById('fuel-level');
    const levelValue = document.getElementById('level-value');
    const statusText = document.getElementById('status-text');
    const statusDot = document.getElementById('status-dot');

    // Atualiza o valor numérico
    levelValue.innerText = dados.nivel;
    fuelLevel.style.width = dados.nivel + '%';

    // Lógica de Cores Dinâmicas baseada no nível
    if (dados.nivel > 50) {
        fuelLevel.style.background = "linear-gradient(90deg, #1b4d3e, #00ff00)"; // Verde
        fuelLevel.style.boxShadow = "0 0 15px rgba(0, 255, 0, 0.5)";
    } else if (dados.nivel > 20) {
        fuelLevel.style.background = "linear-gradient(90deg, #b8860b, #ffd700)"; // Amarelo/Dourado
        fuelLevel.style.boxShadow = "0 0 15px rgba(255, 215, 0, 0.5)";
    } else {
        fuelLevel.style.background = "linear-gradient(90deg, #800000, #ff0000)"; // Vermelho
        fuelLevel.style.boxShadow = "0 0 15px rgba(255, 0, 0, 0.7)";
    }

    // Status de Conexão
    if(dados.ligado) {
        statusText.innerText = "SISTEMA ONLINE";
        statusText.style.color = "#00ff00";
        statusDot.style.background = "#00ff00";
        statusDot.style.boxShadow = "0 0 10px #00ff00";
    } else {
        statusText.innerText = "SISTEMA OFFLINE";
        statusText.style.color = "#ff0000";
        statusDot.style.background = "#ff0000";
        statusDot.style.boxShadow = "0 0 10px #ff0000";
    }
}

// Função de busca (Fetch)
async function buscarDados() {
    try {
        const response = await fetch(`${ESP32_IP}/status`);
        const data = await response.json();
        atualizarInterface(data);
    } catch (error) {
        // Simulação para você ver as cores mudando sem o ESP32 ligado
        const nivelSimulado = Math.floor(Math.random() * 100);
        atualizarInterface({ ligado: true, nivel: nivelSimulado });
    }
}

// Atualiza a cada 3 segundos
setInterval(buscarDados, 3000);
buscarDados();