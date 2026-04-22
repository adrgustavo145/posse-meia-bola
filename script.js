/* =============================================
   POSSE DE MEIA BOLA — SCRIPT.JS
   Toda a interatividade do site
   ============================================= */

/* ---- DADOS: NOTÍCIAS DO CAMILO ---- */
const noticiasCamilo = [
  {
    titulo: "Árbitro apita falta inexistente, admite o erro no intervalo, e depois no segundo tempo apita outra igual porque",
    corpo: "Em partida histórica pelo Campeonato Brasileiro, o árbitro Rodrigo Saldanha marcou falta em jogador que claramente havia tocado na bola. Na entrevista do intervalo, Saldanha admitiu: 'sim, errei, foi falta de concentração minha'. No segundo tempo, o mesmo árbitro, com a mesma expressão serena, repetiu exatamente o mesmo erro no mesmo ponto do campo. A diferença foi que desta vez",
    motivo: " O Camilo foi ao banheiro antes do árbitro dar a explicação.",
    previsao: "quando o árbitro convocar outra coletiva (ele não vai convocar)"
  },
  {
    titulo: "Jogador contratado por R$40 milhões toca em sua primeira bola no 73° minuto e o técnico diz que foi",
    corpo: "A contratação mais cara da história do clube chegou ao banco de reservas 22 minutos antes do fim da partida. O torcedor esperou. O técnico esperou. O próprio jogador esperou, de pé, aquecendo. No minuto 73, o treinador olhou para o banco, chamou o novo reforço e disse algo no seu ouvido. O jogador entrou. Aos 74 minutos, tocou em sua primeira bola: passou para o lateral. O técnico então declarou à beira do campo que a participação do atleta havia sido",
    motivo: " O Camilo recebeu uma notificação no celular e perdeu o fio da coletiva.",
    previsao: "segunda-feira (hoje é domingo)"
  },
  {
    titulo: "Presidente do clube faz discurso de 40 minutos sobre a 'nova era do futebol brasileiro' e esquece de mencionar que o time",
    corpo: "A cerimônia de apresentação da nova camisa do clube reuniu 200 jornalistas, 3 câmeras de TV e um bolo de dois andares com as cores do time. O presidente subiu ao palco às 19h em ponto, ajustou o microfone, tomou um gole d'água e começou. Falou sobre história, tradição, torcedores, futebol moderno, tecnologia, sustentabilidade, mercado europeu, captação de patrocinadores e o futuro do clube. Em nenhum momento mencionou que o time",
    motivo: " O Camilo estava anotando tudo e a caneta secou exatamente nesse ponto.",
    previsao: "quando o presidente der outra entrevista (o agente disse que ele não vai dar)"
  },
  {
    titulo: "Ventonaldo declara em rede nacional que 'o jogo mudou completamente' — o placar era 0 a 0 no minuto 89 e continuou sendo",
    corpo: "Durante a transmissão ao vivo do confronto entre os dois times mais bem colocados na tabela, o comentarista Ventonaldo se levantou da cadeira, olhou para a câmera com uma seriedade incomum e disse: 'Olha, eu vou ser muito direto agora. Esse jogo mudou. Mudou completamente. Vocês estão percebendo? Eu estou percebendo. Mudou.' O narrador perguntou o que havia mudado. Ventonaldo olhou para o campo. O placar marcava 0 a 0. Eram 44 minutos do segundo tempo. E então",
    motivo: " O Camilo estava tão curioso com a resposta do Ventonaldo que esqueceu de continuar escrevendo.",
    previsao: "quando o Ventonaldo explicar o que mudou (nunca)"
  },
  {
    titulo: "Bala Juquinha analisa por 12 minutos o gol mais bonito do ano e conclui que 'o gramado estava favorável' porque",
    corpo: "O gol foi um voleio de fora da área que entrou no ângulo superior esquerdo após o atacante girar 360 graus enquanto saltava. Velocidade da bola: 127 km/h. Ângulo: impossível. Probabilidade de acontecer: 0,003%. Bala Juquinha assistiu ao replay três vezes, assentiu com a cabeça em sinal de profunda análise e disse ao vivo: 'Olha, esse gol tem muita coisa envolvida. Muita coisa. Mas se eu tiver que apontar o fator decisivo, eu diria que o gramado estava muito favorável hoje, e isso aconteceu porque",
    motivo: " O Camilo ri tanto que não conseguiu terminar de escrever.",
    previsao: "quando parar de rir (previsão: semana que vem)"
  },
  {
    titulo: "Vestino inicia a análise tática mais completa da história do futebol brasileiro e para no meio porque",
    corpo: "A apresentação durou duas horas e quarenta minutos. Vestino chegou com um computador, um quadro tático magnético, uma impressão colorida de mapa de calor e um ponteiro laser. Começou pelas estruturas defensivas do time adversário, avançou para as linhas de pressão, mostrou dados de PPDA, xG, passes progressivos e sequências de pressão alta. A plateia, composta por jornalistas e torcedores, estava absorta. E então, no momento em que Vestino ia revelar qual era a solução tática ideal para vencer aquele adversário específico, ele",
    motivo: " O Camilo foi tão longe nessa matéria que ficou sem bateria no notebook.",
    previsao: "quando o Vestino terminar o raciocínio (duração estimada: mais 4 anos)"
  },
  {
    titulo: "Edisparoni narra entrada de reserva como se fosse o segundo tempo da Copa de 50 — o jogador ficou 4 minutos em campo e depois foi expulso por",
    corpo: "No minuto 88, com o time perdendo por 1 a 0, o técnico mandou entrar o terceiro atacante. Um jovem de 19 anos, estreante. A câmera focou no menino enquanto ele retirava o colete de aquecimento. Edisparoni respirou fundo, aproximou o microfone da boca e disse: 'E ENTRA ELE. ENTRA O FUTURO. ENTRA A ESPERANÇA DE UMA NAÇÃO INTEIRA. O GAROTO QUE VAI MUDAR A HISTÓRIA DESTE CLUBE, DESTA CIDADE, DESTE PAÍS. EM 4 MINUTOS O JOVEM TOCOU NA BOLA DUAS VEZES E FOI EXPULSO POR",
    motivo: " O Camilo ficou tão surpreso com a expulsão que parou de digitar.",
    previsao: "quando a FIFA julgar o caso (prazo: 60 a 90 dias úteis)"
  },
  {
    titulo: "Torcida organizada lança nota oficial com 8 exigências ao clube — as primeiras 4 são razoáveis, as outras 4 são",
    corpo: "O documento foi publicado nas redes sociais às 2h da manhã de uma quarta-feira, assinado por 'A Diretoria da Força Máxima Organizada da Nação'. As quatro primeiras exigências eram: renovação do elenco, demissão do técnico, revisão dos valores dos ingressos e construção de banheiros melhores no setor norte. O Camilo leu as quatro primeiras, concordou com todas, e estava prestes a ler as quatro seguintes quando",
    motivo: " O Camilo dormiu. Era 2h da manhã.",
    previsao: "quando o Camilo acordar com disposição para ler exigências de torcida organizada"
  }
];

