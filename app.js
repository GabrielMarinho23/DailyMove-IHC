const STORAGE_KEYS = { profile:'dailymove:profile', log:'dailymove:log' };

async function dbGet(key){
  try{ const res = await window.storage.get(key,false); return res ? JSON.parse(res.value) : null; }
  catch(e){ return null; }
}
async function dbSet(key,value){
  try{ await window.storage.set(key, JSON.stringify(value), false); }
  catch(e){ console.error('storage set failed', key, e); }
}

/* ---------------- Icon set--------------- */
const ICONS = {
  activity:'<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
  headphones:'<path d="M3 14v-3a9 9 0 1 1 18 0v3"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
  sunrise:'<path d="M17 18a5 5 0 0 0-10 0"/><line x1="12" y1="2" x2="12" y2="9"/><line x1="4.22" y1="10.22" x2="5.64" y2="11.64"/><line x1="1" y1="18" x2="3" y2="18"/><line x1="21" y1="18" x2="23" y2="18"/><line x1="18.36" y1="11.64" x2="19.78" y2="10.22"/><line x1="23" y1="22" x2="1" y2="22"/><polyline points="8 6 12 2 16 6"/>',
  wind:'<path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/>',
  trendingUp:'<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
  scale:'<path d="M12 3v18"/><path d="M5 8l-3 6a4 4 0 0 0 7 0z"/><path d="M19 8l-3 6a4 4 0 0 0 7 0z"/><path d="M5 8h14"/>',
  zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  armchair:'<path d="M5 11V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4"/><path d="M3 11h18v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5z"/><path d="M5 18v2"/><path d="M19 18v2"/>',
  arrowUpCircle:'<circle cx="12" cy="12" r="10"/><polyline points="16 12 12 8 8 12"/><line x1="12" y1="16" x2="12" y2="8"/>',
  flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 17a2.5 2.5 0 0 0 2.5-2.5c0-1.38-1.5-2-1.5-3.5 0 0 3 1 3 5a4.5 4.5 0 0 1-9 0c0-3 2-5 2-7 0 0 4 2 4 5.5"/>',
  rope:'<path d="M2 12c1.5-5 3.5-5 5 0s3.5 5 5 0 3.5-5 5 0 3.5 5 5 0"/>'
};
function iconSvg(name, size){
  size = size || 22;
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]||ICONS.activity}</svg>`;
}

/* ---------------- Persona + exercise data ---------------- */

const PERSONAS = {
  tranquilo: { label:'Caminhante Tranquilo', icon:'activity', tagline:'Um passo de cada vez, sem pressa.',
    exercises:['caminhada-rapida-20','polichinelos-3x20','agachamento-livre-3x12','abdominal-basico-3x15'] },
  senior: { label:'Movimento Sênior', icon:'sunrise', tagline:'Mobilidade e bem-estar, no seu ritmo.',
    exercises:['caminhada-25','sit-to-stand-3x10','elevacao-panturrilha-3x15','prancha-joelhos-3x20s'] },
  social: { label:'Desafiante Social', icon:'zap', tagline:'Hoje o desafio é seu.',
    exercises:['corda-10min','burpees-4x10','mountain-climbers-4x30s','tabata-4min'] },
  dancarino: { label:'Dançarino Livre', icon:'music', tagline:'Movimento é alegria.',
    exercises:['danca-cardio-25','corda-ritmo-10min','afundo-lateral-3x12','abdominal-torcao-3x20'] },
  pausa: { label:'Pausa Ativa', icon:'clock', tagline:'Pausas curtas, grandes mudanças.',
    exercises:['polichinelos-pausa-2x30','agachamento-parede-3x12','flexao-parede-3x12','caminhada-rapida-10'] }
};

const EXERCISES = {
  'caminhada-rapida-20': { title:'Caminhada rápida', icon:'activity', duration:'20 min', tag:'Cardio',
    short:'Passo acelerado, sem ir embora.',
    full:'Caminhe em ritmo rápido — bem mais acelerado que um passeio — por 20 minutos seguidos, na rua, no parque ou na esteira. Você deve sentir o coração acelerar e a respiração ficar mais forte, mas ainda conseguir conversar em frases curtas.',
    tips:['Aqueça caminhando devagar nos primeiros 2 minutos.','Mantenha o tronco erguido e balance os braços.','Se ficar fácil demais, aumente o ritmo ou procure subidas.'],
    benefit:'Caminhada rápida é cardio de baixo impacto: gasta calorias de forma consistente, fortalece o coração e, feita com regularidade, contribui diretamente para perda de peso.' },
  'polichinelos-3x20': { title:'Polichinelos (Jumping Jacks)', icon:'zap', duration:'3 séries de 20', tag:'Cardio',
    short:'Clássico, simples e eficiente.',
    full:'Em pé, salte abrindo as pernas e levantando os braços acima da cabeça ao mesmo tempo, depois volte à posição inicial no salto seguinte. Faça 3 séries de 20 repetições, descansando 30-45 segundos entre elas.',
    tips:['Aterrisse com os joelhos levemente flexionados.','Mantenha um ritmo constante, sem pressa nos primeiros treinos.','Se for alto impacto demais, alterne braço e perna sem saltar (passo lateral).'],
    benefit:'Movimenta o corpo todo, eleva rapidamente os batimentos cardíacos e ajuda a queimar calorias mesmo em pouco tempo.' },
  'agachamento-livre-3x12': { title:'Agachamento livre (Squat)', icon:'trendingUp', duration:'3 séries de 12', tag:'Força',
    short:'O exercício mais completo para as pernas.',
    full:'Pés na largura do quadril, desça como se fosse sentar em uma cadeira invisível, mantendo o peso nos calcanhares e o joelho alinhado com o pé. Volte à posição inicial. Faça 3 séries de 12 repetições, descansando 45 segundos entre elas.',
    tips:['Mantenha as costas retas e o peito aberto durante o movimento.','Desça só até onde conseguir manter a postura correta.','Para mais intensidade, segure 1-2 segundos no ponto mais baixo.'],
    benefit:'Fortalece pernas e glúteos, dois dos maiores grupos musculares do corpo — quanto mais músculo ativo, mais calorias o corpo gasta mesmo em repouso.' },
  'abdominal-basico-3x15': { title:'Abdominal tradicional (Crunch)', icon:'flame', duration:'3 séries de 15', tag:'Core',
    short:'Direto ao ponto, sem enrolação.',
    full:'Deitado, joelhos dobrados e pés no chão, mãos atrás da cabeça ou cruzadas no peito. Contraia o abdômen e suba o tronco em direção aos joelhos, sem puxar o pescoço. Faça 3 séries de 15 repetições, descansando 30 segundos entre elas.',
    tips:['O movimento é curto: suba só os ombros do chão, não o tronco inteiro.','Expire enquanto sobe, inspire ao descer.','Não use as mãos para puxar a cabeça — quem trabalha é o abdômen.'],
    benefit:'Fortalece o core, melhora a postura e ajuda a estabilizar o corpo para os demais exercícios e atividades do dia.' },

  'caminhada-25': { title:'Caminhada de 25 minutos', icon:'activity', duration:'25 min', tag:'Cardio',
    short:'No seu tempo, mas valendo de verdade.',
    full:'Caminhe por 25 minutos em ritmo moderado e constante, podendo fazer pequenas pausas se precisar. O objetivo é manter o corpo em movimento contínuo o máximo de tempo possível, em segurança.',
    tips:['Use calçado confortável e com boa aderência.','Tenha um lugar para sentar próximo, caso precise descansar.','Beba água antes e depois da caminhada.'],
    benefit:'Caminhadas regulares e mais longas ajudam a manter a mobilidade, a saúde do coração e a controlar o peso, com baixo risco de lesão.' },
  'sit-to-stand-3x10': { title:'Levantar e sentar da cadeira (Sit-to-Stand)', icon:'trendingUp', duration:'3 séries de 10', tag:'Força',
    short:'A versão segura e funcional do agachamento.',
    full:'Sentado em uma cadeira firme, com os pés apoiados no chão, levante-se usando apenas a força das pernas (sem se impulsionar com as mãos, se possível) e sente novamente de forma controlada. Faça 3 séries de 10 repetições, descansando 45 segundos entre elas.',
    tips:['Escolha uma cadeira estável, sem rodinhas.','Se precisar, apoie levemente as mãos nas coxas para ajudar.','Vá aumentando a velocidade conforme ganhar confiança.'],
    benefit:'É um agachamento funcional: fortalece pernas e glúteos com segurança, melhora o equilíbrio e facilita tarefas do dia a dia como levantar de uma cadeira ou do carro.' },
  'elevacao-panturrilha-3x15': { title:'Elevação de panturrilha', icon:'arrowUpCircle', duration:'3 séries de 15', tag:'Força',
    short:'Fortalece a base que sustenta cada passo.',
    full:'Em pé, apoiado no encosto de uma cadeira ou na parede, suba na ponta dos pés o mais alto que conseguir e desça lentamente. Faça 3 séries de 15 repetições, descansando 30 segundos entre elas.',
    tips:['Mantenha o apoio sempre por perto.','Suba e desça de forma controlada, sem pressa.','Pode ser feito com os dois pés juntos ou um de cada vez.'],
    benefit:'Fortalece tornozelos e panturrilhas, melhorando o equilíbrio e reduzindo o risco de quedas.' },
  'prancha-joelhos-3x20s': { title:'Prancha apoiada nos joelhos', icon:'scale', duration:'3 séries de 20s', tag:'Core',
    short:'Estabilidade de verdade, sem impacto.',
    full:'Apoie os antebraços e os joelhos no chão, mantendo o corpo reto da cabeça aos joelhos e o abdômen contraído. Segure a posição por 20 segundos. Faça 3 séries, descansando 30 segundos entre elas.',
    tips:['Não deixe o quadril cair nem subir demais.','Respire normalmente durante a posição, sem prender o ar.','Aumente o tempo gradualmente conforme ficar mais forte.'],
    benefit:'Fortalece o core sem sobrecarregar a coluna, melhorando postura e estabilidade para caminhar e se mover com mais segurança.' },

  'corda-10min': { title:'Pular corda', icon:'rope', duration:'10 min', tag:'Cardio', equipment:'Corda',
    altText:'Sem corda? Faça 200 polichinelos no mesmo tempo, em blocos de 50 com descanso curto entre eles.',
    short:'Cardio intenso e queima calórica rápida.',
    full:'Pule corda em ritmo constante por 10 minutos, fazendo pausas curtas sempre que precisar recuperar o fôlego. Pode dividir em blocos de 1-2 minutos pulando e 30 segundos de descanso.',
    tips:['Pule baixo, só o suficiente para a corda passar.','Aterrisse na ponta dos pés, com os joelhos levemente flexionados.','Se errar, simplesmente recomece — o importante é o tempo total de movimento.'],
    benefit:'Pular corda está entre os exercícios que mais queimam calorias por minuto, além de melhorar coordenação, agilidade e resistência cardiovascular.' },
  'burpees-4x10': { title:'Burpees', icon:'flame', duration:'4 séries de 10', tag:'Desafio',
    short:'O exercício mais completo (e mais exigente).',
    full:'De pé, agache e apoie as mãos no chão, jogue as pernas para trás ficando em posição de prancha, volte com um salto das pernas para perto das mãos e finalize saltando para cima com os braços estendidos. Faça 4 séries de 10 repetições, descansando 60 segundos entre elas.',
    tips:['Pode remover o salto final se for muito intenso no começo.','Mantenha o abdômen contraído durante a prancha.','Vá no seu ritmo: é melhor fazer devagar e completo do que rápido e incompleto.'],
    benefit:'Trabalha o corpo todo em um único movimento, elevando rapidamente os batimentos cardíacos — um dos exercícios mais eficientes para queimar calorias.' },
  'mountain-climbers-4x30s': { title:'Mountain Climbers', icon:'zap', duration:'4 séries de 30s', tag:'Desafio',
    short:'Cardio e core ao mesmo tempo.',
    full:'Em posição de prancha com os braços estendidos, traga um joelho em direção ao peito e depois o outro, alternando rapidamente como se estivesse correndo no lugar, na horizontal. Faça 4 séries de 30 segundos, descansando 30 segundos entre elas.',
    tips:['Mantenha o quadril estável, sem subir demais.','Apoie bem as mãos, na linha dos ombros.','Ajuste a velocidade ao seu condicionamento — o importante é manter o movimento.'],
    benefit:'Combina cardio intenso com fortalecimento do core, ajudando na queima de calorias e na definição abdominal.' },
  'tabata-4min': { title:'Tabata: 20s exercício / 10s descanso', icon:'clock', duration:'4 min · 8 rounds', tag:'Desafio',
    short:'Curto, intenso, sem desculpa de falta de tempo.',
    full:'Escolha um exercício (agachamento, polichinelo ou burpee) e faça o máximo de repetições possível em 20 segundos, descanse 10 segundos, e repita o ciclo 8 vezes — totalizando 4 minutos.',
    tips:['Escolha um exercício que já conheça bem para focar na intensidade.','Use um cronômetro ou app de intervalos para não perder a contagem.','É normal sentir o coração acelerar bastante — esse é o objetivo.'],
    benefit:'O método tabata é uma das formas mais eficientes de melhorar resistência cardiovascular e queimar calorias em pouquíssimo tempo.' },

  'danca-cardio-25': { title:'Dança cardio (estilo Zumba/freestyle)', icon:'music', duration:'25 min', tag:'Cardio',
    short:'Treino completo que não parece treino.',
    full:'Escolha uma playlist animada ou um vídeo de dança cardio e dance sem parar por 25 minutos, intercalando momentos mais intensos (pular, girar, agachar no ritmo) com momentos um pouco mais leves para recuperar o fôlego.',
    tips:['Beba água antes e depois.','Use calçado fechado e com boa aderência para evitar deslizar.','Não existe passo errado — o que importa é manter o corpo em movimento constante.'],
    benefit:'Dança cardio em ritmo contínuo gera um gasto calórico equivalente a outros treinos cardiovasculares, com a vantagem de ser muito mais divertido de manter como hábito.' },
  'corda-ritmo-10min': { title:'Pular corda no ritmo da música', icon:'rope', duration:'10 min', tag:'Dança', equipment:'Corda',
    altText:'Sem corda? Faça 200 polichinelos no ritmo da música, em blocos de 50 com descanso curto entre eles.',
    short:'Cardio de alta queima, com trilha sonora.',
    full:'Escolha uma playlist animada e pule corda seguindo o ritmo da música por 10 minutos, fazendo pausas curtas sempre que precisar.',
    tips:['Deixe a música guiar a velocidade dos saltos.','Aterrisse na ponta dos pés, com os joelhos levemente flexionados.','Divida em blocos de 1-2 minutos pulando e 30 segundos de descanso.'],
    benefit:'Une um dos exercícios que mais queima calorias por minuto com a motivação extra da música, tornando o treino mais leve de manter.' },
  'afundo-lateral-3x12': { title:'Afundo lateral (Side Lunge)', icon:'trendingUp', duration:'3 séries de 12 (cada lado)', tag:'Dança',
    short:'Trabalha as pernas com fluidez, no embalo do ritmo.',
    full:'Em pé, dê um passo largo para o lado, flexionando o joelho desse lado e mantendo a outra perna estendida, depois volte ao centro. Alterne os lados ao ritmo de uma música. Faça 3 séries de 12 repetições para cada lado.',
    tips:['Mantenha o tronco erguido durante o movimento.','O joelho da perna flexionada não deve passar da linha do pé.','Use os braços para dar embalo e ritmo ao movimento.'],
    benefit:'Fortalece pernas e glúteos trabalhando o movimento lateral, pouco estimulado no dia a dia, além de melhorar a mobilidade do quadril.' },
  'abdominal-torcao-3x20': { title:'Abdominal com torção (Russian Twist)', icon:'flame', duration:'3 séries de 20', tag:'Dança',
    short:'Core forte com um toque de ritmo.',
    full:'Sentado, tronco levemente inclinado para trás e pés apoiados (ou levantados do chão para mais intensidade), gire o tronco de um lado para o outro tocando o chão ao lado do quadril a cada giro. Faça 3 séries de 20 giros (10 para cada lado), no ritmo de uma música.',
    tips:['Mantenha as costas retas, sem arredondar.','Quanto mais os pés ficarem elevados, maior a intensidade.','Gire pelo tronco, não só pelos braços.'],
    benefit:'Fortalece o core, especialmente os músculos oblíquos, melhorando estabilidade e definição abdominal.' },

  'polichinelos-pausa-2x30': { title:'Polichinelos rápidos', icon:'zap', duration:'2 séries de 30', tag:'Pausa ativa',
    short:'3 minutos para acelerar o corpo no meio do dia.',
    full:'Pare o que está fazendo e faça 2 séries de 30 polichinelos, descansando 30 segundos entre elas. Cabe em qualquer pausa de trabalho ou estudo.',
    tips:['Pode fazer ao lado da mesa, sem precisar de espaço grande.','Aterrisse com os joelhos levemente flexionados.','Se for alto impacto demais, alterne braço e perna sem saltar.'],
    benefit:'Interrompe o tempo sentado com um pico real de frequência cardíaca, ajudando na circulação e na queima de calorias ao longo do dia.' },
  'agachamento-parede-3x12': { title:'Agachamento na parede (Wall Squat)', icon:'trendingUp', duration:'3 séries de 12', tag:'Pausa ativa',
    short:'Pernas trabalhando sem precisar de espaço.',
    full:'Com as costas apoiadas na parede, desça como em um agachamento até as coxas ficarem paralelas ao chão (ou onde for confortável) e suba novamente. Faça 3 séries de 12 repetições, descansando 30 segundos entre elas.',
    tips:['Mantenha os pés afastados da parede o suficiente para os joelhos não passarem da linha dos pés.','Pode ser feito de roupa social, sem precisar trocar de roupa.','Para mais intensidade, segure 2-3 segundos no ponto mais baixo.'],
    benefit:'Fortalece pernas e glúteos mesmo em pausas curtas, sem precisar de equipamento nem de espaço.' },
  'flexao-parede-3x12': { title:'Flexão de parede (Wall Push-up)', icon:'zap', duration:'3 séries de 12', tag:'Pausa ativa',
    short:'Flexão de braço sem precisar ir ao chão.',
    full:'De pé, em frente a uma parede, apoie as mãos na altura dos ombros e flexione os braços aproximando o peito da parede, depois empurre de volta. Faça 3 séries de 12 repetições, descansando 30 segundos entre elas.',
    tips:['Quanto mais afastado da parede, mais intenso o exercício.','Mantenha o corpo reto, sem arquear a lombar.','Ótimo para fazer no escritório, sem sujar a roupa.'],
    benefit:'Fortalece braços, peito e ombros, sendo uma alternativa de baixo impacto e fácil de encaixar em qualquer pausa.' },
  'caminhada-rapida-10': { title:'Caminhada rápida', icon:'activity', duration:'10 min', tag:'Pausa ativa',
    short:'Levante da cadeira e acelere o passo.',
    full:'Pare o que está fazendo e caminhe em ritmo acelerado por 10 minutos — pelo corredor, pela rua ou subindo e descendo um lance de escada algumas vezes.',
    tips:['Programe um alarme para lembrar de fazer a pausa.','Aproveite para beber água durante a caminhada.','Se tiver escada disponível, ela aumenta bastante a intensidade.'],
    benefit:'Pausas ativas e rápidas ao longo do dia somam um gasto calórico real e reduzem os efeitos de ficar muito tempo sentado.' }
};

const QUIZ_QUESTIONS = [
  { question:'Qual sua faixa de idade?', options:[
      {label:'Menos de 25 anos', points:{social:1, dancarino:1}},
      {label:'25 a 44 anos', points:{tranquilo:1, pausa:1}},
      {label:'45 a 60 anos', points:{senior:2}},
      {label:'60 anos ou mais', points:{senior:3}}
  ]},
  { question:'O que mais te motiva a se mexer?', options:[
      {label:'Sair do sedentarismo, com calma', points:{tranquilo:2}},
      {label:'Ter mais saúde e disposição', points:{senior:2}},
      {label:'Me divertir enquanto me movimento', points:{dancarino:2}},
      {label:'Competir e me desafiar', points:{social:3}}
  ]},
  { question:'Qual tipo de atividade te atrai mais?', options:[
      {label:'Caminhar', points:{tranquilo:2}},
      {label:'Dançar', points:{dancarino:3}},
      {label:'Alongar e relaxar', points:{senior:1, pausa:1}},
      {label:'Desafios rápidos', points:{social:2}}
  ]},
  { question:'Quanto tempo você consegue dedicar por dia?', options:[
      {label:'5 minutos', points:{pausa:2}},
      {label:'10 minutos', points:{tranquilo:1}},
      {label:'15 a 20 minutos', points:{senior:1}},
      {label:'30 minutos ou mais', points:{social:1, dancarino:1}}
  ]},
  { question:'Quanto tempo você passa sentado(a) ou parado(a) por dia?', options:[
      {label:'Poucas horas', points:{tranquilo:1}},
      {label:'Muitas horas (trabalho ou estudo)', points:{pausa:3}}
  ]}
];

/* ---------------- App state ---------------- */

let state = {
  profile:null,
  log:[],
  currentExerciseId:null,
  quiz:{ step:-1, scores:{tranquilo:0,senior:0,social:0,dancarino:0,pausa:0} }
};

const $ = (sel,root=document)=>root.querySelector(sel);
const $$ = (sel,root=document)=>Array.from(root.querySelectorAll(sel));

function todayStr(){ return new Date().toISOString().slice(0,10); }

function setActiveView(id){
  $$('.view').forEach(v=>v.classList.remove('active'));
  $('#'+id).classList.add('active');
  window.scrollTo({top:0});
}
function setActiveNav(target){
  $$('.nav-btn').forEach(b=>b.classList.toggle('active', b.dataset.target===target));
}
function showToast(msg){
  const t=$('#toast'); t.textContent=msg; t.classList.add('show');
  clearTimeout(t._timer); t._timer=setTimeout(()=>t.classList.remove('show'),1800);
}
function greetingForNow(){
  const h=new Date().getHours();
  if(h<12) return 'Bom dia';
  if(h<18) return 'Boa tarde';
  return 'Boa noite';
}

/* ---------------- Home rendering ---------------- */

function renderHome(){
  if(!state.profile){
    document.body.removeAttribute('data-persona');
    $('#persona-chip').style.display='none';
    $('#redo-quiz-btn').style.display='none';
    $('#home-eyebrow').textContent='Bem-vindo';
    $('#home-h1').textContent='Vamos descobrir o seu jeito de se mover';
    $('#home-sub').textContent='Responda 5 perguntas rápidas para personalizarmos suas recomendações, sem cobrança e no seu ritmo.';
    $('#home-main').style.display='none';
    $('#home-empty').innerHTML = `
      <div class="empty-cta">
        <p style="font-family:'Plus Jakarta Sans',sans-serif;font-weight:700;font-size:17px;margin:0 0 6px;">Ainda não te conhecemos por aqui</p>
        <p style="font-size:13.5px;color:var(--ink-soft);margin:0;max-width:420px;">Faça a personalização para receber sugestões de movimento pensadas para o seu perfil.</p>
        <button id="start-quiz-btn">Começar personalização</button>
      </div>`;
    $('#start-quiz-btn').addEventListener('click', openQuiz);
    return;
  }

  $('#home-empty').innerHTML='';
  $('#home-main').style.display='block';

  const persona = PERSONAS[state.profile.persona];
  document.body.setAttribute('data-persona', state.profile.persona);

  $('#persona-chip').style.display='inline-flex';
  $('#persona-chip').innerHTML = `${iconSvg(persona.icon,14)} ${persona.label}`;
  $('#redo-quiz-btn').style.display='inline';

  $('#home-eyebrow').textContent = greetingForNow();
  $('#home-h1').textContent = persona.tagline;
  $('#home-sub').textContent = 'Aqui estão os movimentos pensados para o seu perfil hoje.';

  const activeDays = countActiveDaysThisWeek();
  const streak = computeStreak();
  const totalDone = state.log.length;

  $('#trail-count').textContent = `${activeDays}/7 dias`;
  $('#trail-svg-holder').innerHTML = buildWeekTrailSVG();

  $('#stats-card').innerHTML = `
    <div>
      <div class="stat-row"><span class="stat-num">${streak}</span></div>
      <p class="stat-label">dias seguidos de movimento</p>
    </div>
    <div class="stat-divider"></div>
    <div>
      <div class="stat-row"><span class="stat-num">${totalDone}</span></div>
      <p class="stat-label">atividades concluídas no total</p>
    </div>`;

  $('#mobile-stats').innerHTML = `
    <div class="chip"><b>${streak}</b> dias seguidos</div>
    <div class="chip"><b>${totalDone}</b> atividades no total</div>`;

  const cardsHtml = persona.exercises.map(id=>{
    const ex = EXERCISES[id];
    const doneToday = state.log.some(l=>l.exerciseId===id && l.date===todayStr());
    return `
      <button class="activity-card" data-ex="${id}">
        <div class="activity-top">
          <div class="activity-icon">${iconSvg(ex.icon,21)}</div>
          ${doneToday?'<span class="done-badge">feito hoje</span>':''}
        </div>
        <div>
          <p class="activity-title">${ex.title}</p>
          <p class="activity-desc">${ex.short}</p>
        </div>
        <div class="activity-bottom">
          <span class="activity-duration">${ex.duration} · ${ex.tag}</span>
          ${doneToday?'':'<span class="activity-go">&#8594;</span>'}
        </div>
      </button>`;
  }).join('');
  $('#activities-grid').innerHTML = cardsHtml;
  $$('.activity-card', $('#activities-grid')).forEach(btn=>{
    btn.addEventListener('click', ()=>openExercise(btn.dataset.ex));
  });
}

function countActiveDaysThisWeek(){
  const today=new Date();
  const dayOfWeek=(today.getDay()+6)%7;
  const monday=new Date(today); monday.setDate(today.getDate()-dayOfWeek);
  const days=new Set();
  for(let i=0;i<7;i++){
    const d=new Date(monday); d.setDate(monday.getDate()+i);
    const ds=d.toISOString().slice(0,10);
    if(state.log.some(l=>l.date===ds)) days.add(ds);
  }
  return days.size;
}

function computeStreak(){
  const doneDates = new Set(state.log.map(l=>l.date));
  let streak=0;
  let cursor=new Date();
  
  if(!doneDates.has(todayStr())){
    cursor.setDate(cursor.getDate()-1);
  }
  while(true){
    const ds=cursor.toISOString().slice(0,10);
    if(doneDates.has(ds)){ streak++; cursor.setDate(cursor.getDate()-1); }
    else break;
  }
  return streak;
}

function buildWeekTrailSVG(){
  const labels=['S','T','Q','Q','S','S','D'];
  const today=new Date();
  const dayOfWeek=(today.getDay()+6)%7;
  const monday=new Date(today); monday.setDate(today.getDate()-dayOfWeek);

  const w=520, h=104;
  const padX=30;
  const n=7;
  const stepX=(w-padX*2)/(n-1);
  const baseY=56;
  const amp=20;

  let points=[]; let nodes=''; 
  for(let i=0;i<n;i++){
    const x=padX+stepX*i;
    const y=baseY+(i%2===0?-amp/2:amp/2);
    points.push([x,y]);

    const d=new Date(monday); d.setDate(monday.getDate()+i);
    const ds=d.toISOString().slice(0,10);
    const isDone=state.log.some(l=>l.date===ds);
    const isToday=ds===todayStr();

    const fill=isDone?'var(--accent)':'var(--surface)';
    const stroke=isDone?'var(--accent)':'var(--line)';
    const r=isToday?10:7.5;

    nodes+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
    if(isToday){
      nodes+=`<circle cx="${x}" cy="${y}" r="${r+5}" fill="none" stroke="var(--accent)" stroke-width="1.4" opacity="0.5"/>`;
    }
    nodes+=`<text x="${x}" y="${h-8}" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="11.5" fill="${isToday?'var(--accent-deep)':'var(--ink-faint)'}" font-weight="${isToday?700:500}">${labels[i]}</text>`;
  }
  const pathD=points.map((p,i)=>(i===0?'M':'L')+p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');

  return `<svg class="trail-svg" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <path d="${pathD}" fill="none" stroke="var(--line)" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round"/>
    ${nodes}
  </svg>`;
}

/* ---------------- Exercise detail ---------------- */

function openExercise(id){
  state.currentExerciseId=id;
  const ex=EXERCISES[id];
  $('#ex-icon').innerHTML = iconSvg(ex.icon,28);
  $('#ex-title').textContent = ex.title;
  $('#ex-meta').innerHTML = `<span>${ex.duration}</span><span>${ex.tag}</span>`;
  $('#ex-body').innerHTML = `
    <h3>Descrição</h3><p>${ex.full}</p>
    <h3>O que fazer</h3><ul>${ex.tips.map(t=>`<li>${t}</li>`).join('')}</ul>
    <h3>Por que faz bem</h3><p>${ex.benefit}</p>`;
  refreshCompleteButton();
  setActiveView('view-exercise');
}
function refreshCompleteButton(){
  const id=state.currentExerciseId;
  const doneToday = state.log.some(l=>l.exerciseId===id && l.date===todayStr());
  const btn=$('#complete-btn');
  btn.classList.toggle('is-done', doneToday);
  btn.textContent = doneToday ? '✓ Feito hoje' : 'Marcar como feito';
}
async function markExerciseComplete(){
  const id=state.currentExerciseId;
  const already = state.log.some(l=>l.exerciseId===id && l.date===todayStr());
  if(already){ showToast('Você já marcou isso hoje 🌿'); return; }
  state.log.push({date:todayStr(), exerciseId:id, persona: state.profile?state.profile.persona:null});
  await dbSet(STORAGE_KEYS.log, state.log);
  refreshCompleteButton();
  showToast('Atividade concluída! 🎉');
}

/* ---------------- Quiz flow ---------------- */

function openQuiz(){
  state.quiz={ step:-1, scores:{tranquilo:0,senior:0,social:0,dancarino:0,pausa:0} };
  document.body.appendChild(buildOverlay());
  renderQuiz();
}
function buildOverlay(){
  const existing=$('#quiz-overlay'); if(existing) existing.remove();
  const overlay=document.createElement('div');
  overlay.className='modal-overlay'; overlay.id='quiz-overlay';
  overlay.innerHTML=`<div class="modal-card" id="quiz-card"></div>`;
  return overlay;
}
function closeQuiz(){
  const overlay=$('#quiz-overlay'); if(overlay) overlay.remove();
}
function renderQuiz(){
  const card=$('#quiz-card'); if(!card) return;

  if(state.quiz.step===-1){
    card.innerHTML=`
      <div class="modal-top"><button class="modal-close" id="quiz-x">&#10005;</button></div>
      <div class="quiz-intro">
        <div class="i-icon">${iconSvg('activity',32)}</div>
        <h2>Vamos te conhecer melhor</h2>
        <p>5 perguntas rápidas para montar suas recomendações de movimento, do seu jeito, sem cobrança.</p>
        <button class="quiz-start-btn" id="quiz-start">Começar</button>
      </div>`;
    $('#quiz-x').addEventListener('click', closeQuiz);
    $('#quiz-start').addEventListener('click', ()=>{ state.quiz.step=0; renderQuiz(); });
    return;
  }

  if(state.quiz.step<QUIZ_QUESTIONS.length){
    const q=QUIZ_QUESTIONS[state.quiz.step];
    const dots=QUIZ_QUESTIONS.map((_,i)=>`<span class="${i<=state.quiz.step?'filled':''}"></span>`).join('');
    card.innerHTML=`
      <div class="modal-top"><button class="modal-close" id="quiz-x">&#10005;</button></div>
      <div class="progress-dots">${dots}</div>
      <p class="quiz-eyebrow">Pergunta ${state.quiz.step+1} de ${QUIZ_QUESTIONS.length}</p>
      <p class="quiz-question">${q.question}</p>
      <div class="quiz-options">
        ${q.options.map((o,i)=>`<button class="quiz-option" data-i="${i}">${o.label}</button>`).join('')}
      </div>`;
    $('#quiz-x').addEventListener('click', closeQuiz);
    $$('.quiz-option', card).forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const opt=q.options[parseInt(btn.dataset.i)];
        Object.keys(opt.points).forEach(k=> state.quiz.scores[k]+=opt.points[k]);
        state.quiz.step+=1;
        renderQuiz();
      });
    });
    return;
  }

  const scores=state.quiz.scores;
  const order=['pausa','tranquilo','senior','dancarino','social'];
  let best=order[0];
  order.forEach(k=>{ if(scores[k]>scores[best]) best=k; });
  const persona=PERSONAS[best];

  card.innerHTML=`
    <div class="modal-top"><span></span></div>
    <div class="quiz-result">
      <div class="r-icon">${iconSvg(persona.icon,32)}</div>
      <h2>Você é ${persona.label}</h2>
      <p>${persona.tagline}<br>A partir de agora sua home vai mostrar movimentos pensados para esse perfil.</p>
      <button class="quiz-continue-btn" id="quiz-finish">Ir para minha home</button>
    </div>`;
  $('#quiz-finish').addEventListener('click', ()=>{
    finalizeProfile(best);
    closeQuiz();
  });
}
async function finalizeProfile(personaKey){
  state.profile={ persona:personaKey, completedAt:new Date().toISOString() };
  await dbSet(STORAGE_KEYS.profile, state.profile);
  renderHome();
}

/* ---------------- Nav wiring ---------------- */

function goTo(target){
  if(target==='home'){ setActiveView('view-home'); renderHome(); }
  else if(target==='community'){ setActiveView('view-community'); }
  setActiveNav(target);
}
$$('.nav-btn').forEach(btn=> btn.addEventListener('click', ()=>goTo(btn.dataset.target)));
$('#ex-back-btn').addEventListener('click', ()=>goTo('home'));
$('#complete-btn').addEventListener('click', markExerciseComplete);
$('#redo-quiz-btn').addEventListener('click', openQuiz);

/* ---------------- Init ---------------- */

async function init(){
  const profile=await dbGet(STORAGE_KEYS.profile);
  const log=await dbGet(STORAGE_KEYS.log);
  state.profile=profile;
  state.log=Array.isArray(log)?log:[];
  renderHome();
  if(!state.profile){ setTimeout(()=>openQuiz(), 450); }
}
init();
