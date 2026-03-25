let inteligencia = 0;
let dinheiro = 0;
let felicidade = 100;
let forca = 0;
let turno = 0;
let dia = 1;
let aluguel = 20;

let emprego = 0;
let salario = 0;


atualizarInterface();


function atualizarInterface() {
    // Atualiza os valores brutos mantendo seus IDs originais
    document.getElementById("dia").innerHTML = "Dia: " + dia;
    document.getElementById("inteligencia").innerHTML = inteligencia;
    document.getElementById("dinheiro").innerHTML = "R$ " + dinheiro; 
    document.getElementById("felicidade").innerHTML = felicidade;
    document.getElementById("forca").innerHTML = forca;

    const periodoEl = document.getElementById("periodo");
    periodoEl.classList.remove("tag-manha", "tag-tarde", "tag-noite");

    if (turno == 0) {
        periodoEl.innerHTML = "Manhã";
        periodoEl.classList.add("tag-manha");
        document.body.style.backgroundColor = "#fafafa"; 
        document.body.style.color = "#333";
    } else if (turno == 1) {
        periodoEl.innerHTML = "Tarde";
        periodoEl.classList.add("tag-tarde");
        document.body.style.backgroundColor = "#ffe0b2"; 
        document.body.style.color = "#333";
    } else {
        periodoEl.innerHTML = "Noite";
        periodoEl.classList.add("tag-noite");
        document.body.style.backgroundColor = "#121212"; 
        document.body.style.color = "#e0e0e0";
    }
}   


function estudar(){
    inteligencia += 1;
    Passarhora();
    diminuirFelicidade();
    atualizarInterface();
}

function Passarhora(){
    turno += 1;
    if (turno >= 3) { 
        dia += 1;
        dinheiro -= aluguel
        turno = 0;
    }
    if (Math.random() < 0.3) {
        gerarEvento();
    }
    
    diminuirFelicidade();
    atualizarInterface();
}

function procurarEmprego(){
    if (inteligencia < 5) {
        alert("Você não tem inteligência suficiente...");
        return;
    }
    else if (inteligencia >= 5 && inteligencia < 10) {
        alert("Você conseguiu um cargo de pedreiro, mas o salário é baixo. Continue estudando para conseguir um emprego melhor!");
        emprego = 2;
        Passarhora();
        diminuirFelicidade();
    }
    else if(inteligencia >= 10 && inteligencia < 15) {
        alert("Você conseguiu um cargo de estagiario de tecnologia, o salário é razoável. Continue estudando para conseguir um emprego melhor!");
        emprego = 3;
        Passarhora();
        diminuirFelicidade();
    }
    else if(inteligencia >= 15 && inteligencia < 20) {
        alert("Você conseguiu um cargo de programador junior, o salário é bom. Continue estudando para conseguir um emprego melhor!");
        emprego = 4;
        Passarhora();
        diminuirFelicidade();
    }
    else if(inteligencia >= 20 && inteligencia < 25) {
        alert("Você conseguiu um cargo de programador pleno, o salário é ótimo. Continue estudando para conseguir um emprego melhor!");
        emprego = 5;
        Passarhora();
        diminuirFelicidade();
    }
    else if(inteligencia >= 25 && inteligencia < 30) {
        alert("Você conseguiu um cargo de programador sênior, o salário é excelente. Continue estudando para conseguir um emprego melhor!");
        emprego = 6;
        Passarhora();
        diminuirFelicidade();
    }
    else if(inteligencia >= 30 && inteligencia < 35) {
        alert("Você conseguiu um cargo de gerente de tecnologia, o salário é incrível. Continue estudando para conseguir um emprego melhor!");
        emprego = 7;
        Passarhora();
        diminuirFelicidade();
    }
    else if(inteligencia >= 35 && inteligencia < 40) {
        alert("Você se tornou Diretor de Tecnologia! O salário é extraordinário, mas o conselho quer ver inovação. Continue estudando!");
        emprego = 8;
        Passarhora();
        diminuirFelicidade();
    }
    else if(inteligencia >= 40 && inteligencia < 45) {
        alert("Parabéns! Você fundou sua própria Startup e virou CEO. O mercado está de olho em você!");
        emprego = 9;
        Passarhora();
        diminuirFelicidade();
    }
    else if(inteligencia >= 45 && inteligencia < 50) {
        alert("Parabéns! Você fundou sua própria Startup e virou CEO. O mercado está de olho em você!");
        emprego = 9;
        Passarhora();
        diminuirFelicidade();
    }
    else if(inteligencia >= 50 && inteligencia < 55) {
        alert("Incrível! Você assumiu o comando de uma multinacional. Seu nome agora aparece na Forbes.");
        emprego = 10;
        Passarhora();
        diminuirFelicidade();
    }
    else if(inteligencia >= 55 && inteligencia < 65) {
        alert("Seu império cresceu. Você não apenas gerencia, você domina o setor. O lucro é astronômico!");
        emprego = 11;
        Passarhora();
        diminuirFelicidade();
    }
    else if(inteligencia >= 65 && inteligencia < 75) {
        alert("Sua inteligência molda o mercado. Você é o CEO que todos os países querem atrair.");
        emprego = 12;
        Passarhora();
        diminuirFelicidade();
    }
    else if(inteligencia >= 75 && inteligencia < 85) {
        alert("Você transcendeu o cargo de CEO. Suas decisões influenciam a economia mundial e o futuro da tecnologia.");
        emprego = 13;
        Passarhora();
        diminuirFelicidade();
    }
    else if(inteligencia >= 85 && inteligencia < 95) {
        alert("Você é a pessoa mais influente do planeta. Seus projetos resolvem problemas que antes eram impossíveis.");
        emprego = 14;
        Passarhora();
        diminuirFelicidade();
    }
    else if(inteligencia >= 95 && inteligencia < 100) {
        alert("Nível Máximo! Você não é apenas um CEO, é uma lenda viva. O mundo agora segue a sua visão.");
        emprego = 15;
        Passarhora();
        diminuirFelicidade();
    }
    atualizarSalario();
}