const statusCamilo = [
  "digitando o parágrafo final...",
  "revisando o lead pela 12ª vez...",
  "pesquisando no Google (39 abas abertas)...",
  "bebendo café número 7 deste turno...",
  "redigindo o título perfeito...",
  "copiando e colando partes de outro texto...",
  "travou o computador. reiniciando...",
  "relendo o que escreveu ontem...",
  "procurando onde salvou o arquivo...",
  "escrevendo a melhor matéria da carreira dele...",
];

const ultimosTrechos = [
  '"O jogador avançou pelo lado esquerdo, cortou para o meio, olhou para a área e então decidiu que ia"',
  '"O árbitro apitou, os jogadores protestaram, a torcida vaiou e o Camilo estava prestes a escrever o motivo quando"',
  '"Segundo fontes próximas ao clube, a contratação está praticamente certa e o jogador em questão é ninguém menos que"',
  '"O técnico revelou em entrevista exclusiva o esquema que vai mudar tudo. O esquema é basicamente"',
  '"O resultado final foi uma surpresa para todos. O placar foi"',
  '"A lesão do jogador é mais grave do que se pensava. O diagnóstico médico indica que ele vai ficar fora por"',
];

const motivosSaida = [
  " O Camilo foi buscar café e a padaria estava fechada.",
  " O notebook do Camilo travou na hora H.",
  " O Camilo recebeu uma mensagem no WhatsApp que o distraiu completamente.",
  " A internet caiu no momento mais importante.",
  " O Camilo foi ao banheiro e esqueceu de voltar.",
  " O celular do Camilo ficou sem bateria.",
  " O Camilo precisou sair para cobrir outra pauta e não anotou onde havia parado.",
  " O editor ligou pedindo outra matéria e o Camilo perdeu o foco.",
];

const previsoes = [
  "ainda hoje (a mesma previsão de ontem)",
  "na próxima semana (dito há 3 semanas)",
  "depois do intervalo (o intervalo foi há 2 dias)",
  "assim que o café esfriar",
  "antes do próximo jogo (o próximo jogo foi ontem)",
  "em breve™",
  "quando o Camilo se lembrar onde parou",
];

const tempos = [
  "agora mesmo", "há 3 minutos", "há 7 minutos",
  "há 14 minutos", "há 28 minutos", "há 1 hora",
];

/* ---- ESTADO ---- */
let contMetade = 7;

/* ---- INICIALIZAÇÃO ---- */
document.addEventListener('DOMContentLoaded', () => {
  setarData();
  iniciarTicker();
  iniciarCamiloLive();
  setarHoraAgora();
  document.getElementById('anoAtual').textContent = new Date().getFullYear();
});

