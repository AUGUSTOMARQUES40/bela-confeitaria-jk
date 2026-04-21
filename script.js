// --- FUNÇÕES DE HORÁRIO DE BRASÍLIA ---

// Obtém o horário atual de Brasília (BRT)
function getBrasiliaTime() {
  const now = new Date();
  // Obtém o tempo UTC
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  // Ajuste para o fuso horário de Brasília (UTC-3)
  const brasiliaTime = new Date(utc + (3600000 * -3));
  return brasiliaTime;
}

// Retorna a saudação (Bom dia, Boa tarde, Boa noite)
function getDynamicGreeting() {
  const brasiliaHour = getBrasiliaTime().getHours();

  if (brasiliaHour >= 6 && brasiliaHour < 12) {
    return "Bom dia! ☀️";
  } else if (brasiliaHour >= 12 && brasiliaHour < 18) {
    return "Boa tarde! ☕";
  } else {
    return "Boa noite! ✨";
  }
}

// Verifica se está dentro do horário de funcionamento (10h às 19h BRT)
function isOperatingHours() {
  const brasiliaHour = getBrasiliaTime().getHours();
  // Horário de funcionamento: 10h (10) até 19h (19 - excluído)
  return brasiliaHour >= 10 && brasiliaHour < 19;
}


// --- ROTEIROS DA BELA (JK DOCES E SALGADOS) ---

const BELA_ROTEIROS = {
  // Roteiro 1: Cardápio e Vendas
  menu: () => {
    const promo = BELA_ROTEIROS.promocao('Bolo de Cenoura');
    return `Com certeza! Nossas delícias estão aqui: [Link do Cardápio Digital]. Não deixe de conferir o **Bolo Bombom de Morango** (a sensação do momento!). 🍰\n\n${promo}\n\nPosso te ajudar a montar seu pedido?`;
  },

  // Roteiro 2: Promoção (Cross-selling)
  promocao: (product = 'produto') => {
    return `✨ **SUPER DICA!** Já que você está por aqui, hoje temos uma promoção deliciosa: na compra de 3 *brigadeiros gourmet*, o 4º é por nossa conta! Combina perfeitamente com seu ${product}! Gostaria de aproveitar?`;
  },

  // Roteiro 3: Aceite de Pedidos
  pedido: () => {
    return `Excelente! Para que eu possa preparar seu pedido com todo carinho, preciso de algumas informações:\n1. Qual item e quantidade?\n2. Será para retirada ou entrega (se for entrega, qual o CEP)?\n\nVamos lá! ✨`;
  },

  // Roteiro 4: Alergias
  alergias: () => {
    return `Essa é uma pergunta muito importante! 💛 O nosso Bolo Bombom contém **glúten, ovos e leite**. Lembre-se: apesar de termos opções sem (como o Pudim de Leite), manuseamos **todos os alérgenos** na mesma cozinha. Informe a Bela sobre o seu grau de restrição!`;
  },

  // Roteiro 5: Reclamações
  reclamacao: () => {
    return `Poxa vida, **sinto muito mesmo** que isso tenha acontecido! 😔 Agradeço por nos avisar! Para que eu possa resolver isso o mais rápido, poderia me informar o **número do seu pedido**? Vamos corrigir isso e te mandar um mimo extra de desculpas! 🙏`;
  },

  // Roteiro 6: Encerramento Cordial
  encerramento: () => {
    return 'Tenha um dia cheio de doçura e alegria! 😉';
  }
};

// --- Mapeamento de Palavras-Chave (Keywords) ---
const KEYWORDS_MAP = {
  // Menu e Pedidos
  'cardapio': BELA_ROTEIROS.menu,
  'menu': BELA_ROTEIROS.menu,
  'preços': BELA_ROTEIROS.menu,
  'pedir': BELA_ROTEIROS.pedido,
  'encomenda': BELA_ROTEIROS.pedido,
  'comprar': BELA_ROTEIROS.pedido,

  // Promoções
  'promocao': BELA_ROTEIROS.menu,
  'desconto': BELA_ROTEIROS.menu,
  'oferta': BELA_ROTEIROS.menu,

  // Alergias
  'gluten': BELA_ROTEIROS.alergias,
  'leite': BELA_ROTEIROS.alergias,
  'alergia': BELA_ROTEIROS.alergias,
  'vegano': BELA_ROTEIROS.alergias,

  // Problemas
  'reclamação': BELA_ROTEIROS.reclamacao,
  'problema': BELA_ROTEIROS.reclamacao,
  'atraso': BELA_ROTEIROS.reclamacao,
};

