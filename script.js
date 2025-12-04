// Variável de estado para acompanhar o passo atual do jogo
let currentStep = 'start';

// Elementos do DOM
const sceneImage = document.getElementById('scene-image');
const sceneTitle = document.getElementById('scene-title');
const sceneText = document.getElementById('scene-text');
const choicesContainer = document.getElementById('choices-container');

// --- Definição dos Passos do Jogo ---
// 'steps' é um objeto que mapeia o ID de cada cena para seus dados (texto, imagem, e opções)
const steps = {
    'start': {
        title: "O Manuscrito Antigo",
        text: "Um dia desses, dentro de um livro da biblioteca da escola, eu descobri uma carta antiga sobre uma cidade perdida, escondida por riquezas e belezas naturais: El Dorado. O manuscrito detalha a localização de uma entrada na Floresta Amazônica. Você decide seguir a pista.",
        image: "https://placehold.co/900x300/2f4f4f/ffffff?text=In%C3%ADcio%3A+O+Manuscrito",
        choices: [
            { text: "Preparar a mochila e viajar para a Amazônia.", nextStep: 'jungle_entrance' }
        ]
    },
    'jungle_entrance': {
        title: "A Entrada da Selva",
        text: "Você chega à beira da floresta. O ar é denso, úmido, e o som dos animais é ensurdecedor. À sua frente, há uma trilha estreita. À sua direita, você vê um pequeno rio que parece mais seguro.",
        image: "https://placehold.co/900x300/228b22/ffffff?text=Entrada+da+Selva",
        choices: [
            { text: "Seguir a trilha estreita (caminho rápido).", nextStep: 'the_ruins' },
            { text: "Seguir o curso do rio (caminho seguro).", nextStep: 'river_path' }
        ]
    },
    'river_path': {
        title: "O Caminho do Rio",
        text: "O caminho ao longo do rio é lento, mas menos perigoso. Após horas de caminhada, você encontra uma antiga ponte de cipós. Ela parece precária, mas cruzá-la economizaria um dia inteiro de viagem. No chão, você nota um 'Machado Enferrujado'.",
        image: "https://placehold.co/900x300/4682b4/ffffff?text=Ponte+de+Cip%C3%B3s",
        choices: [
            { text: "Pegar o Machado Enferrujado e tentar cruzar a ponte.", nextStep: 'bridge_test' },
            { text: "Ignorar a ponte e seguir pelo rio, arriscando mais tempo.", nextStep: 'river_dead_end' }
        ]
    },
    'bridge_test': {
        title: "Teste da Ponte",
        text: "Você pisa na ponte, e ela geme. O machado não serviu para nada. A madeira cede, e você cai em um buraco escondido! Você aterrissa em segurança, mas a queda o leva diretamente a um túnel subterrâneo.",
        image: "https://placehold.co/900x300/696969/ffffff?text=Queda+e+T%C3%BAnel",
        choices: [
            { text: "Explorar o túnel escuro.", nextStep: 'tunnel_fork' }
        ]
    },
    'river_dead_end': {
        title: "Impasse no Rio",
        text: "Você segue pelo rio, mas a mata se torna impenetrável. Você perde tempo valioso e é forçado a voltar. Você perdeu um dia inteiro.",
        image: "https://placehold.co/900x300/800000/ffffff?text=Caminho+Bloqueado",
        choices: [
            { text: "Voltar para a Entrada da Selva.", nextStep: 'jungle_entrance' }
        ]
    },
    'the_ruins': {
        title: "As Ruínas do Templo",
        text: "A trilha leva a ruínas gigantescas, cobertas por vegetação. Você encontra um portão de pedra maciço com um espaço para encaixar um objeto. Você se lembra do Machado, mas não o pegou. No entanto, há um 'Símbolo Gravado' no chão.",
        image: "https://placehold.co/900x300/8b4513/ffffff?text=Ru%C3%ADnas+Antigas",
        choices: [
            { text: "Tentar forçar o portão de pedra.", nextStep: 'fail_gate' },
            { text: "Analisar o Símbolo Gravado.", nextStep: 'symbol_puzzle' }
        ]
    },
    'fail_gate': {
        title: "Portão Imóvel",
        text: "O portão de pedra é pesado demais. Você machuca a mão e percebe que precisa de uma ferramenta ou chave para abri-lo. Frustrado, você se vira e volta para a trilha.",
        image: "https://placehold.co/900x300/36454F/ffffff?text=For%C3%A7a+Bruta+Falha",
        choices: [
            { text: "Voltar para a Entrada da Selva.", nextStep: 'jungle_entrance' }
        ]
    },
    'symbol_puzzle': {
        title: "O Enigma do Símbolo",
        text: "O símbolo no chão é uma representação do sol nascendo. Você percebe que o portão só abrirá se você encontrar algo que represente o oposto: a lua. Você deve procurar outro caminho ou tentar resolver o mistério do portão.",
        image: "https://placehold.co/900x300/ffd700/000000?text=S%C3%ADmbolo+Solar",
        choices: [
            { text: "Explorar a área ao redor das ruínas.", nextStep: 'tunnel_fork' },
            { text: "Continuar na trilha principal (volta ao início).", nextStep: 'jungle_entrance' }
        ]
    },
    'tunnel_fork': {
        title: "A Bifurcação Subterrânea",
        text: "O túnel é frio e cheira a mofo. Você vê dois caminhos: um à esquerda, que leva para cima, e um à direita, que desce para as profundezas.",
        image: "https://placehold.co/900x300/1e2630/e6edf3?text=Bifurca%C3%A7%C3%A3o+no+T%C3%BAnel",
        choices: [
            { text: "Ir para a esquerda, subindo.", nextStep: 'moon_key' },
            { text: "Ir para a direita, descendo.", nextStep: 'cave_danger' }
        ]
    },
    'cave_danger': {
        title: "Perigo Subterrâneo",
        text: "O túnel desce abruptamente. Você escorrega e cai em uma piscina escura. Você emerge, mas perdeu sua mochila e todos os seus suprimentos. Sem esperança, você desiste da jornada.",
        image: "https://placehold.co/900x300/8b0000/ffffff?text=Fim%3A+Perdido+e+Sem+Suprimentos",
        choices: [
            { text: "Reiniciar o Jogo.", nextStep: 'start' }
        ]
    },
    'moon_key': {
        title: "A Chave da Lua",
        text: "O caminho ascendente o leva a uma pequena câmara. Sobre um pedestal de pedra, há um objeto esculpido em jade, na forma de uma lua crescente. Esta é a chave! Agora você só precisa voltar ao Portão de Pedra.",
        image: "https://placehold.co/900x300/483d8b/ffffff?text=A+Chave+Lunar+de+Jade",
        choices: [
            { text: "Retornar ao Portão de Pedra.", nextStep: 'final_gate_unlocked' }
        ]
    },
    'final_gate_unlocked': {
        title: "O Portão Secreto",
        text: "Você encaixa a 'Chave da Lua' no recesso do Portão de Pedra. Com um som de moagem de mil anos, o portão se abre, revelando uma passagem. Você está a um passo da lendária Cidade Perdida de El Dorado!",
        image: "https://placehold.co/900x300/daa520/000000?text=O+Port%C3%A3o+Se+Abre%21",
        choices: [
            { text: "Entrar na Cidade Perdida.", nextStep: 'the_end' }
        ]
    },
    'the_end': {
        title: "FIM: El Dorado Encontrada!",
        text: "Você entra na Cidade Perdida. Não é feita de ouro como dizem, mas de luz e natureza. Você alcançou o seu objetivo, encontrando uma paz e beleza indescritíveis. A aventura termina, mas a lenda continua.",
        image: "https://placehold.co/900x300/ffd700/000000?text=VITORIA%21+El+Dorado",
        choices: [
            { text: "Jogar Novamente.", nextStep: 'start' }
        ]
    }
};

