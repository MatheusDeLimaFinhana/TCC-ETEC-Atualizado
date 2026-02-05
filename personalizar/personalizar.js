// Lógica do Slider de Peso
const slider = document.getElementById('slider-peso');
const barra = document.getElementById('barra-peso');
const valorTexto = document.getElementById('valor-peso');

slider.addEventListener('input', () => {
    let val = slider.value;
    valorTexto.innerText = val;
    let porcentagem = (val / 300) * 100;
    barra.style.height = porcentagem + '%';
});

// Atualização do Sensor
function atualizarSensor(porcentagem) {
    const texto = document.getElementById('nivel-texto');
    const bolinha = document.getElementById('status-cor');
    const label = document.getElementById('status-label');
    
    texto.innerText = porcentagem + '%';

    if (porcentagem >= 50) {
        bolinha.style.background = "#28a745";
        texto.style.color = "#28a745";
        label.innerText = "Nível Alto";
    } else if (porcentagem >= 20) {
        bolinha.style.background = "#ffc107";
        texto.style.color = "#ffc107";
        label.innerText = "Nível Médio";
    } else {
        bolinha.style.background = "#ff0000";
        texto.style.color = "#ff0000";
        label.innerText = "Reposição Necessária";
    }
}

// Lógica de Agendamento
function adicionarHorario() {
    const input = document.getElementById('input-hora');
    const lista = document.getElementById('lista-horarios');
    
    if (input.value) {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${input.value}</span>
            <i class="fas fa-trash" style="cursor:pointer; color:#666" onclick="this.parentElement.remove()"></i>
        `;
        lista.appendChild(li);
        input.value = "";
    } else {
        alert("Selecione um horário primeiro.");
    }
}

// Inicialização Simulada
atualizarSensor(85);