function setarData() {
  const dias   = ['Domingo','Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado'];
  const meses  = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
  const d = new Date();
  document.getElementById('dataAtual').textContent =
    `${dias[d.getDay()]}, ${d.getDate()} de ${meses[d.getMonth()]} de ${d.getFullYear()}`;
}

function setarHoraAgora() {
  const el = document.getElementById('horaAgora');
  if (!el) return;
  const atualizar = () => {
    const d = new Date();
    el.textContent = `${String(d.getHours()).padStart(2,'0')}h${String(d.getMinutes()).padStart(2,'0')}`;
  };
  atualizar();
  setInterval(atualizar, 30000);
}

function iniciarCamiloLive() {
  const statusEl = document.getElementById('statusCamilo');
  const liveEl   = document.getElementById('camiloStatusLive');
  const barraEl  = document.getElementById('camiloBarra');
  const pctEl    = document.getElementById('camiloPct');
  const trechoEl = document.getElementById('ultimoTrecho');

  let pct = 47;
  let direcao = 1;

  setInterval(() => {
    // Rotaciona status
    if (statusEl) {
      statusEl.textContent = aleatorio(statusCamilo);
    }
    if (liveEl) {
      liveEl.innerHTML = `<span class="dot-live"></span><span>Camilo está: ${aleatorio(statusCamilo)}</span>`;
    }
    // Progresso oscilante (nunca chega a 100)
    pct += (Math.random() * 3 - 1) * direcao;
    if (pct >= 89) { direcao = -1; pct = 88; }
    if (pct <= 12) { direcao = 1;  pct = 13; }
    pct = Math.max(10, Math.min(89, pct));
    if (barraEl) barraEl.style.width = pct.toFixed(0) + '%';
    if (pctEl)   pctEl.textContent   = pct.toFixed(0) + '%';
    if (trechoEl) trechoEl.textContent = aleatorio(ultimosTrechos);
  }, 4000);
}

/* ---- TICKER DUPLICADO (para loop contínuo) ---- */
function iniciarTicker() {
  const track = document.getElementById('ticker');
  if (!track) return;
  const clone = track.innerHTML;
  track.innerHTML = clone + clone; // duplica para loop perfeito
}

/* ---- NAVEGAÇÃO ---- */
function ir(sec, btn) {
  document.querySelectorAll('.pagina').forEach(p => p.classList.remove('ativa'));
  document.querySelectorAll('.nbtn').forEach(b => b.classList.remove('active'));

  const el = document.getElementById('sec-' + sec);
  if (el) el.classList.add('ativa');

  if (btn) btn.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---- GERAR NOTÍCIA DO CAMILO ---- */
function gerarNoticia() {
  const n   = aleatorio(noticiasCamilo);
  const btn = document.getElementById('btnGerar');

  // Animação do botão
  if (btn) {
    btn.textContent = '⏳ O CAMILO ESTÁ ESCREVENDO...';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = '⚡ NOVA NOTÍCIA DO CAMILO';
      btn.disabled = false;
    }, 2200);
  }

  setTimeout(() => {
    document.getElementById('mTitulo').textContent   = n.titulo;
    document.getElementById('mCorpo').textContent    = n.corpo;
    document.getElementById('mMotivo').textContent   = n.motivo;
    document.getElementById('mPrevisao').textContent = aleatorio(previsoes);
    document.getElementById('mTempo').textContent    = aleatorio(tempos);

    document.getElementById('modalBg').classList.add('aberto');

    contMetade++;
    const el = document.getElementById('contMetade');
    if (el) el.textContent = contMetade;
  }, 2000);
}

function fecharModal() {
  document.getElementById('modalBg').classList.remove('aberto');
}

function fecharModalFora(e) {
  if (e.target === document.getElementById('modalBg')) fecharModal();
}

/* ---- FILTRO CATEGORIAS ---- */
function filtrarCat(cat, btn) {
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  const items = document.querySelectorAll('.noticia-full');
  items.forEach(item => {
    if (cat === 'todas' || item.dataset.cat === cat) {
      item.style.display = '';
    } else {
      item.style.display = 'none';
    }
  });
}

/* ---- CONTATO ---- */
function enviarContato(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.btn-enviar');
  btn.textContent = '📝 O CAMILO ESTÁ LENDO...';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = 'ENVIAR MEIA MENSAGEM →';
    btn.disabled = false;
    e.target.reset();
    mostrarToast('✅ Mensagem recebida! O Camilo vai responder até a meti');
  }, 2500);
}

/* ---- TOAST ---- */
function mostrarToast(msg) {
  const old = document.querySelector('.toast');
  if (old) old.remove();

  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);

  setTimeout(() => {
    t.classList.add('saindo');
    setTimeout(() => t.remove(), 300);
  }, 4000);
}

/* ---- UTIL ---- */
function aleatorio(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