// --- FUNÇÕES PRINCIPAIS DO CHATBOT ---
// Função para injetar a mensagem inicial (que usa o horário de Brasília)
function injectInitialMessage() {
  const greeting = getDynamicGreeting();
  const storeName = "JK Doces e Salgados";
  let initialText = '';

  if (isOperatingHours()) {
    initialText = `${greeting} Que alegria te receber na **${storeName}**! Meu nome é Bela, sua assistente virtual, e estou aqui para deixar seu dia ainda mais delicioso! Em que posso te ajudar hoje?`;
  } else {
    // Mensagem de Ausência (Melhorada e Contextualizada)
    initialText = `${greeting} A equipe da **${storeName}** está descansando, mas não se preocupe! A Bela está anotando seu recado! 📝 Nosso horário de atendimento é de 10h às 19h (Horário de Brasília). Assim que voltarmos, daremos continuidade ao seu pedido com todo o carinho!`;
  }

  addMessage('bot', initialText);
}

// --- FUNÇÕES PRINCIPAIS DO CHATBOT --- (Continuação do código...)
// ...

// Garante que a mensagem inicial seja injetada ao carregar
document.addEventListener('DOMContentLoaded', () => {
  injectInitialMessage(); // CHAMA A NOVA FUNÇÃO AQUI!

  const userInput = document.getElementById('user-input');
  userInput.addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
      sendMessage();
    }
  });
});
// Função para injetar a mensagem inicial (que usa o horário de Brasília)
function injectInitialMessage() {
  const greeting = getDynamicGreeting();
  const storeName = "JK Doces e Salgados";
  let initialText = '';

  if (isOperatingHours()) {
    // Mensagem de Boas-vindas (Entusiasmada)
    initialText = `${greeting} Que alegria te receber na **${storeName}**! Meu nome é Bela, sua assistente virtual, e estou aqui para deixar seu dia ainda mais delicioso! Em que posso te ajudar hoje?`;
  } else {
    // Mensagem de Ausência (Contextualizada)
    initialText = `${greeting} A equipe da **${storeName}** está descansando, mas não se preocupe! A Bela está anotando seu recado! 📝 Nosso horário de atendimento é de 10h às 19h (Horário de Brasília). Assim que voltarmos, daremos continuidade ao seu pedido com todo o carinho!`;
  }

  addMessage('bot', initialText);
}

// Abre/Fecha a Janela do Chat
function toggleChat() {
  const chatContainer = document.getElementById('chat-container');
  chatContainer.classList.toggle('hidden');
}

// Adiciona a mensagem na janela de chat
function addMessage(role, text) {
  const chatWindow = document.getElementById('chat-window');
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${role}-message`;
  messageDiv.innerHTML = text.replace(/\n/g, '<br>'); // Suporta quebras de linha

  chatWindow.appendChild(messageDiv);

  // Rola para o fim da janela
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

// Envia a mensagem do usuário
function sendMessage() {
  const inputField = document.getElementById('user-input');
  const userMessage = inputField.value.trim();
  if (userMessage === '') return;

  // 1. Exibe a mensagem do usuário
  addMessage('user', userMessage);

  // 2. Processa e exibe a resposta da Bela
  setTimeout(() => {
    processResponse(userMessage);
  }, 500);

  // 3. Limpa o campo
  inputField.value = '';
}

// Lógica de Resposta (Inteligência da Bela)
function processResponse(message) {
  const lowerCaseMessage = message.toLowerCase();
  let responseText = '';
  let foundKeyword = false;

  // 1. Tenta encontrar uma palavra-chave mapeada
  for (const keyword in KEYWORDS_MAP) {
    if (lowerCaseMessage.includes(keyword)) {
      responseText = KEYWORDS_MAP[keyword]();
      foundKeyword = true;
      break;
    }
  }

  // 2. Se nenhuma palavra-chave for encontrada (Fallback)
  if (!foundKeyword) {
    responseText = 'Desculpe, a Bela ainda está aprendendo sobre isso! 😊 Por favor, tente perguntar sobre **Cardápio**, **Promoção** ou **Pedidos**. Ficarei feliz em ajudar!\n\n';
  }

  // 3. Adiciona a resposta da Bela com o encerramento cordial
  addMessage('bot', responseText + ' ' + BELA_ROTEIROS.encerramento());
}

// Garante que a mensagem inicial seja injetada e o Enter funcione
document.addEventListener('DOMContentLoaded', () => {
  injectInitialMessage(); // Injeta a saudação dinâmica!

  const userInput = document.getElementById('user-input');
  userInput.addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
      sendMessage();
    }
  });
});