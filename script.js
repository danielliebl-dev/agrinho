
/* ==========================================================
   CULTIVE JUNTO - EXPANSÃO DE CONTEÚDO
   Cole este bloco no FINAL do script.js original.
   Não substitui as funções e os dados anteriores.
========================================================== */

/* 1. GUIAS MAIS DETALHADOS PARA AS CULTURAS */

const guiasAvancados = {
  milho: {
    plantio: "Escolha sementes de boa procedência e uma cultivar adaptada à região. Prepare o solo sem deixá-lo excessivamente pulverizado. A profundidade e o espaçamento dependem do tipo de semente, do solo e do objetivo da produção.",
    etapas: "No início, a planta precisa se estabelecer sem competição com plantas espontâneas. Durante o crescimento, acompanhe o desenvolvimento das folhas e do colmo. A floração e a formação dos grãos são fases importantes para a disponibilidade de água.",
    manejo: "Observe o aparecimento de lagartas, manchas nas folhas e plantas com desenvolvimento irregular. Faça o controle de plantas espontâneas principalmente no início do ciclo. Evite repetir milho continuamente na mesma área sem planejamento de rotação.",
    problemas: "A falta de água em fases importantes pode reduzir a formação de espigas. Encharcamento, compactação e deficiência nutricional também prejudicam o desenvolvimento.",
    consorcio: "Pode ser combinado com feijão e abóbora em sistemas planejados. O milho pode servir de suporte para feijões trepadores, mas o arranjo precisa evitar competição por luz, água e nutrientes."
  },

  feijao: {
    plantio: "Utilize sementes sadias e escolha variedades adequadas à época. O solo deve estar bem preparado, com boa drenagem e sem compactação. O plantio pode ser feito em linhas ou pequenas áreas de horta.",
    etapas: "Acompanhe a emergência das plantas e mantenha o canteiro livre de competição. Na floração e formação das vagens, a disponibilidade regular de água é especialmente importante.",
    manejo: "Evite molhar excessivamente as folhas. Observe manchas, amarelecimento, insetos e deformações. Faça rotação com culturas de outras famílias e não utilize sementes de plantas doentes.",
    problemas: "Excesso de umidade favorece doenças. Calor intenso, falta de água e competição com plantas espontâneas também podem prejudicar a produção.",
    consorcio: "Pode ser cultivado com milho e abóbora em sistemas tradicionais. Em pequenas hortas, avalie o porte da variedade e o espaço disponível."
  },

  abobora: {
    plantio: "Escolha um local com bastante sol e espaço para o desenvolvimento das ramas. Prepare covas ou canteiros com solo fértil, matéria orgânica bem curtida e boa drenagem.",
    etapas: "Depois da emergência, acompanhe o crescimento das ramas. Na floração, a presença de polinizadores é importante para a formação dos frutos. Evite que as ramas cubram completamente as culturas vizinhas.",
    manejo: "Mantenha umidade regular, principalmente no estabelecimento e na formação dos frutos. Observe folhas com manchas, pó branco e sinais de insetos. Evite excesso de água sobre a folhagem.",
    problemas: "Pouca polinização pode resultar em frutos que não se desenvolvem. Umidade excessiva e falta de ventilação favorecem doenças.",
    consorcio: "Pode ocupar a parte baixa de sistemas com milho e feijão, mas suas ramas precisam de espaço. Em hortas pequenas, pode competir com alface e outras culturas de porte baixo."
  },

  cenoura: {
    plantio: "A cenoura é normalmente semeada diretamente no canteiro. O solo deve ser profundo, solto e sem pedras ou torrões grandes. Evite esterco fresco, que pode prejudicar o formato das raízes.",
    etapas: "A germinação exige umidade constante. Quando as plantas estiverem estabelecidas, faça o desbaste para que cada raiz tenha espaço para crescer.",
    manejo: "Retire plantas espontâneas com cuidado para não danificar as raízes. Irrigue de maneira uniforme e evite grandes oscilações entre períodos secos e muito úmidos.",
    problemas: "Solo compactado, pedras, excesso de adubo nitrogenado e falta de espaço podem causar raízes deformadas ou pequenas.",
    consorcio: "Pode compartilhar canteiro com alface, rabanete e cebola, desde que haja espaço. O rabanete tem ciclo curto e pode ser colhido antes de a cenoura ocupar todo o espaço."
  },

  alface: {
    plantio: "Pode ser cultivada por sementes ou mudas. Escolha variedades adequadas à estação, pois algumas toleram melhor o calor e outras se desenvolvem melhor no frio.",
    etapas: "Após o transplante, mantenha o solo úmido para favorecer o enraizamento. A planta precisa de luminosidade, mas em períodos muito quentes pode se beneficiar de proteção parcial contra o sol mais forte.",
    manejo: "Irrigue regularmente, preferencialmente junto ao solo. Observe lesmas, pulgões e folhas com manchas. Retire folhas muito danificadas e mantenha o canteiro ventilado.",
    problemas: "Calor excessivo pode provocar florescimento precoce. Falta de água prejudica a qualidade das folhas e encharcamento favorece doenças.",
    consorcio: "É uma das culturas mais versáteis para canteiros diversificados. Pode ser combinada com cenoura, rabanete, beterraba, cebola e cebolinha, respeitando o espaço de cada espécie."
  },

  tomate: {
    plantio: "Utilize mudas vigorosas e escolha local com boa luminosidade. Prepare o solo com matéria orgânica bem curtida e boa drenagem. O tutoramento deve ser planejado desde o início.",
    etapas: "Após o transplante, acompanhe o crescimento e conduza a planta conforme o tipo de tomate. Durante a floração e frutificação, mantenha a irrigação regular.",
    manejo: "Evite molhar as folhas durante a irrigação. Faça inspeções frequentes para observar manchas, insetos e alterações nos frutos. Mantenha boa circulação de ar entre as plantas.",
    problemas: "Umidade elevada e pouca ventilação favorecem doenças. Oscilações de água podem provocar problemas na qualidade dos frutos.",
    consorcio: "Pode ser cultivado com manjericão e, no início do ciclo, com alface. Essas combinações não garantem controle de pragas. O tomate precisa de espaço e luminosidade."
  },

  pepino: {
    plantio: "Escolha um local ensolarado e solo fértil, leve e bem drenado. Pode ser semeado diretamente ou implantado por mudas, conforme o sistema escolhido.",
    etapas: "O crescimento é rápido em condições favoráveis. Se utilizar tutoramento, instale a estrutura antes que as ramas fiquem grandes. A floração e a frutificação exigem água regular.",
    manejo: "Mantenha a área ventilada e observe o aparecimento de manchas e pó branco nas folhas. Colha os frutos regularmente para manter a produção.",
    problemas: "Geadas prejudicam a cultura. Falta de água, encharcamento e doenças foliares podem comprometer o desenvolvimento.",
    consorcio: "Pode compartilhar espaço com alface no início do ciclo. Quando as ramas crescerem, precisam de estrutura e espaço para não sombrear as demais plantas."
  },

  cebola: {
    plantio: "A escolha da cultivar é muito importante, pois a formação do bulbo depende da adaptação ao clima e ao comprimento do dia. O solo deve ser leve e bem drenado.",
    etapas: "Durante o crescimento das folhas, mantenha a umidade regular. A formação e a maturação do bulbo exigem atenção ao manejo da água.",
    manejo: "Controle plantas espontâneas, pois a cebola tem crescimento inicial relativamente lento. Evite excesso de nitrogênio no final do ciclo.",
    problemas: "Encharcamento favorece doenças e pode prejudicar a conservação dos bulbos. Cultivar inadequada à região pode não formar bulbos satisfatórios.",
    consorcio: "Pode ser combinada com cenoura, alface e algumas folhosas. Organize as linhas para que nenhuma espécie impeça a luminosidade e o desenvolvimento da outra."
  },

  alho: {
    plantio: "Utilize bulbilhos de boa procedência e cultivares adaptadas à região. O solo precisa ser bem drenado e livre de compactação.",
    etapas: "O desenvolvimento das folhas ocorre antes da formação completa dos bulbos. A cultura possui exigências específicas de frio e fotoperíodo, que variam conforme a cultivar.",
    manejo: "Mantenha o canteiro sem competição e observe sinais de doenças. A irrigação deve ser ajustada ao estágio da cultura, evitando excesso próximo à maturação.",
    problemas: "Umidade excessiva pode favorecer doenças e prejudicar a conservação. Material de plantio inadequado também pode comprometer a produção.",
    consorcio: "Pode ser organizado em canteiros diversificados com alface e cenoura, desde que o espaçamento e a época sejam compatíveis."
  },

  morango: {
    plantio: "Escolha mudas sadias e cultivares adaptadas à região. Canteiros elevados podem facilitar a drenagem e o manejo. A cobertura do solo ajuda a manter os frutos limpos.",
    etapas: "Após o estabelecimento, acompanhe o crescimento das folhas, flores e frutos. A irrigação regular é importante, preferencialmente sem molhar excessivamente a parte aérea.",
    manejo: "Retire frutos deteriorados, mantenha a área limpa e observe ácaros, lesmas e doenças. Evite deixar frutos em contato direto com solo úmido.",
    problemas: "Excesso de umidade, pouca ventilação e mudas contaminadas favorecem problemas fitossanitários.",
    consorcio: "Pode compartilhar a área com alface em arranjos planejados, mas evite adensamento. O morangueiro precisa de espaço para ventilação e colheita."
  },

  couve: {
    plantio: "Pode ser implantada por mudas. Escolha local com boa luminosidade e solo fértil, rico em matéria orgânica e bem drenado.",
    etapas: "Após o transplante, mantenha umidade regular. A colheita pode ser feita gradualmente, retirando as folhas externas e preservando o centro de crescimento.",
    manejo: "Observe regularmente o verso das folhas, onde podem aparecer lagartas e pulgões. Retire folhas muito velhas ou doentes e faça rotação de culturas.",
    problemas: "Lagartas, pulgões, doenças foliares e falta de água podem prejudicar a produção.",
    consorcio: "Pode ser organizada com cebola, alface e cebolinha, desde que não haja competição excessiva. Evite repetir brássicas no mesmo local por vários ciclos."
  },

  brocolis: {
    plantio: "Utilize mudas vigorosas e escolha cultivar adequada à estação. O brócolis prefere temperaturas amenas e solo fértil, profundo e bem drenado.",
    etapas: "Depois do transplante, mantenha umidade regular. A formação da cabeça exige boas condições de nutrição, água e temperatura.",
    manejo: "Monitore lagartas e pulgões. Faça inspeções frequentes nas folhas e mantenha o canteiro limpo.",
    problemas: "Calor inadequado à cultivar pode prejudicar a formação da cabeça. Falta de água e deficiência nutricional também afetam a qualidade.",
    consorcio: "Pode compartilhar canteiro com alface e cebola quando o espaçamento permitir. Não plante repetidamente com repolho e couve no mesmo local."
  },

  ervilha: {
    plantio: "Prefere períodos frescos. Semeie em solo bem drenado e escolha variedade de porte baixo ou trepador conforme o espaço disponível.",
    etapas: "Acompanhe a germinação e instale suportes para variedades trepadoras. Mantenha umidade regular durante a floração e formação das vagens.",
    manejo: "Evite encharcamento e excesso de calor. Observe manchas nas folhas e mantenha boa ventilação.",
    problemas: "Temperaturas elevadas podem reduzir a produção. Solo encharcado prejudica as raízes.",
    consorcio: "Pode ser combinada com cenoura e rabanete em canteiros de estação fresca. Planeje a disposição para que o suporte não sombreie outras culturas."
  },

  "aveia-preta": {
    plantio: "É uma opção de cobertura de inverno bastante utilizada no Sul. A semeadura deve considerar a época, a finalidade e as condições da área.",
    etapas: "Após a emergência, acompanhe o fechamento da cobertura. O crescimento depende da umidade, da fertilidade e da temperatura.",
    manejo: "Defina se o objetivo é palhada, pastejo ou cobertura para plantio direto. O manejo precisa ocorrer antes que a planta produza sementes, conforme o objetivo.",
    problemas: "Semeadura fora da época e manejo inadequado podem reduzir a cobertura ou dificultar a implantação da cultura seguinte.",
    consorcio: "Pode ser misturada com ervilhaca e nabo-forrageiro. A proporção entre espécies deve considerar o objetivo da cobertura e a cultura que virá depois."
  },

  ervilhaca: {
    plantio: "Escolha sementes de boa qualidade e faça a implantação em época adequada ao inverno da região. A cultura prefere solo corrigido e bem drenado.",
    etapas: "Acompanhe o estabelecimento e a formação da cobertura. A fixação biológica de nitrogênio depende da nodulação e das condições do solo.",
    manejo: "Pode ser consorciada com gramíneas de inverno. Planeje o manejo antes da cultura seguinte e evite deixar a espécie produzir sementes quando isso não for desejado.",
    problemas: "Solo muito ácido, baixa fertilidade e encharcamento podem prejudicar a nodulação e o crescimento.",
    consorcio: "A combinação com aveia-preta diversifica a cobertura. A ervilhaca contribui como leguminosa, enquanto a aveia forma palhada."
  }
};


