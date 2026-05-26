const relogioDigital = document.getElementById('relogio-digital');
const inputGamer = document.getElementById('tag-gamer');
const avisoFoco = document.getElementById('aviso-foco');
const botaoCafe = document.getElementById('botao-cafe');
const msgEnergia = document.getElementById('msg-energia');
const fotoGaroto = document.getElementById('foto-principal');
const balaoCachorro = document.getElementById('balao-cachorro');

function atualizarRelogio() {
    const agora = new Date();
    const hora = agora.toLocaleTimeString('pt-BR');
    const data = agora.toLocaleDateString('pt-BR');

    relogioDigital.innerHTML = `${data} | ${hora}`;
}

setInterval(atualizarRelogio, 1000);
atualizarRelogio();

inputGamer.addEventListener('focus', function() {
    inputGamer.style.borderColor = '#00ffc8';
    inputGamer.style.boxShadow = '0 0 15px rgba(0, 255, 200, 0.3)';
    avisoFoco.textContent = "Digitando status...";
    avisoFoco.style.color = '#00ffc8';
});

inputGamer.addEventListener('blur', function() {
    inputGamer.style.borderColor = '#333';
    inputGamer.style.boxShadow = 'none';

    if (inputGamer.value.trim() !== "") {
        avisoFoco.textContent = `Status: Jogando ${inputGamer.value} 🎮`;
    } else {
        avisoFoco.textContent = "Aguardando seu comando...";
        avisoFoco.style.color = '#777';
    }
});

fotoGaroto.addEventListener('mouseover', function() {
    balaoCachorro.style.opacity = '1';
    fotoGaroto.style.transform = 'scale(1.1)';
});

fotoGaroto.addEventListener('mouseout', function() {
    balaoCachorro.style.opacity = '0';
    fotoGaroto.style.transform = 'scale(1)';
});

botaoCafe.addEventListener('click', function() {
    msgEnergia.innerHTML = "Energia atual: 100% 🔥 (Bora pro Game!)";
    botaoCafe.style.background = '#00ffc8';
    botaoCafe.querySelector('p').style.color = '#000';
    
    botaoCafe.classList.add('animar-click');
    
    setTimeout(() => {
        botaoCafe.classList.remove('animar-click');
    }, 300);
});