/**
 * Renderiza a cena atual do jogo.
 * @param {string} stepId - O ID do passo a ser exibido.
 */
function renderStep(stepId) {
    const step = steps[stepId];
    if (!step) {
        console.error('Passo não encontrado:', stepId);
        return;
    }

    currentStep = stepId;

    // 1. Atualiza o conteúdo da cena
    sceneTitle.textContent = step.title;
    sceneText.textContent = step.text;
    sceneImage.src = step.image;
    sceneImage.alt = `Cenário: ${step.title}`;

    // 2. Limpa e cria novos botões de escolha
    choicesContainer.innerHTML = '';
    
    step.choices.forEach(choice => {
        const button = document.createElement('button');
        
        // Estilização com Tailwind
        button.className = 'choice-button w-full p-4 rounded-lg text-lg font-semibold text-white bg-blue-700 hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-500/50 transition duration-150 ease-in-out shadow-lg';
        
        button.textContent = choice.text;
        
        // Adiciona o evento de clique para avançar para a próxima cena
        button.addEventListener('click', () => {
            renderStep(choice.nextStep);
        });
        
        choicesContainer.appendChild(button);
    });
    
    // 3. Scroll para o topo para garantir que o usuário veja a nova cena
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- Inicia o Jogo ao Carregar a Página ---
window.onload = () => {
    renderStep(currentStep);
};