function atualizarSalario(){
    if (emprego == 1) {
    salario = 0;
    }
    else if (emprego == 2) {
       salario = 50;
    }
   else if (emprego == 3) {
      salario = 60;
    }
   else if (emprego == 4) {
      salario = 80;
    }
    else if (emprego == 5) {
     salario = 90;
    }
    else if (emprego == 6) {
     salario = 100;
    }
    else if (emprego == 7) {
      salario = 110;
    }
    else if (emprego == 8) {
      salario = 120;
   }
    else if (emprego == 9) {
     salario = 130;
    }
    else if (emprego == 10) {
      salario = 140;
   }
    else if (emprego == 11) {
     salario = 150;
    } 
    else if (emprego == 12) {
     salario = 160;
    }
    else if (emprego == 13) {
     salario = 170;
    }
    else if (emprego == 14) {
     salario = 180;
    }
    else if (emprego == 15) {
     salario = 200;
    }
}

function trabalhar(){
    if (emprego >= 1) {
        dinheiro += salario;
        Passarhora();
        diminuirFelicidade();
        atualizarInterface();
    }
    else {
        alert("Você não tem um emprego para trabalhar. Procure um emprego primeiro!");
    }
}

function diminuirFelicidade(){
    felicidade -= 10;
    checarfelicidade();
    atualizarInterface();
}

function aumentarfelicidade(){
    felicidade += 5;
    Passarhora();
}

function checarfelicidade(){
    if (felicidade <= 0) {
        alert("Sua felicidade chegou a zero. Você não aguenta mais e decide tirar um tempo para si mesmo. Fim de jogo!");
        resetarJogo();
    }
}

function resetarJogo(){
    inteligencia = 0;
    dinheiro = 0;
    felicidade = 100;
    forca = 0;
    turno = 0;
    dia = 1;
    emprego = 0;
    salario = 0;
    atualizarInterface();
}

function academia(){
    forca += 1;
    aumentarfelicidade();
    atualizarInterface();
}

function gerarEvento() {
    const eventos = [
    {
        texto: "💰 Você encontrou R$100 na rua. O que faz?",
        texto1: "Ficar com o dinheiro",
        texto2: "Procurar o dono",
        escolha1: () => { dinheiro += 100; inteligencia -= 5; },
        escolha2: () => { felicidade -= 5; inteligencia += 5;}
    },
    {
        texto: "📚 Um curso grátis apareceu. Fazer?",
        texto1: "Fazer o curso",
        texto2: "Ignorar",
        escolha1: () => { inteligencia += 2; felicidade -= 5; },
        escolha2: () => { felicidade += 5; }
    },
    {
        texto: "🏋️ Promoção na academia! Aproveitar?",
        texto1: "Aproveitar",
        texto2: "Deixar pra depois",
        escolha1: () => { forca += 2; dinheiro -= 20; },
        escolha2: () => {}
    }
];

    let evento = eventos[Math.floor(Math.random() * eventos.length)];

window.eventoAtual = evento;

document.getElementById("popup-texto").innerHTML = evento.texto;

// 👇 AQUI MUDA O TEXTO DOS BOTÕES
document.getElementsByClassName("btn-popup-primary")[0].innerText = evento.texto1;
document.getElementsByClassName("btn-popup-secondary")[0].innerText = evento.texto2;

// mostra popup
document.getElementById("popup").style.display = "block";
document.getElementById("popup-overlay").style.display = "block";
}


function escolha1() {
    eventoAtual.escolha1();
    fecharPopup();
    atualizarInterface();
}

function escolha2() {
    eventoAtual.escolha2();
    fecharPopup();
    atualizarInterface();
}

function fecharPopup() {
    document.getElementById("popup").style.display = "none";
    document.getElementById("popup-overlay").style.display = "none";
}