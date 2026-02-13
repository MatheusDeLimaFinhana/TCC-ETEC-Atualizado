// Solicitar permissão de notificação assim que a página carregar
document.addEventListener('DOMContentLoaded', () => {
    if (Notification.permission !== "granted") {
        Notification.requestPermission();
    }
});

// Seleção de elementos
const slider = document.getElementById('slider-peso');
const barra = document.getElementById('barra-peso');
const valorTexto = document.getElementById('valor-peso');
const circuloOsso = document.getElementById('status-dispensa'); // O círculo em volta do osso

slider.addEventListener('input', () => {
    let val = slider.value;
    valorTexto.innerText = val;
    
    // Atualiza a barra vertical
    let porcentagem = (val / 300) * 100;
    barra.style.height = porcentagem + '%';

    // NOVA LÓGICA: Muda a cor do círculo baseado na quantidade
    atualizarCorBolinha(val);
});

function atualizarCorBolinha(valor) {
    if (valor == 0) {
        circuloOsso.style.borderColor = "#222"; // Cinza escuro (vazio)
        circuloOsso.style.boxShadow = "none";
    } else if (valor <= 100) {
        circuloOsso.style.borderColor = "#28a745"; // Verde (pouca ração)
        circuloOsso.style.boxShadow = "0 0 15px rgba(40, 167, 69, 0.3)";
    } else if (valor <= 200) {
        circuloOsso.style.borderColor = "#ffc107"; // Amarelo (média)
        circuloOsso.style.boxShadow = "0 0 15px rgba(255, 193, 7, 0.3)";
    } else {
        circuloOsso.style.borderColor = "#ff0000"; // Vermelho (muita ração)
        circuloOsso.style.boxShadow = "0 0 15px rgba(255, 0, 0, 0.3)";
    }
}


function dispensarRacao() {
    const slider = document.getElementById('slider-peso');
    const peso = slider.value;
    const statusIcon = document.querySelector('#status-dispensa i');
    const btn = document.getElementById('btn-dispensar');

    if (peso > 0) {
        // Efeito visual de processamento
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> DISPENSANDO...';
        statusIcon.style.color = "var(--primary-red)";
        statusIcon.classList.add('fa-bounce');

        console.log(`Comando enviado: Dispensar ${peso}g de ração.`);

        // Simula o tempo de dispensa (3 segundos)
        setTimeout(() => {
            btn.disabled = false;
            btn.innerHTML = '<i class="fas fa-play"></i> DISPENSAR AGORA';
            statusIcon.style.color = "#333";
            statusIcon.classList.remove('fa-bounce');
            alert(`Sucesso! ${peso}g de ração foram dispensados.`);
        }, 3000);

    } else {
        alert("Por favor, selecione uma quantidade de ração maior que 0g.");
    }
}

let agendamentos = []; // Lista para guardar os horários e pesos

function adicionarHorario() {
    const input = document.getElementById('input-hora');
    const lista = document.getElementById('lista-horarios');
    const slider = document.getElementById('slider-peso');
    const pesoSelecionado = slider.value;
    
    if (input.value && pesoSelecionado > 0) {
        const novoAgendamento = {
            hora: input.value,
            peso: pesoSelecionado,
            id: Date.now() // ID único para remoção
        };

        agendamentos.push(novoAgendamento);

        const li = document.createElement('li');
        li.setAttribute('data-id', novoAgendamento.id);
        li.innerHTML = `
            <span><i class="fas fa-clock"></i> ${novoAgendamento.hora}</span>
            <span style="color: var(--primary-red)">${novoAgendamento.peso}g</span>
            <i class="fas fa-trash" style="cursor:pointer; color:#666" onclick="removerAgendamento(${novoAgendamento.id})"></i>
        `;
        lista.appendChild(li);
        input.value = "";
    } else {
        alert("Selecione o horário e a quantidade de ração!");
    }
}

// Função para remover da lista e da memória
function removerAgendamento(id) {
    agendamentos = agendamentos.filter(a => a.id !== id);
    const item = document.querySelector(`li[data-id="${id}"]`);
    if (item) item.remove();
}

function verificarHorarios() {
    const agora = new Date();
    // Formata a hora atual como "HH:MM"
    const horaAtual = agora.getHours().toString().padStart(2, '0') + ":" + 
                      agora.getMinutes().toString().padStart(2, '0');
    const segundos = agora.getSeconds();

    // Verificamos apenas no segundo 0 de cada minuto para não repetir a notificação 60 vezes
    if (segundos === 0) {
        agendamentos.forEach(agendamento => {
            if (agendamento.hora === horaAtual) {
                dispararNotificacao(agendamento.peso);
            }
        });
    }
}

function dispararNotificacao(gramas) {
    const container = document.getElementById('toast-container');
    
    // Criar o elemento da mensagem
    const toast = document.createElement('div');
    toast.className = 'toast-mensagem';
    
    // Conteúdo do alerta
    toast.innerHTML = `
        <i class="fas fa-bell fa-beat"></i>
        <div>
            <strong>HORA DE COMER!</strong><br>
            <small>Dispensando ${gramas}g de ração...</small>
        </div>
    `;

    // Adiciona na tela
    container.appendChild(toast);

    // Remove automaticamente após 5 segundos
    setTimeout(() => {
        toast.style.animation = "slideIn 0.5s ease-in reverse forwards";
        setTimeout(() => toast.remove(), 500);
    }, 5000);

    // Também dispara a ação visual no card de dispensa
    if (typeof dispensarRacao === "function") {
        document.getElementById('slider-peso').value = gramas;
        // Atualiza a barra visualmente antes de disparar
        const barra = document.getElementById('barra-peso');
        const valorTexto = document.getElementById('valor-peso');
        valorTexto.innerText = gramas;
        barra.style.height = (gramas / 300 * 100) + '%';
        
        dispensarRacao(); 
    }
}

// Inicia a verificação a cada 1 segundo
setInterval(verificarHorarios, 1000);