/* 2. ADICIONAR AS ORIENTAÇÕES ÀS FICHAS EXISTENTES */

const abrirFichaOriginal = openCrop;

openCrop = function(id) {
  const c = crops.find(x => x.id === id);
  if (!c) return;

  activeModalCrop = c;

  const guia = guiasAvancados[id] || {
    plantio: "Escolha sementes ou mudas de boa procedência e observe as recomendações específicas da variedade.",
    etapas: "Acompanhe o desenvolvimento desde a emergência até a colheita, observando mudanças nas folhas e no crescimento.",
    manejo: "Mantenha o solo em boas condições, controle plantas espontâneas e faça inspeções frequentes.",
    problemas: "Observe alterações na coloração, manchas, insetos e desenvolvimento irregular. Identificar o problema cedo facilita o manejo.",
    consorcio: "Planeje as combinações considerando porte, ciclo, luminosidade, água e espaço disponível."
  };

  $("#modalContent").innerHTML = `
    <span class="eyebrow">${c.category}</span>
    <h2 id="modalTitle">${c.emoji} ${c.name}</h2>

    <div class="modal-meta">
      ${c.seasons.map(s => `<span class="tag">${s}</span>`).join("")}
      ${c.scales.map(s => `<span class="tag">${s}</span>`).join("")}
    </div>

    <h3>Conhecendo a cultura</h3>
    <p>${c.climate}</p>

    <h3>Solo e preparo da área</h3>
    <p>${c.soil}</p>

    <h3>Como fazer o plantio</h3>
    <p>${guia.plantio}</p>

    <h3>Etapas de desenvolvimento</h3>
    <p>${guia.etapas}</p>

    <h3>Água e irrigação</h3>
    <p>${c.water}</p>

    <h3>Cuidados durante o cultivo</h3>
    <p>${c.care}</p>
    <p>${guia.manejo}</p>

    <h3>Problemas que merecem atenção</h3>
    <p>${guia.problemas}</p>

    <h3>Colheita</h3>
    <p>${c.harvest}</p>

    <h3>Consórcios e combinações</h3>
    <p>${c.companions.length ? c.companions.join(" • ") : "Não há combinação específica cadastrada nesta ficha."}</p>
    <p>${guia.consorcio}</p>

    <div class="notice">${c.notes}</div>

    <div class="notice">
      <strong>Importante:</strong> as orientações são educativas. Cultivar, clima, análise do solo, época de plantio e manejo local podem mudar as recomendações.
    </div>

    <button class="btn btn-primary full" id="modalFavorite">
      ${saved.has(c.id) ? "♥ Remover dos salvos" : "♡ Salvar esta cultura"}
    </button>
  `;

  $("#cropModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
};


/* 3. NOVOS CONSÓRCIOS DE CULTURAS */

consortia.push(

{
  title: "Cenoura + cebola",
  emoji: ["🥕","🧅"],
  type: "Horta diversificada",
  description: "Duas culturas de raízes e bulbos que podem ocupar linhas próximas em um canteiro bem organizado.",
  points: [
    "As duas culturas podem ser organizadas em linhas separadas.",
    "A cenoura precisa de solo solto e profundo.",
    "A cebola possui crescimento inicial lento e exige controle de plantas espontâneas."
  ],
  care: "Mantenha distância suficiente entre as linhas. Não considere que uma espécie elimina automaticamente as pragas da outra. Faça irrigação uniforme e acompanhe o desenvolvimento das raízes e dos bulbos."
},

{
  title: "Alface + cebolinha",
  emoji: ["🥬","🌱"],
  type: "Horta doméstica",
  description: "Uma combinação interessante para canteiros pequenos e hortas próximas à cozinha.",
  points: [
    "A alface ocupa espaço com suas folhas.",
    "A cebolinha cresce em touceiras e permite cortes sucessivos.",
    "As duas podem ser colhidas em momentos diferentes."
  ],
  care: "Evite plantar as touceiras muito próximas da alface. Mantenha umidade regular e luminosidade suficiente para ambas."
},

{
  title: "Beterraba + alface",
  emoji: ["🫜","🥬"],
  type: "Canteiro diversificado",
  description: "Combinação possível entre uma cultura de raiz e outra de folhas.",
  points: [
    "A alface pode ser colhida antes de ocupar todo o espaço.",
    "A beterraba precisa de espaço para formar a raiz.",
    "O plantio escalonado ajuda a distribuir as colheitas."
  ],
  care: "Faça o desbaste da beterraba e mantenha distância entre as plantas. Evite adensamento e competição por água."
},

{
  title: "Pepino + alface",
  emoji: ["🥒","🥬"],
  type: "Consórcio temporário",
  description: "A alface pode aproveitar o espaço enquanto o pepino ainda está em fase inicial.",
  points: [
    "A alface possui ciclo relativamente curto.",
    "O pepino desenvolve ramas e pode ocupar bastante espaço.",
    "A colheita antecipada da alface reduz a competição."
  ],
  care: "Essa combinação funciona melhor quando planejada como temporária. Quando o pepino crescer, evite que suas folhas cubram as alfaces."
},

{
  title: "Couve + cebolinha",
  emoji: ["🥬","🌱"],
  type: "Horta diversificada",
  description: "Uma combinação para aproveitar o espaço entre plantas de couve e temperos.",
  points: [
    "A couve possui porte maior e colheita gradual.",
    "A cebolinha pode ocupar espaços menores.",
    "As culturas têm formas diferentes de crescimento."
  ],
  care: "Reserve espaço para a copa da couve. Faça inspeções nas folhas e não confie na cebolinha como único método de controle de insetos."
},

{
  title: "Rúcula + rabanete",
  emoji: ["🥗","🔴"],
  type: "Canteiro de ciclo curto",
  description: "Duas culturas de crescimento relativamente rápido, interessantes para organizar colheitas escalonadas.",
  points: [
    "A rúcula pode ser colhida jovem.",
    "O rabanete pode ser retirado em pouco tempo, conforme a variedade.",
    "As duas aproveitam canteiros de estação fresca."
  ],
  care: "Semeie com espaço adequado e mantenha umidade constante. Não atrase demais a colheita do rabanete."
},

{
  title: "Brócolis + alface",
  emoji: ["🥦","🥬"],
  type: "Consórcio temporário",
  description: "A alface pode ocupar parte do canteiro enquanto o brócolis ainda está em desenvolvimento.",
  points: [
    "A alface pode ser colhida antes de o brócolis atingir maior porte.",
    "O brócolis precisa de espaço para formar sua cabeça.",
    "O plantio escalonado ajuda no aproveitamento da área."
  ],
  care: "Evite que a alface fique sombreada pelo brócolis. Use cultivares adequadas à época e monitore lagartas."
},

{
  title: "Tomate + alface",
  emoji: ["🍅","🥬"],
  type: "Consórcio temporário",
  description: "A alface pode aproveitar o espaço entre tomateiros no início do desenvolvimento.",
  points: [
    "A alface tem ciclo mais curto.",
    "O tomate precisa de tutoramento e espaço.",
    "A alface pode ser retirada antes de o tomateiro fechar o espaço."
  ],
  care: "Não mantenha alfaces espremidas sob tomateiros adultos. Garanta ventilação, luminosidade e irrigação adequada."
},

{
  title: "Feijão-vagem + cenoura",
  emoji: ["🫛","🥕"],
  type: "Horta diversificada",
  description: "Combinação possível entre uma leguminosa e uma cultura de raiz.",
  points: [
    "A cenoura ocupa o espaço de formação das raízes.",
    "O feijão-vagem pode ter porte baixo ou trepador.",
    "As culturas podem ser organizadas em linhas diferentes."
  ],
  care: "Escolha a variedade de feijão conforme o espaço. Se for trepadora, instale suporte e evite sombrear a cenoura."
},

{
  title: "Alho + alface",
  emoji: ["🧄","🥬"],
  type: "Canteiro diversificado",
  description: "Duas culturas que podem ser organizadas em linhas separadas, respeitando as épocas de plantio.",
  points: [
    "A alface permite colheita de folhas ou da planta inteira.",
    "O alho permanece mais tempo no canteiro.",
    "O planejamento das linhas facilita os tratos culturais."
  ],
  care: "Observe as exigências de temperatura e época do alho. Evite excesso de água e mantenha espaço para o desenvolvimento das duas culturas."
},

{
  title: "Couve-flor + alface",
  emoji: ["🥦","🥬"],
  type: "Consórcio temporário",
  description: "A alface pode ser utilizada no espaço disponível durante a fase inicial da couve-flor.",
  points: [
    "A alface pode ser colhida antes de a couve-flor ocupar todo o canteiro.",
    "A couve-flor precisa de espaço para formar a cabeça.",
    "O plantio temporário permite aproveitar melhor a área."
  ],
  care: "Use cultivares adequadas ao clima. Evite adensamento e mantenha boa circulação de ar."
},

{
  title: "Abobrinha + alface",
  emoji: ["🥒","🥬"],
  type: "Consórcio temporário",
  description: "A alface pode ser cultivada no início do ciclo da abobrinha, antes da expansão das folhas.",
  points: [
    "A alface possui ciclo mais curto.",
    "A abobrinha precisa de espaço para suas folhas e frutos.",
    "A retirada da alface reduz a competição posterior."
  ],
  care: "Não plante alface onde as folhas da abobrinha irão cobri-la por muito tempo. Reserve espaço para circulação e colheita."
},

{
  title: "Ervilha + rabanete",
  emoji: ["🫛","🔴"],
  type: "Horta de clima fresco",
  description: "Duas culturas que podem ser utilizadas em canteiros de outono e inverno, conforme a região.",
  points: [
    "A ervilha prefere temperaturas frescas.",
    "O rabanete apresenta ciclo geralmente curto.",
    "O rabanete pode ser colhido antes de a ervilha ocupar mais espaço."
  ],
  care: "Planeje a posição dos suportes da ervilha. Mantenha o solo drenado e evite excesso de umidade."
},

{
  title: "Cebola + alface + cenoura",
  emoji: ["🧅","🥬","🥕"],
  type: "Consórcio de três culturas",
  description: "Uma proposta de organização de canteiro com espécies de partes colhidas e ciclos diferentes.",
  points: [
    "A alface permite colheita antecipada.",
    "A cenoura precisa de solo solto para formar raízes.",
    "A cebola pode ocupar linhas próprias."
  ],
  care: "A combinação exige planejamento de espaçamento e época. Não misture as sementes sem organização: defina linhas e faça desbaste."
},

{
  title: "Morango + alface",
  emoji: ["🍓","🥬"],
  type: "Horta diversificada",
  description: "Uma possibilidade para aproveitar espaços próximos ao morangueiro, sem comprometer a ventilação.",
  points: [
    "A alface possui ciclo mais curto.",
    "O morango permanece por mais tempo na área.",
    "O plantio escalonado pode distribuir as colheitas."
  ],
  care: "Evite adensamento e excesso de umidade. Mantenha os frutos afastados do solo e preserve a circulação de ar."
},

{
  title: "Aveia-preta + ervilhaca + nabo-forrageiro",
  emoji: ["🌾","🌱","🌼"],
  type: "Cobertura de inverno diversificada",
  description: "Mistura de gramínea, leguminosa e espécie de cobertura utilizada em sistemas agrícolas planejados.",
  points: [
    "A aveia contribui para a formação de palhada.",
    "A ervilhaca pode fixar nitrogênio quando bem nodulada.",
    "O nabo-forrageiro apresenta sistema radicular diferente das outras espécies."
  ],
  care: "As proporções e a época de semeadura precisam ser ajustadas ao objetivo e à cultura seguinte. Planeje o manejo antes da produção de sementes."
},

{
  title: "Milho + feijão-vagem",
  emoji: ["🌽","🫛"],
  type: "Consórcio com leguminosa",
  description: "O milho pode servir como suporte para determinadas variedades trepadoras de feijão-vagem.",
  points: [
    "O milho apresenta crescimento vertical.",
    "O feijão-vagem pode utilizar suporte.",
    "A combinação diversifica a produção da área."
  ],
  care: "Nem toda variedade de milho ou feijão é adequada para esse arranjo. Observe o peso das ramas, o momento de plantio e a competição por luz e água."
},

{
  title: "Cenoura + rabanete + alface",
  emoji: ["🥕","🔴","🥬"],
  type: "Consórcio de ciclos diferentes",
  description: "Uma combinação para canteiros diversificados, com espécies que podem ser colhidas em momentos diferentes.",
  points: [
    "O rabanete pode ser colhido primeiro.",
    "A alface permite colheita antes de atingir grande porte.",
    "A cenoura permanece no canteiro até formar a raiz."
  ],
  care: "Faça o desbaste e mantenha o canteiro organizado. O sucesso depende do espaço disponível e da escolha das variedades."
}

);


/* 4. APRESENTAÇÃO MAIS COMPLETA NA ENTRADA DO SITE */

document.addEventListener("DOMContentLoaded", () => {

  const hero = document.querySelector(".hero-content");

  if (hero && !document.querySelector("#apresentacaoCultiveJunto")) {
    const apresentacao = document.createElement("div");

    apresentacao.id = "apresentacaoCultiveJunto";
    apresentacao.style.cssText = `
      margin-top: 28px;
      padding: 20px;
      border-radius: 16px;
      background: rgba(255,255,255,0.88);
      color: #245c3b;
      border: 1px solid rgba(36,92,59,0.15);
      max-width: 650px;
      line-height: 1.65;
    `;

    apresentacao.innerHTML = `
      <h3 style="margin:0 0 10px;">🌱 Conhecimento para cultivar melhor</h3>

      <p style="margin:0 0 12px;">
        O Cultive Junto é um guia educativo que reúne informações
        sobre diferentes culturas agrícolas, hortaliças, frutíferas,
        temperos e plantas utilizadas na cobertura do solo.
      </p>

      <p style="margin:0 0 12px;">
        Aqui você pode conhecer as necessidades de cada planta,
        aprender sobre preparo do solo, plantio, irrigação,
        desenvolvimento, cuidados, problemas comuns e colheita.
      </p>

      <p style="margin:0;">
        Também é possível explorar consórcios de culturas,
        entender como organizar uma horta diversificada e
        planejar atividades agrícolas conforme as estações do ano.
      </p>
    `;

    hero.appendChild(apresentacao);
  }

  // Atualiza a área de culturas e os consórcios com os dados ampliados.
  renderCrops();
  renderConsortia();

});
