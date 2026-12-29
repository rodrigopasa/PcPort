/**
 * The game, as distinct from the port.
 *
 * An entry carries two dates that mean different things: when the game
 * originally shipped, and when this port shipped. Separate records keep the two
 * from being conflated. Keyed by the catalog's `game` field; `scripts/enrich.ts`
 * fills cover art from IGDB over the top.
 *
 * Release dates and credits are established facts about well-known commercial
 * releases. Nothing here is invented to fill a gap — a game with no record
 * simply has none, and the page renders without it.
 */
export type GameMeta = {
  /** Original commercial release of the version the port is based on. */
  releasedAt: string
  developer: string
  publisher?: string
  genres: string[]
  igdbId?: number
  /**
   * A cover verified by hand, which outranks every fetched source.
   *
   * It replaces a bare `coverUrl` that no record ever used. The dimensions
   * are part of it because a cover with none makes the page reserve no space
   * and shift when the image arrives, and the attribution is part of it
   * because an image hotlinked from someone else's CDN deserves the same
   * credit the fetched ones get — the old shape silently dropped it.
   */
  cover?: { url: string; w: number; h: number; source?: string }
  summary: { pt: string; en: string }
}

export const GAMES: Record<string, GameMeta> = {
  'ocarina-of-time': {
    releasedAt: '1998-11-21',
    developer: 'Nintendo EAD',
    publisher: 'Nintendo',
    genres: ['Ação', 'Aventura'],
    summary: {
      pt: 'A aventura que estabeleceu a mira automática e o combate com espada em 3D. Link atravessa o tempo entre a infância e a vida adulta para deter Ganondorf.',
      en: 'The adventure that established lock-on targeting and 3D swordplay. Link crosses time between childhood and adulthood to stop Ganondorf.',
    },
  },
  'majoras-mask': {
    releasedAt: '2000-04-27',
    developer: 'Nintendo EAD',
    publisher: 'Nintendo',
    genres: ['Ação', 'Aventura'],
    summary: {
      pt: 'Link tem três dias para impedir que a lua caia sobre Termina, repetindo o ciclo quantas vezes for preciso. As máscaras de transformação são o centro do jogo.',
      en: 'Link has three days to stop the moon falling on Termina, repeating the cycle as often as needed. Transformation masks sit at the centre of the design.',
    },
  },
  'super-mario-64': {
    releasedAt: '1996-06-23',
    developer: 'Nintendo EAD',
    publisher: 'Nintendo',
    genres: ['Plataforma'],
    summary: {
      pt: 'O jogo que definiu como se move uma câmera e um personagem em três dimensões. Mario entra em quadros do castelo de Peach para recuperar as Estrelas de Poder.',
      en: 'The game that defined how a camera and a character move in three dimensions. Mario enters paintings in Peach\'s castle to recover the Power Stars.',
    },
  },
  'sonic-unleashed': {
    releasedAt: '2008-11-18',
    developer: 'Sonic Team',
    publisher: 'Sega',
    genres: ['Plataforma', 'Ação'],
    summary: {
      pt: 'Fases de dia em alta velocidade alternam com fases noturnas de combate corpo a corpo, movidas pelo Hedgehog Engine criado para o jogo.',
      en: 'High-speed daytime stages alternate with night-time brawling, driven by the Hedgehog Engine built for the game.',
    },
  },
  'jak-and-daxter': {
    releasedAt: '2001-12-03',
    developer: 'Naughty Dog',
    publisher: 'Sony Computer Entertainment',
    genres: ['Plataforma', 'Aventura'],
    summary: {
      pt: 'Jak e Daxter percorrem um mundo aberto contínuo, sem telas de carregamento entre as áreas — façanha técnica notável no PlayStation 2.',
      en: 'Jak and Daxter cross one continuous open world with no loading screens between areas — a notable technical feat on the PlayStation 2.',
    },
  },
  'goldeneye-007': {
    releasedAt: '1997-08-25',
    developer: 'Rare',
    publisher: 'Nintendo',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: 'O FPS que definiu o gênero no console, com missões baseadas no filme e um multiplayer em tela dividida que marcou uma geração inteira.',
      en: 'The shooter that defined the genre on console, with film-based missions and a split-screen multiplayer that marked an entire generation.',
    },
  },
  'banjo-tooie': {
    releasedAt: '2000-11-20',
    developer: 'Rare',
    publisher: 'Nintendo',
    genres: ['Plataforma', 'Coletáveis'],
    summary: {
      pt: 'Sequência de Banjo-Kazooie, com mundos maiores e interligados, movimentos novos e a possibilidade de separar a dupla.',
      en: 'The sequel to Banjo-Kazooie, with larger interconnected worlds, new moves and the ability to split the duo.',
    },
  },
  'pokemon-snap': {
    releasedAt: '1999-03-21',
    developer: 'HAL Laboratory',
    publisher: 'Nintendo',
    genres: ['Fotografia', 'Trilho'],
    summary: {
      pt: 'Em vez de capturar, você fotografa. Um trajeto sobre trilhos pela Ilha Pokémon em que a pontuação depende do enquadramento e do momento.',
      en: 'Instead of catching, you photograph. An on-rails route through Pokémon Island where your score depends on framing and timing.',
    },
  },
  'splinter-cell-double-agent': {
    releasedAt: '2006-10-17',
    developer: 'Ubisoft Shanghai',
    publisher: 'Ubisoft',
    genres: ['Furtividade', 'Ação'],
    summary: {
      pt: 'Sam Fisher se infiltra numa organização terrorista e precisa equilibrar a confiança dos dois lados — escolhas que mudam o desfecho.',
      en: 'Sam Fisher infiltrates a terrorist organisation and must balance the trust of both sides — choices that change the ending.',
    },
  },
  'condemned-2': {
    releasedAt: '2008-03-11',
    developer: 'Monolith Productions',
    publisher: 'Sega',
    genres: ['Terror', 'Ação em primeira pessoa'],
    summary: {
      pt: 'Terror em primeira pessoa com combate corpo a corpo pesado e investigação forense, seguindo Ethan Thomas em espiral de alcoolismo.',
      en: 'First-person horror with heavy melee combat and forensic investigation, following Ethan Thomas through a spiral of alcoholism.',
    },
  },
  'deadly-premonition': {
    releasedAt: '2010-02-23',
    developer: 'Access Games',
    publisher: 'Marvelous',
    genres: ['Terror', 'Mundo aberto'],
    summary: {
      pt: 'Investigação de assassinato em uma cidadezinha americana, num mundo aberto com rotina de personagens. Cultuado pelo tom peculiar.',
      en: 'A murder investigation in a small American town, in an open world with scheduled NPC routines. Celebrated for its peculiar tone.',
    },
  },
  ffta: {
    releasedAt: '2003-02-14',
    developer: 'Square',
    publisher: 'Square Enix',
    genres: ['RPG tático'],
    summary: {
      pt: 'Combate tático por turnos em grade isométrica, com sistema de classes e leis que restringem o que cada batalha permite.',
      en: 'Turn-based tactical combat on an isometric grid, with a job system and laws that restrict what each battle allows.',
    },
  },
  'kh-days': {
    releasedAt: '2009-05-30',
    developer: 'h.a.n.d.',
    publisher: 'Square Enix',
    genres: ['RPG de ação'],
    summary: {
      pt: 'Acompanha Roxas durante seus dias na Organização XIII, preenchendo a lacuna entre Kingdom Hearts e Kingdom Hearts II.',
      en: 'Follows Roxas through his days in Organization XIII, filling the gap between Kingdom Hearts and Kingdom Hearts II.',
    },
  },
  'dragons-crown': {
    releasedAt: '2018-02-06',
    developer: 'Vanillaware',
    publisher: 'Atlus',
    genres: ['Beat \'em up', 'RPG de ação'],
    summary: {
      pt: 'Beat \'em up em 2D desenhado à mão, com seis classes jogáveis e progressão de RPG. A versão Pro roda em 4K com trilha regravada.',
      en: 'A hand-painted 2D beat \'em up with six playable classes and RPG progression. The Pro version runs at 4K with a re-recorded score.',
    },
  },
  'god-of-war': {
    releasedAt: '2005-03-22',
    developer: 'Santa Monica Studio',
    publisher: 'Sony Computer Entertainment',
    genres: ['Ação', 'Hack and slash'],
    summary: {
      pt: 'Kratos serve aos deuses do Olimpo para se livrar das próprias memórias. O jogo que fundou a série, com combate em corrente e quebra-cabeças.',
      en: 'Kratos serves the gods of Olympus to be rid of his own memories. The game that founded the series, with chained blades and puzzles.',
    },
  },
  bloodborne: {
    releasedAt: '2015-03-24',
    developer: 'FromSoftware',
    publisher: 'Sony Computer Entertainment',
    genres: ['RPG de ação', 'Soulslike'],
    summary: {
      pt: 'Caçada noturna pela cidade gótica de Yharnam, tomada por uma praga que transforma gente em bestas. O combate troca o escudo pela esquiva.',
      en: 'A night-long hunt through the gothic city of Yharnam, overtaken by a plague that turns people into beasts. Combat trades the shield for dodging.',
    },
  },
  'def-jam-ffny': {
    releasedAt: '2004-09-20',
    developer: 'AKI Corporation',
    publisher: 'EA Games',
    genres: ['Luta'],
    summary: {
      pt: 'Luta com rappers licenciados em arenas onde o cenário faz parte do combate. Cultuado pelo sistema de agarrões herdado dos jogos de wrestling da AKI.',
      en: 'Fighting with licensed rappers in arenas where the environment is part of the fight. Celebrated for the grapple system inherited from AKI\'s wrestling games.',
    },
  },
  'halo-2': {
    releasedAt: '2004-11-09',
    developer: 'Bungie',
    publisher: 'Microsoft Game Studios',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: 'Alterna entre o Master Chief e o Arbiter, e levou o multiplayer online do Xbox ao seu auge com o Xbox Live.',
      en: 'Alternates between the Master Chief and the Arbiter, and took Xbox online multiplayer to its peak on Xbox Live.',
    },
  },
  'ninja-gaiden-black': {
    releasedAt: '2005-09-20',
    developer: 'Team Ninja',
    publisher: 'Tecmo',
    genres: ['Ação', 'Hack and slash'],
    summary: {
      pt: 'Versão definitiva do Ninja Gaiden de 2004, conhecida pela dificuldade e por um dos sistemas de combate mais precisos da sua geração.',
      en: 'The definitive version of the 2004 Ninja Gaiden, known for its difficulty and one of the most precise combat systems of its generation.',
    },
  },
  'ssx-tricky': {
    releasedAt: '2001-11-05',
    developer: 'EA Canada',
    publisher: 'EA Sports BIG',
    genres: ['Esporte', 'Arcade'],
    summary: {
      pt: 'Snowboard arcade com pistas exageradas e manobras Uber. Trilha e locução marcaram a identidade da série.',
      en: 'Arcade snowboarding with exaggerated courses and Uber tricks. Its soundtrack and commentary defined the series\' identity.',
    },
  },
  'the-darkness': {
    releasedAt: '2007-06-25',
    developer: 'Starbreeze Studios',
    publisher: '2K Games',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: 'Baseado na HQ, segue Jackie Estacado e o poder sombrio que o habita, com mecânicas ligadas à luz e à escuridão.',
      en: 'Based on the comic, it follows Jackie Estacado and the dark power inhabiting him, with mechanics tied to light and shadow.',
    },
  },
  'dead-rising-2-case-zero': {
    releasedAt: '2010-08-31',
    developer: 'Capcom Vancouver',
    publisher: 'Capcom',
    genres: ['Ação', 'Sobrevivência'],
    summary: {
      pt: 'Prólogo jogável de Dead Rising 2, ambientado em Still Creek, com armas combinadas e um limite de tempo apertado.',
      en: 'A playable prologue to Dead Rising 2, set in Still Creek, with combo weapons and a tight time limit.',
    },
  },
  'wwe-svr-2011': {
    releasedAt: '2010-10-26',
    developer: 'Yuke\'s',
    publisher: 'THQ',
    genres: ['Luta', 'Esporte'],
    summary: {
      pt: 'Último SmackDown vs. Raw antes da série virar WWE \'12, com modo Road to WrestleMania e criação de lutadores.',
      en: 'The last SmackDown vs. Raw before the series became WWE \'12, with Road to WrestleMania and a creation suite.',
    },
  },
  'spider-man-edge-of-time': {
    releasedAt: '2011-10-04',
    developer: 'Beenox',
    publisher: 'Activision',
    genres: ['Ação', 'Aventura'],
    summary: {
      pt: 'Dois Homens-Aranha em épocas diferentes agem em paralelo, com ações de um alterando o mundo do outro em tempo real.',
      en: 'Two Spider-Men in different eras act in parallel, with one\'s actions altering the other\'s world in real time.',
    },
  },
  'lotr-return-of-the-king': {
    releasedAt: '2003-11-05',
    developer: 'EA Redwood Shores',
    publisher: 'Electronic Arts',
    genres: ['Ação', 'Hack and slash'],
    summary: {
      pt: 'Combate em arena pelas batalhas do terceiro filme, com três caminhos de personagem e cooperativo local.',
      en: 'Arena combat through the third film\'s battles, with three character paths and local co-op.',
    },
  },
  'colin-mcrae-rally-2': {
    releasedAt: '2000-09-29',
    developer: 'Codemasters',
    publisher: 'Codemasters',
    genres: ['Corrida', 'Rali'],
    summary: {
      pt: 'Rali com física exigente e navegação por notas do copiloto, referência do gênero antes da série DiRT.',
      en: 'Rally with demanding physics and co-driver pace notes, a benchmark for the genre before the DiRT series.',
    },
  },
  'red-alert': {
    releasedAt: '1996-10-31',
    developer: 'Westwood Studios',
    publisher: 'Virgin Interactive',
    genres: ['Estratégia em tempo real'],
    summary: {
      pt: 'Estratégia em tempo real numa história alternativa em que Einstein apaga Hitler da linha do tempo e a União Soviética invade a Europa.',
      en: 'Real-time strategy in an alternate history where Einstein erases Hitler from the timeline and the Soviet Union invades Europe.',
    },
  },
  doaxbv: {
    releasedAt: '2003-01-23',
    developer: 'Team Ninja',
    publisher: 'Tecmo',
    genres: ['Esporte'],
    summary: {
      pt: 'Vôlei de praia com o elenco de Dead or Alive, além de minijogos e gestão de itens ao longo de duas semanas de férias.',
      en: 'Beach volleyball with the Dead or Alive cast, plus minigames and item management across a two-week holiday.',
    },
  },
  'celeste-64': {
    releasedAt: '2024-01-30',
    developer: 'Extremely OK Games',
    genres: ['Plataforma'],
    summary: {
      pt: 'Comemoração dos seis anos de Celeste: uma reinterpretação em três dimensões feita em menos de duas semanas pelos próprios criadores.',
      en: 'A sixth-anniversary celebration of Celeste: a three-dimensional reinterpretation built in under two weeks by its original creators.',
    },
  },
  'breath-of-the-wild': {
    releasedAt: '2017-03-03',
    developer: 'Nintendo EPD',
    publisher: 'Nintendo',
    genres: ['Ação', 'Aventura', 'Mundo aberto'],
    summary: {
      pt: 'Hyrule aberta desde o primeiro minuto, com física e química consistentes em vez de soluções roteirizadas: o jogo aceita qualquer caminho que as regras permitam.',
      en: 'Hyrule open from the first minute, with consistent physics and chemistry instead of scripted solutions: the game accepts any route its rules allow.',
    },
  },
  'wipeout-omega-collection': {
    releasedAt: '2017-06-06',
    developer: 'Clever Beans',
    publisher: 'Sony Interactive Entertainment',
    genres: ['Corrida', 'Futurista'],
    summary: {
      pt: 'Reúne WipEout HD, Fury e 2048 remasterizados a 1080p e 60 quadros, com suporte a 4K no PS4 Pro.',
      en: 'Collects WipEout HD, Fury and 2048 remastered at 1080p and 60 frames, with 4K support on the PS4 Pro.',
    },
  },
  'cnc-tiberian-dawn': {
    cover: {
      url: 'https://raw.githubusercontent.com/libretro-thumbnails/DOS/master/Named_Boxarts/Command%20and%20Conquer.png',
      w: 512,
      h: 611,
      source: 'libretro-thumbnails',
    },
    releasedAt: '1995-08-31',
    developer: 'Westwood Studios',
    publisher: 'Virgin Interactive',
    genres: ['Estratégia em tempo real'],
    summary: {
      pt: 'O Command & Conquer original, que firmou o gênero com coleta de recursos, construção de base e vídeos em imagem real entre as missões.',
      en: 'The original Command & Conquer, which set the genre with resource harvesting, base building and full-motion video between missions.',
    },
  },
  'cnc-red-alert-2': {
    releasedAt: '2000-10-23',
    developer: 'Westwood Pacific',
    publisher: 'Electronic Arts',
    genres: ['Estratégia em tempo real'],
    summary: {
      pt: 'Aliados contra soviéticos numa guerra alternativa de tom deliberadamente exagerado, com a expansão Yuri\'s Revenge acrescentando uma terceira facção.',
      en: 'Allies against Soviets in a deliberately over-the-top alternate war, with the Yuri\'s Revenge expansion adding a third faction.',
    },
  },
  'yugioh-forbidden-memories': {
    releasedAt: '1999-12-09',
    developer: 'Konami',
    publisher: 'Konami',
    genres: ['Cartas', 'RPG'],
    summary: {
      pt: 'Card game no Egito antigo com regras próprias, diferentes do jogo de mesa — a fusão por tentativa e erro virou parte do folclore do título.',
      en: 'A card game set in ancient Egypt with its own rules, unlike the tabletop game — its trial-and-error fusion system became part of the title\'s folklore.',
    },
  },
  'pokemon-lets-go-eevee': {
    releasedAt: '2018-11-16',
    developer: 'Game Freak',
    publisher: 'Nintendo',
    genres: ['RPG'],
    summary: {
      pt: 'Releitura de Pokémon Yellow com a captura no estilo Pokémon GO, feita para quem estava chegando à série pelo celular.',
      en: 'A retelling of Pokémon Yellow with Pokémon GO-style catching, aimed at players arriving at the series from mobile.',
    },
  },
  'snowboard-kids-2': {
    releasedAt: '1999-07-29',
    developer: 'Racdym',
    publisher: 'Atlus',
    genres: ['Corrida', 'Esporte'],
    summary: {
      pt: 'Corrida de snowboard com itens e pistas de fantasia, mais próxima de Mario Kart que de um jogo de esporte sério.',
      en: 'Item-based snowboard racing on fantasy courses, closer to Mario Kart than to a serious sports game.',
    },
  },
  'conkers-bad-fur-day': {
    releasedAt: '2001-03-05',
    developer: 'Rare',
    publisher: 'Nintendo',
    genres: ['Plataforma', 'Ação'],
    summary: {
      pt: 'Plataforma adulto da Rare, com humor escatológico e paródias de cinema, lançado quando o Nintendo 64 já estava no fim.',
      en: 'Rare\'s adult platformer, with crude humour and film parodies, released as the Nintendo 64 was already ending.',
    },
  },
  'sonic-adventure': {
    releasedAt: '1998-12-23',
    developer: 'Sonic Team',
    publisher: 'Sega',
    genres: ['Plataforma', 'Ação'],
    summary: {
      pt: 'A estreia do Sonic em três dimensões e o carro-chefe do lançamento do Dreamcast, com seis personagens jogáveis e estilos de jogo distintos.',
      en: 'Sonic\'s 3D debut and the Dreamcast\'s flagship launch title, with six playable characters and distinct play styles.',
    },
  },
  'forza-motorsport-4': {
    releasedAt: '2011-10-11',
    developer: 'Turn 10 Studios',
    publisher: 'Microsoft Studios',
    genres: ['Corrida', 'Simulação'],
    summary: {
      pt: 'Simulador de corrida com mais de 500 carros e física revista, considerado o ponto alto da série na geração do Xbox 360.',
      en: 'A racing simulator with over 500 cars and revised physics, widely held as the series\' high point on the Xbox 360.',
    },
  },
  'initial-d-arcade-stage-3': {
    releasedAt: '2004-01-29',
    developer: 'Sega Rosso',
    publisher: 'Sega',
    genres: ['Corrida', 'Arcade'],
    summary: {
      pt: 'Corrida de montanha baseada no mangá Initial D, na placa NAOMI 2, com cartão de memória para guardar o progresso entre máquinas.',
      en: 'Downhill racing based on the Initial D manga, on the NAOMI 2 board, with a memory card carrying progress between cabinets.',
    },
  },
  'virtua-fighter': {
    releasedAt: '1993-12-01',
    developer: 'Sega AM2',
    publisher: 'Sega',
    genres: ['Luta'],
    summary: {
      pt: 'O primeiro jogo de luta em 3D com polígonos, feito por Yu Suzuki na placa Model 1. Trocou golpes especiais por timing e espaçamento.',
      en: 'The first 3D polygonal fighting game, by Yu Suzuki on the Model 1 board. It traded special moves for timing and spacing.',
    },
  },
  'virtua-fighter-2': {
    releasedAt: '1994-11-01',
    developer: 'Sega AM2',
    publisher: 'Sega',
    genres: ['Luta'],
    summary: {
      pt: 'A sequência rodou a 60 quadros por segundo com texturas na Model 2 e virou um dos maiores sucessos de fliperama do Japão.',
      en: 'The sequel ran at 60 frames per second with texture mapping on the Model 2, and became one of Japan\'s biggest arcade successes.',
    },
  },
  'cod-mw2': {
    releasedAt: '2009-11-10',
    developer: 'Infinity Ward',
    publisher: 'Activision',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: 'Campanha militar que levou a série ao auge comercial, com multiplayer de progressão por killstreaks que definiu o gênero por anos.',
      en: 'The military campaign that took the series to its commercial peak, with killstreak progression multiplayer that defined the genre for years.',
    },
  },
  'army-of-two': {
    releasedAt: '2008-03-06',
    developer: 'EA Montreal',
    publisher: 'Electronic Arts',
    genres: ['Tiro em terceira pessoa', 'Cooperativo'],
    summary: {
      pt: 'Tiro em terceira pessoa desenhado em volta da cooperação: dois mercenários dividem atenção inimiga com o sistema de aggro.',
      en: 'A third-person shooter designed around co-operation: two mercenaries split enemy attention through its aggro system.',
    },
  },
  'knuckles-chaotix': {
    releasedAt: '1995-04-21',
    developer: 'Sega',
    publisher: 'Sega',
    genres: ['Plataforma'],
    summary: {
      pt: 'Plataforma do Sega 32X em que dois personagens ficam presos por um anel elástico, e a física dessa ligação é a mecânica central.',
      en: 'A Sega 32X platformer where two characters are tethered by an elastic ring, and the physics of that tether is the core mechanic.',
    },
  },
  'gravity-rush-2': {
    releasedAt: '2017-01-18',
    developer: 'SIE Japan Studio',
    publisher: 'Sony Interactive Entertainment',
    genres: ['Ação', 'Aventura'],
    summary: {
      pt: 'Kat manipula a gravidade para cair em qualquer direção numa cidade suspensa, com estilo de arte em quadrinhos franco-belga.',
      en: 'Kat manipulates gravity to fall in any direction across a floating city, drawn in a French-Belgian comics style.',
    },
  },
  'dead-rising-2-case-west': {
    releasedAt: '2010-12-27',
    developer: 'Capcom Vancouver',
    publisher: 'Capcom',
    genres: ['Ação', 'Sobrevivência'],
    summary: {
      pt: 'Epílogo de Dead Rising 2 em que Chuck Greene e Frank West investigam juntos a instalação da Phenotrans.',
      en: 'The Dead Rising 2 epilogue, in which Chuck Greene and Frank West investigate the Phenotrans facility together.',
    },
  },
  'god-of-war-2': {
    releasedAt: '2007-03-13',
    developer: 'SCE Santa Monica Studio',
    publisher: 'Sony Computer Entertainment',
    genres: ['Ação', 'Hack and slash'],
    summary: {
      pt: 'Kratos desafia Zeus e recorre às Irmãs do Destino. Levou o PlayStation 2 ao limite técnico no fim da vida do console.',
      en: 'Kratos defies Zeus and turns to the Sisters of Fate. It pushed the PlayStation 2 to its technical limit late in the console\'s life.',
    },
  },
  'sonic-advance': {
    releasedAt: '2001-12-20',
    developer: 'Dimps',
    publisher: 'Sega',
    genres: ['Plataforma'],
    summary: {
      pt: 'O retorno do Sonic em duas dimensões no Game Boy Advance, feito pela Dimps com a Sonic Team — o primeiro Sonic num portátil da Nintendo.',
      en: 'Sonic\'s return to two dimensions on the Game Boy Advance, by Dimps with Sonic Team — the first Sonic on a Nintendo handheld.',
    },
  },
  'halo-ce': {
    releasedAt: '2001-11-15',
    developer: 'Bungie',
    publisher: 'Microsoft Game Studios',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: 'O jogo de lançamento do Xbox que estabeleceu o esquema de dois botões para tiro em console, com escudo recarregável e veículos.',
      en: 'The Xbox launch title that established the two-stick console shooter, with regenerating shields and vehicles.',
    },
  },
  pikmin: {
    releasedAt: '2001-10-26',
    developer: 'Nintendo EAD',
    publisher: 'Nintendo',
    genres: ['Estratégia em tempo real', 'Quebra-cabeça'],
    summary: {
      pt: 'O capitão Olimar cai num planeta hostil e comanda criaturas-planta para recuperar as peças da nave. Cada dia dura trinta minutos e os Pikmin deixados para trás morrem à noite.',
      en: 'Captain Olimar crashes on a hostile planet and commands plant creatures to recover his ship\'s parts. Each day lasts thirty minutes, and Pikmin left behind die at nightfall.',
    },
  },
  'pikmin-2': {
    releasedAt: '2004-04-29',
    developer: 'Nintendo EAD',
    publisher: 'Nintendo',
    genres: ['Estratégia em tempo real', 'Quebra-cabeça'],
    summary: {
      pt: 'Tira o limite de dias do primeiro e acrescenta cavernas geradas com regras próprias, dois capitães controláveis e duas espécies novas de Pikmin.',
      en: 'Drops the first game\'s day limit and adds rule-generated caves, two controllable captains and two new Pikmin species.',
    },
  },
  'resident-evil-4': {
    releasedAt: '2005-01-11',
    developer: 'Capcom Production Studio 4',
    publisher: 'Capcom',
    genres: ['Terror', 'Ação em terceira pessoa'],
    summary: {
      pt: 'Leon Kennedy resgata a filha do presidente numa aldeia espanhola. A câmera por cima do ombro redefiniu o jogo de ação em terceira pessoa por mais de uma década.',
      en: 'Leon Kennedy rescues the president\'s daughter in a Spanish village. Its over-the-shoulder camera redefined third-person action for over a decade.',
    },
  },
  'smash-ultimate': {
    releasedAt: '2018-12-07',
    developer: 'Bandai Namco Studios',
    publisher: 'Nintendo',
    genres: ['Luta', 'Plataforma'],
    summary: {
      pt: 'Reúne todos os lutadores que já apareceram na série, com modo aventura próprio e dezenas de cenários.',
      en: 'Brings together every fighter the series has ever featured, with its own adventure mode and dozens of stages.',
    },
  },
  'driver-2': {
    releasedAt: '2000-11-13',
    developer: 'Reflections Interactive',
    publisher: 'Infogrames',
    genres: ['Corrida', 'Ação', 'Mundo aberto'],
    summary: {
      pt: 'Sequência de Driver que acrescentou sair do carro a pé, em quatro cidades abertas com perseguições de polícia inspiradas no cinema policial dos anos 70.',
      en: 'The Driver sequel that added stepping out of the car on foot, across four open cities with police chases drawn from 1970s crime cinema.',
    },
  },
  'castlevania-sotn': {
    releasedAt: '1997-03-20',
    developer: 'Konami',
    publisher: 'Konami',
    genres: ['Metroidvania', 'RPG de ação'],
    summary: {
      pt: 'Alucard explora o castelo de Drácula num mapa interligado que se abre conforme você ganha habilidades. É metade do nome do gênero "metroidvania".',
      en: 'Alucard explores Dracula\'s castle across one interconnected map that opens up as you gain abilities. It is half the name of the metroidvania genre.',
    },
  },
  wipeout: {
    releasedAt: '1995-09-29',
    developer: 'Psygnosis',
    publisher: 'Sony Computer Entertainment',
    genres: ['Corrida', 'Futurista'],
    summary: {
      pt: 'Corrida antigravidade em alta velocidade que ajudou a definir a identidade do primeiro PlayStation, com trilha de música eletrônica e direção de arte do estúdio The Designers Republic.',
      en: 'High-speed antigravity racing that helped define the first PlayStation\'s identity, with an electronic soundtrack and art direction by The Designers Republic.',
    },
  },
  'forza-horizon': {
    releasedAt: '2012-10-23',
    developer: 'Playground Games',
    publisher: 'Microsoft Studios',
    genres: ['Corrida', 'Mundo aberto'],
    summary: {
      pt: 'O primeiro Horizon tirou a série Forza da pista fechada e a colocou num Colorado aberto, em volta de um festival de música e carros.',
      en: 'The first Horizon took the Forza series off the closed circuit and into an open Colorado, built around a music and car festival.',
    },
  },
  'silent-hill': {
    releasedAt: '1999-01-31',
    developer: 'Team Silent',
    publisher: 'Konami',
    genres: ['Terror', 'Survival horror'],
    summary: {
      pt: 'Harry Mason procura a filha desaparecida numa cidade tomada por névoa. O nevoeiro nasceu de uma limitação técnica do PlayStation e virou a assinatura da série.',
      en: 'Harry Mason searches for his missing daughter in a town swallowed by fog. The fog began as a PlayStation hardware limitation and became the series\' signature.',
    },
  },
  'infamous-second-son': {
    releasedAt: '2014-03-21',
    developer: 'Sucker Punch Productions',
    publisher: 'Sony Computer Entertainment',
    genres: ['Ação', 'Mundo aberto'],
    summary: {
      pt: 'Delsin Rowe absorve poderes de outros condutores numa Seattle aberta, com escolhas morais que mudam habilidades e final.',
      en: 'Delsin Rowe absorbs powers from other conduits across an open Seattle, with moral choices that change both abilities and ending.',
    },
  },
  black: {
    releasedAt: '2006-02-24',
    developer: 'Criterion Games',
    publisher: 'Electronic Arts',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: 'Tiro em primeira pessoa focado em destruição de cenário e no peso das armas, feito pelos criadores de Burnout no motor RenderWare.',
      en: 'A first-person shooter built around environmental destruction and the weight of its guns, made by the Burnout team on the RenderWare engine.',
    },
  },
  'metroid-prime': {
    releasedAt: '2002-11-17',
    developer: 'Retro Studios',
    publisher: 'Nintendo',
    genres: ['Aventura em primeira pessoa', 'Metroidvania'],
    summary: {
      pt: 'Levou Metroid para a primeira pessoa sem virar um jogo de tiro: exploração, varredura de ambiente e isolamento continuam no centro.',
      en: 'Took Metroid into first person without becoming a shooter: exploration, scanning and isolation remain at the centre.',
    },
  },
  'oddworld-abes-exoddus': {
    releasedAt: '1998-11-17',
    developer: 'Oddworld Inhabitants',
    publisher: 'GT Interactive',
    genres: ['Plataforma', 'Quebra-cabeça'],
    summary: {
      pt: 'Plataforma com quebra-cabeças em que você fala com outros Mudokons para guiá-los à segurança, em vez de lutar.',
      en: 'A puzzle platformer where you speak to fellow Mudokons to guide them to safety rather than fighting.',
    },
  },
  ico: {
    releasedAt: '2001-09-24',
    developer: 'Team Ico',
    publisher: 'Sony Computer Entertainment',
    genres: ['Aventura', 'Quebra-cabeça'],
    summary: {
      pt: 'Um menino guia uma garota pela mão através de um castelo vazio. Quase sem diálogo e sem interface, foi referência para o design minimalista que veio depois.',
      en: 'A boy leads a girl by the hand through an empty castle. Almost wordless and interface-free, it set a reference for the minimal design that followed.',
    },
  },
  'the-last-guardian': {
    releasedAt: '2016-12-06',
    developer: 'genDESIGN',
    publisher: 'Sony Interactive Entertainment',
    genres: ['Aventura', 'Quebra-cabeça'],
    summary: {
      pt: 'Um garoto e a criatura Trico resolvem quebra-cabeças juntos. O jogo aposta na teimosia do animal: ele hesita, se distrai e precisa ser convencido.',
      en: 'A boy and the creature Trico solve puzzles together. The design leans on the animal\'s stubbornness: it hesitates, gets distracted and must be coaxed.',
    },
  },
  'mystical-ninja-goemon': {
    releasedAt: '1997-08-07',
    developer: 'Konami',
    publisher: 'Konami',
    genres: ['Ação', 'Aventura'],
    summary: {
      pt: 'Aventura 3D de humor japonês com cidades exploráveis, masmorras e combates em robô gigante.',
      en: 'A comedic 3D Japanese adventure with explorable towns, dungeons and giant-robot battles.',
    },
  },
  'silent-hill-downpour': {
    releasedAt: '2012-03-13',
    developer: 'Vatra Games',
    publisher: 'Konami',
    genres: ['Terror', 'Survival horror'],
    summary: {
      pt: 'Um presidiário sobrevivente de acidente explora Silent Hill num mapa mais aberto que o dos jogos anteriores, com missões paralelas.',
      en: 'A convict who survives a crash explores Silent Hill across a more open map than earlier entries, with side quests.',
    },
  },
  'fifa-street': {
    releasedAt: '2012-03-13',
    developer: 'EA Canada',
    publisher: 'EA Sports',
    genres: ['Esporte', 'Futebol'],
    summary: {
      pt: 'Reinício da série de futebol de rua, trocando o exagero arcade dos primeiros por controle de drible mais próximo do FIFA principal.',
      en: 'A reboot of the street football series, trading the earlier games\' arcade excess for dribbling closer to mainline FIFA.',
    },
  },
  'nfs-most-wanted': {
    releasedAt: '2005-11-15',
    developer: 'EA Black Box',
    publisher: 'Electronic Arts',
    genres: ['Corrida', 'Mundo aberto'],
    summary: {
      pt: 'Perseguições policiais em mundo aberto com a Blacklist de quinze rivais. O filtro sépia e o Speedbreaker marcaram a identidade visual da série.',
      en: 'Open-world police pursuits built around a Blacklist of fifteen rivals. Its sepia filter and Speedbreaker defined the series\' look.',
    },
  },
  driveclub: {
    releasedAt: '2014-10-07',
    developer: 'Evolution Studios',
    publisher: 'Sony Computer Entertainment',
    genres: ['Corrida'],
    summary: {
      pt: 'Corrida de clubes com meteorologia dinâmica que virou referência técnica do PS4, especialmente a chuva. Os servidores foram desligados em 2020.',
      en: 'Club-based racing whose dynamic weather became a PS4 technical showcase, the rain especially. Its servers were shut down in 2020.',
    },
  },
  taisei: {
    releasedAt: '2011-01-01',
    developer: 'Taisei Project',
    genres: ['Shoot \'em up', 'Bullet hell'],
    summary: {
      pt: 'Shoot \'em up livre ambientado no universo de Tōhō Project, desenvolvido abertamente desde o início dos anos 2010.',
      en: 'A free and open shoot \'em up set in the Tōhō Project universe, developed in the open since the early 2010s.',
    },
  },
  'paper-mario': {
    releasedAt: '2000-08-11',
    developer: 'Intelligent Systems',
    publisher: 'Nintendo',
    genres: ['RPG'],
    summary: {
      pt: 'RPG de turnos em que os personagens são recortes de papel sobre cenários tridimensionais. Os ataques pedem que o jogador acerte o tempo do botão, e cada parceiro resolve um tipo de obstáculo no mapa.',
      en: 'A turn-based RPG whose characters are paper cut-outs standing in three-dimensional scenery. Attacks ask the player to time a button press, and each partner solves one kind of obstacle on the map.',
    },
  },
  'crash-team-racing': {
    releasedAt: '1999-09-30',
    developer: 'Naughty Dog',
    publisher: 'Sony Computer Entertainment',
    genres: ['Corrida'],
    summary: {
      pt: 'Kart com um sistema de saltos que recompensa quem encadeia três turbos no tempo exato, mantendo a velocidade acumulada entre curvas. Tem modo aventura com chefes e troféus.',
      en: 'A kart racer built on a hop system that rewards chaining three boosts on the exact beat, carrying accumulated speed between corners. It includes an adventure mode with bosses and trophies.',
    },
  },
  'minecraft-lce': {
    releasedAt: '2012-05-09',
    developer: '4J Studios',
    publisher: 'Microsoft Studios',
    genres: ['Sandbox', 'Sobrevivência'],
    summary: {
      pt: 'A versão de console do Minecraft, com mundos de tamanho fixo, tela dividida local e interface pensada para controle. Recebeu pacotes de textura e mundos temáticos que a versão de PC nunca teve.',
      en: 'The console edition of Minecraft, with fixed-size worlds, local split-screen and an interface designed for a controller. It received texture packs and themed worlds the PC version never had.',
    },
  },
  'pokemon-ruby': {
    releasedAt: '2002-11-21',
    developer: 'Game Freak',
    publisher: 'Nintendo',
    genres: ['RPG'],
    summary: {
      pt: 'A terceira geração, ambientada em Hoenn. Introduziu batalhas duplas, habilidades passivas e os bônus de natureza que passaram a definir o jogo competitivo.',
      en: 'The third generation, set in Hoenn. It introduced double battles, passive abilities and the nature bonuses that went on to define competitive play.',
    },
  },
  'pokemon-firered': {
    releasedAt: '2004-01-29',
    developer: 'Game Freak',
    publisher: 'Nintendo',
    genres: ['RPG'],
    summary: {
      pt: 'Refazimento da primeira geração sobre o motor de Hoenn, o que trouxe habilidades e batalhas duplas para Kanto. Acrescentou as Ilhas Sete como área pós-jogo.',
      en: 'A remake of the first generation on the Hoenn engine, which brought abilities and double battles to Kanto. It added the Sevii Islands as a post-game area.',
    },
  },
  'pokemon-emerald': {
    releasedAt: '2004-09-16',
    developer: 'Game Freak',
    publisher: 'Nintendo',
    genres: ['RPG'],
    summary: {
      pt: 'A versão ampliada de Hoenn, com as duas equipes vilãs na mesma história e a Frente de Batalha — o conjunto de desafios mais duro que a série tinha produzido até então.',
      en: 'The expanded take on Hoenn, with both villainous teams in one story and the Battle Frontier, the hardest set of challenges the series had produced to that point.',
    },
  },
  'pokemon-diamond': {
    releasedAt: '2006-09-28',
    developer: 'Game Freak',
    publisher: 'Nintendo',
    genres: ['RPG'],
    summary: {
      pt: 'A quarta geração, em Sinnoh. Separou o cálculo de ataque físico e especial por golpe em vez de por tipo, mudança que reorganizou toda a estratégia da série.',
      en: 'The fourth generation, in Sinnoh. It split the physical and special attack calculation per move rather than per type, a change that reorganised the whole series strategy.',
    },
  },
  'pokemon-platinum': {
    releasedAt: '2008-09-13',
    developer: 'Game Freak',
    publisher: 'Nintendo',
    genres: ['RPG'],
    summary: {
      pt: 'A revisão de Sinnoh, com o Mundo Distorcido, ritmo mais rápido e a Área de Batalha no pós-jogo. É a versão que a comunidade trata como definitiva da geração.',
      en: 'The revision of Sinnoh, with the Distortion World, a faster pace and the Battle Area in the post-game. It is the version the community treats as the generation definitive one.',
    },
  },
  'pokemon-heartgold': {
    releasedAt: '2009-09-12',
    developer: 'Game Freak',
    publisher: 'Nintendo',
    genres: ['RPG'],
    summary: {
      pt: 'Refazimento da segunda geração, com Johto e Kanto no mesmo jogo. O primeiro Pokémon da equipe anda atrás do jogador, e o Pokéwalker conta passos no mundo real.',
      en: 'A remake of the second generation, with Johto and Kanto in one game. The lead team member walks behind the player, and the Pokéwalker counts real-world steps.',
    },
  },
  'eternal-darkness': {
    releasedAt: '2002-06-24',
    developer: 'Silicon Knights',
    publisher: 'Nintendo',
    genres: ['Terror', 'Ação', 'Aventura'],
    summary: {
      pt: 'Terror atravessando dois milênios, com doze personagens jogáveis em épocas diferentes. A barra de sanidade faz o próprio jogo mentir para o jogador quando ela cai.',
      en: 'Horror spanning two millennia, with twelve playable characters in different eras. The sanity meter makes the game itself lie to the player as it drains.',
    },
  },
  killzone: {
    releasedAt: '2004-11-02',
    developer: 'Guerrilla Games',
    publisher: 'Sony Computer Entertainment',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: 'Tiro em primeira pessoa de peso deliberado, com armas que recuam e personagens que demoram a virar. Quatro soldados jogáveis encaram a invasão Helghast.',
      en: 'A deliberately heavy first-person shooter, with weapons that kick and characters slow to turn. Four playable soldiers face the Helghast invasion.',
    },
  },
  'sonic-free-riders': {
    releasedAt: '2010-11-04',
    developer: 'Sonic Team',
    publisher: 'Sega',
    genres: ['Corrida'],
    summary: {
      pt: 'Terceiro jogo da série de pranchas aéreas, feito para controle por movimento sem acessório. Cada tipo de personagem — velocidade, força ou voo — usa atalhos diferentes na mesma pista.',
      en: 'The third game in the hoverboard series, built for controller-free motion input. Each character type — speed, power or flight — takes different shortcuts on the same track.',
    },
  },
  'skate-2': {
    releasedAt: '2009-01-21',
    developer: 'EA Black Box',
    publisher: 'Electronic Arts',
    genres: ['Esporte'],
    summary: {
      pt: 'Skate controlado pelos dois analógicos, em que o movimento do polegar imita o do pé na prancha. A sequência acrescentou descer da prancha e mover obstáculos pelo cenário.',
      en: 'Skateboarding controlled with both sticks, where the thumb motion mirrors the foot on the board. The sequel added stepping off the board and moving obstacles around the city.',
    },
  },
  doa3: {
    releasedAt: '2001-11-15',
    developer: 'Team Ninja',
    publisher: 'Tecmo',
    genres: ['Luta'],
    summary: {
      pt: 'Luta construída sobre o triângulo entre golpe, agarrão e contra-ataque, com cenários de vários níveis em que a queda continua o combo. Foi jogo de lançamento do primeiro Xbox.',
      en: 'A fighting game built on the triangle of strike, throw and hold, with multi-level stages where a fall continues the combo. It was a launch title for the first Xbox.',
    },
  },
  'tekken-3': {
    cover: {
      url: 'https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Tekken%203%20(USA).png',
      w: 512,
      h: 499,
      source: 'libretro-thumbnails',
    },
    releasedAt: '1998-03-26',
    developer: 'Namco',
    publisher: 'Namco',
    genres: ['Luta'],
    summary: {
      pt: 'A conversão doméstica que acertou o desvio lateral e tornou o palco tridimensional de verdade. Trouxe os modos Tekken Force e Tekken Ball, exclusivos do console.',
      en: 'The home conversion that got sidestepping right and made the stage genuinely three-dimensional. It added the console-only Tekken Force and Tekken Ball modes.',
    },
  },
  'asuras-wrath': {
    releasedAt: '2012-02-21',
    developer: 'CyberConnect2',
    publisher: 'Capcom',
    genres: ['Ação'],
    summary: {
      pt: 'Ação dividida em episódios com vinhetas de abertura e encerramento, como uma série de televisão. Alterna luta corpo a corpo, tiro e sequências de botão em escala absurda.',
      en: 'Action split into episodes with opening and closing credits, like a television series. It alternates melee, shooting and button sequences at absurd scale.',
    },
  },
  'geometry-wars-2': {
    releasedAt: '2008-07-30',
    developer: 'Bizarre Creations',
    publisher: 'Activision',
    genres: ['Tiro', 'Arcade'],
    summary: {
      pt: 'Tiro de arena com dois analógicos e seis modos de regras distintas, cada um com sua própria tabela de pontuação entre amigos. Visual vetorial sobre grade elástica.',
      en: 'A twin-stick arena shooter with six modes of distinct rules, each with its own scoreboard among friends. Vector visuals over an elastic grid.',
    },
  },
  'armored-core-fa': {
    releasedAt: '2008-03-19',
    developer: 'FromSoftware',
    publisher: 'FromSoftware',
    genres: ['Ação', 'Simulação'],
    summary: {
      pt: 'Combate de robôs montados peça por peça, em que peso, geração de energia e refrigeração decidem a luta antes do primeiro tiro. Os NEXT voam rápido e superaquecem.',
      en: 'Mech combat with machines assembled part by part, where weight, energy generation and cooling decide the fight before the first shot. The NEXT units fly fast and overheat.',
    },
  },
  'gears-of-war-2': {
    releasedAt: '2008-11-07',
    developer: 'Epic Games',
    publisher: 'Microsoft Game Studios',
    genres: ['Tiro em terceira pessoa'],
    summary: {
      pt: 'Tiro em terceira pessoa com cobertura, recarga ativa por tempo e campanha cooperativa para dois. A sequência acrescentou o modo Horda, que virou referência do gênero.',
      en: 'A third-person cover shooter with timed active reload and a two-player co-op campaign. The sequel added Horde mode, which became a genre reference point.',
    },
  },
  'star-wars-rots': {
    releasedAt: '2005-05-05',
    developer: 'The Collective',
    publisher: 'LucasArts',
    genres: ['Ação'],
    summary: {
      pt: 'Ação de sabre de luz com combos aprendidos ao longo da campanha, cobrindo a história do terceiro filme. Tem modo de duelo para dois jogadores na mesma tela.',
      en: 'Lightsaber action with combos learned across the campaign, covering the third film story. It includes a two-player duel mode on one screen.',
    },
  },
  'dbz-burst-limit': {
    releasedAt: '2008-06-05',
    developer: 'Dimps',
    publisher: 'Bandai Namco Games',
    genres: ['Luta'],
    summary: {
      pt: 'Luta em plano bidimensional com cenários tridimensionais, construída em torno de um medidor que libera explosões de aura e defesas em momento exato. Cobre as sagas Saiyajin, Freeza e Cell.',
      en: 'Fighting on a two-dimensional plane with three-dimensional stages, built around a gauge that unlocks aura bursts and precisely timed guards. It covers the Saiyan, Frieza and Cell arcs.',
    },
  },
  'bloody-roar-2': {
    releasedAt: '1999-04-29',
    developer: 'Eighting',
    publisher: 'Hudson Soft',
    genres: ['Luta'],
    summary: {
      pt: 'Luta em que cada personagem se transforma em um animal ao encher o medidor de besta, trocando alcance e dano por velocidade. A transformação também serve para escapar de combo.',
      en: 'A fighting game where each character turns into an animal on filling the beast gauge, trading reach and damage for speed. The change is also a way out of a combo.',
    },
  },
  'tony-hawk-project-8': {
    releasedAt: '2006-11-07',
    developer: 'Neversoft',
    publisher: 'Activision',
    genres: ['Esporte'],
    summary: {
      pt: 'Skate com o modo Nail the Trick, que entra em câmera lenta e passa o controle dos pés para os dois analógicos. Cidade única e contínua, sem telas de carregamento entre áreas.',
      en: 'Skateboarding with Nail the Trick, which drops into slow motion and hands control of the feet to both sticks. A single continuous city, with no loading screens between areas.',
    },
  },
  'wwe-all-stars': {
    releasedAt: '2011-03-29',
    developer: 'THQ San Diego',
    publisher: 'THQ',
    genres: ['Luta', 'Esporte'],
    summary: {
      pt: 'Luta livre deliberadamente exagerada, com saltos de vários metros e combos aéreos, colocando lutadores clássicos contra os da época. Nada de simulação: é jogo de arcade.',
      en: 'Deliberately exaggerated wrestling, with leaps of several metres and aerial combos, setting classic wrestlers against contemporary ones. No simulation here: it is an arcade game.',
    },
  },
  'monster-hunter-portable-3rd': {
    releasedAt: '2010-12-01',
    developer: 'Capcom',
    publisher: 'Capcom',
    genres: ['Ação', 'RPG'],
    summary: {
      pt: 'A entrada de PSP que vendeu dois milhões de cópias na primeira semana no Japão e nunca saiu de lá. Caça a monstros em partidas longas, com aldeia própria, companheiros Felyne e foco em cooperativo local.',
      en: 'The PSP entry that shipped two million copies in its first week in Japan and never left the country. Long monster hunts, its own village, Felyne companions and a focus on local co-op.',
    },
  },
  'naruto-storm-generations': {
    releasedAt: '2012-02-23',
    developer: 'CyberConnect2',
    publisher: 'Bandai Namco Games',
    genres: ['Luta'],
    summary: {
      pt: 'Luta em arena tridimensional com o maior elenco da série até então, dividido entre as eras do Naruto e do Shippuden. Combate de um botão com substituição e apoio de companheiros.',
      en: 'Three-dimensional arena fighting with the largest roster in the series to that point, split between the Naruto and Shippuden eras. One-button combat with substitution and support characters.',
    },
  },
  'shadow-of-the-colossus': {
    releasedAt: '2005-10-18',
    developer: 'Sony Computer Entertainment Japan',
    publisher: 'Sony Computer Entertainment',
    genres: ['Ação e aventura'],
    summary: {
      pt: "Um jovem atravessa uma terra proibida para derrotar dezesseis colossos, escalando cada um até o ponto fraco.",
      en: "A young man crosses a forbidden land to defeat sixteen colossi, climbing each one to its weak point.",
    },
  },
  'crash-of-the-titans': {
    releasedAt: '2007-10-02',
    developer: 'Radical Entertainment',
    publisher: 'Vivendi Games',
    genres: ['Plataforma', 'Briga'],
    summary: {
      pt: "Crash domina os mutantes de Cortex e luta montado neles, num beat ’em up de plataforma.",
      en: "Crash takes control of Cortex’s mutants and fights riding them, in a platforming beat ’em up.",
    },
  },
  'tekken-tag-tournament-2': {
    releasedAt: '2011-09-14',
    developer: 'Namco Bandai Games',
    publisher: 'Namco Bandai Games',
    genres: ['Luta'],
    summary: {
      pt: "Luta em duplas com troca de personagem no meio do combo, com quase todo o elenco da série.",
      en: "Tag-team fighting with character swaps mid-combo, featuring nearly the whole series roster.",
    },
  },
  'forza-motorsport-2': {
    releasedAt: '2007-05-29',
    developer: 'Turn 10 Studios',
    publisher: 'Microsoft Game Studios',
    genres: ['Corrida'],
    summary: {
      pt: "Simulador de corrida com mais de 300 carros, ajuste mecânico detalhado e pintura personalizada.",
      en: "A racing simulator with over 300 cars, detailed tuning and custom liveries.",
    },
  },
  'project-gotham-racing-4': {
    releasedAt: '2007-10-02',
    developer: 'Bizarre Creations',
    publisher: 'Microsoft Game Studios',
    genres: ['Corrida'],
    summary: {
      pt: "Corrida urbana que premia estilo além da velocidade, com motos, clima dinâmico e o sistema de Kudos.",
      en: "Street racing that rewards style as well as speed, with motorbikes, dynamic weather and the Kudos system.",
    },
  },
  'tears-of-the-kingdom': {
    releasedAt: '2023-05-12',
    developer: 'Nintendo EPD',
    publisher: 'Nintendo',
    genres: ['Ação e aventura'],
    summary: {
      pt: "A continuação de Breath of the Wild: Link explora Hyrule, ilhas no céu e as profundezas, e constrói veículos com o poder Ultrahand.",
      en: "The sequel to Breath of the Wild: Link explores Hyrule, sky islands and the depths, building vehicles with the Ultrahand power.",
    },
  },
  'gta-v': {
    releasedAt: '2013-09-17',
    developer: 'Rockstar North',
    publisher: 'Rockstar Games',
    genres: ['Ação e aventura', 'Mundo aberto'],
    summary: {
      pt: "Três criminosos em Los Santos, alternando entre eles no meio de assaltos planejados em mundo aberto.",
      en: "Three criminals in Los Santos, switching between them in the middle of planned heists in an open world.",
    },
  },
  'nightfire': {
    releasedAt: '2002-11-19',
    developer: 'Eurocom',
    publisher: 'Electronic Arts',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: "James Bond investiga um industrial que planeja controlar armas em órbita, entre tiroteios, infiltração e perseguições.",
      en: "James Bond investigates an industrialist who plans to seize orbital weapons, across gunfights, infiltration and chases.",
    },
  },
  'naruto-broken-bond': {
    releasedAt: '2008-11-18',
    developer: 'Ubisoft Montreal',
    publisher: 'Ubisoft',
    genres: ['Luta', 'Ação e aventura'],
    summary: {
      pt: "Aventura em Konoha que segue a busca por Sasuke, com exploração, equipes de ninjas e combates.",
      en: "An adventure around Konoha following the search for Sasuke, with exploration, ninja teams and fights.",
    },
  },
  'call-of-duty-3': {
    releasedAt: '2006-11-07',
    developer: 'Treyarch',
    publisher: 'Activision',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: "A campanha da Normandia em 1944, contada por soldados americanos, britânicos, canadenses e poloneses.",
      en: "The 1944 Normandy campaign, told through American, British, Canadian and Polish soldiers.",
    },
  },
  'nfs-carbon': {
    releasedAt: '2006-10-31',
    developer: 'EA Black Box',
    publisher: 'Electronic Arts',
    genres: ['Corrida'],
    summary: {
      pt: "Corridas de rua noturnas em Palmont City, com disputas nos cânions e uma equipe que corre ao seu lado.",
      en: "Night street racing in Palmont City, with canyon duels and a crew that races alongside you.",
    },
  },
  'pilotwings-64': {
    releasedAt: '1996-06-23',
    developer: 'Nintendo EAD',
    publisher: 'Nintendo',
    genres: ['Simulação de voo'],
    summary: {
      pt: "Voo livre com asa-delta, mochila a jato e girocóptero sobre ilhas, em provas de precisão e pouso.",
      en: "Free flight with a hang glider, rocket belt and gyrocopter over islands, in precision and landing trials.",
    },
  },
  'midnight-club-la': {
    releasedAt: '2008-10-20',
    developer: 'Rockstar San Diego',
    publisher: 'Rockstar Games',
    genres: ['Corrida', 'Mundo aberto'],
    summary: {
      pt: 'Corridas de rua em uma Los Angeles aberta, com dia e noite, carros licenciados e tunagem.',
      en: 'Street racing across an open Los Angeles, with a day-night cycle, licensed cars and tuning.',
    },
  },
  'god-of-war-ascension': {
    releasedAt: '2013-03-12',
    developer: 'Santa Monica Studio',
    publisher: 'Sony Computer Entertainment',
    genres: ['Ação', 'Hack and slash'],
    summary: {
      pt: "O prólogo da série: Kratos tenta romper o juramento que o prende a Ares e enfrenta as Fúrias.",
      en: "The prequel to the series: Kratos tries to break the oath that binds him to Ares and faces the Furies.",
    },
  },
  'pokemon-pokopia': {
    releasedAt: '2026-03-05',
    developer: 'Omega Force',
    publisher: 'The Pokémon Company',
    genres: ['Simulação'],
    summary: {
      pt: "Simulação de vida em que você reconstrói um mundo deserto ao lado de Pokémon, coletando materiais e construindo.",
      en: "A life sim in which you rebuild a deserted world alongside Pokémon, gathering materials and building.",
    },
  },
  'monster-hunter-freedom-unite': {
    releasedAt: '2008-03-27',
    developer: 'Capcom',
    publisher: 'Capcom',
    genres: ['RPG de ação'],
    summary: {
      pt: "Caçadas a monstros gigantes em grupo, com armas e armaduras forjadas a partir do que cada caçada rende.",
      en: "Group hunts of giant monsters, with weapons and armour forged from what each hunt yields.",
    },
  },
  'infamous-2': {
    releasedAt: '2011-06-07',
    developer: 'Sucker Punch Productions',
    publisher: 'Sony Computer Entertainment',
    genres: ['Ação e aventura', 'Mundo aberto'],
    summary: {
      pt: "Cole MacGrath leva seus poderes elétricos a New Marais para se preparar contra a Besta.",
      en: "Cole MacGrath takes his electric powers to New Marais to prepare for the Beast.",
    },
  },
  'perfect-dark-remaster': {
    releasedAt: '2010-03-17',
    developer: '4J Studios',
    publisher: 'Microsoft Game Studios',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: "A versão de 2010 do Perfect Dark de Nintendo 64, com gráficos refeitos e multijogador online.",
      en: "The 2010 version of the Nintendo 64 Perfect Dark, with remade graphics and online multiplayer.",
    },
  },
  'red-dead-revolver': {
    releasedAt: '2004-05-04',
    developer: 'Rockstar San Diego',
    publisher: 'Rockstar Games',
    genres: ['Tiro em terceira pessoa'],
    summary: {
      pt: "Faroeste em que o caçador de recompensas Red Harlow persegue os homens que mataram sua família.",
      en: "A western in which bounty hunter Red Harlow hunts the men who killed his family.",
    },
  },
  'conker-live-reloaded': {
    releasedAt: '2005-06-21',
    developer: 'Rare',
    publisher: 'Microsoft Game Studios',
    genres: ['Plataforma', 'Tiro em terceira pessoa'],
    summary: {
      pt: "O remake de Conker’s Bad Fur Day, com gráficos novos e uma guerra online entre esquilos e Tediz.",
      en: "The remake of Conker’s Bad Fur Day, with new graphics and an online war between squirrels and Tediz.",
    },
  },
  'super-mario-odyssey': {
    releasedAt: '2017-10-27',
    developer: 'Nintendo EPD',
    publisher: 'Nintendo',
    genres: ['Plataforma'],
    summary: {
      pt: "Mario viaja por reinos de vários estilos com Cappy, um chapéu que deixa capturar inimigos e objetos.",
      en: "Mario travels across kingdoms of many styles with Cappy, a hat that lets him capture enemies and objects.",
    },
  },
  'mario-kart-8-deluxe': {
    releasedAt: '2017-04-28',
    developer: 'Nintendo EPD',
    publisher: 'Nintendo',
    genres: ['Corrida'],
    summary: {
      pt: "A versão completa de Mario Kart 8, com todas as pistas extras, modo batalha refeito e corridas online.",
      en: "The complete edition of Mario Kart 8, with every extra track, a rebuilt battle mode and online racing.",
    },
  },
  'battlefield-1943': {
    releasedAt: '2009-07-08',
    developer: 'DICE',
    publisher: 'Electronic Arts',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: "Batalhas online da Segunda Guerra no Pacífico, com veículos, aviões e cenários destrutíveis.",
      en: "Online Second World War battles in the Pacific, with vehicles, planes and destructible maps.",
    },
  },
  'timesplitters-2': {
    releasedAt: '2002-10-09',
    developer: 'Free Radical Design',
    publisher: 'Eidos Interactive',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: "Tiro em primeira pessoa que salta entre épocas, do faroeste ao futuro, com multijogador local e editor de mapas.",
      en: "A first-person shooter that leaps between eras, from the Wild West to the future, with local multiplayer and a map maker.",
    },
  },
  'diablo-iii': {
    releasedAt: '2013-09-03',
    developer: 'Blizzard Entertainment',
    publisher: 'Blizzard Entertainment',
    genres: ['RPG de ação'],
    summary: {
      pt: "A versão de console de Diablo III, feita para controle, com cooperativo local para quatro.",
      en: "The console version of Diablo III, built for a controller, with local co-op for four.",
    },
  },
  'donkey-kong-bananza': {
    releasedAt: '2025-07-17',
    developer: 'Nintendo EPD',
    publisher: 'Nintendo',
    genres: ['Plataforma'],
    summary: {
      pt: "Donkey Kong cava e destrói cenários inteiros no subterrâneo em busca de bananas douradas, ao lado de Pauline.",
      en: "Donkey Kong digs through and smashes whole underground worlds in search of golden bananas, alongside Pauline.",
    },
  },
  'outrun': {
    releasedAt: '1986-09-20',
    developer: 'Sega AM2',
    publisher: 'Sega',
    genres: ['Corrida', 'Arcade'],
    summary: {
      pt: "Corrida contra o relógio numa Ferrari conversível, escolhendo a cada bifurcação o caminho até o fim da estrada.",
      en: "A race against the clock in a convertible Ferrari, picking the route at every fork on the way to the end of the road.",
    },
  },
  'gta-vice-city-stories': {
    releasedAt: '2007-03-06',
    developer: 'Rockstar Leeds',
    publisher: 'Rockstar Games',
    genres: ['Ação e aventura', 'Mundo aberto'],
    summary: {
      pt: "Vice City em 1984: o soldado Vic Vance monta um império do crime dois anos antes de GTA: Vice City.",
      en: "Vice City in 1984: soldier Vic Vance builds a criminal empire two years before GTA: Vice City.",
    },
  },
  'sly-cooper': {
    releasedAt: '2002-09-23',
    developer: 'Sucker Punch Productions',
    publisher: 'Sony Computer Entertainment',
    genres: ['Plataforma'],
    summary: {
      pt: "O guaxinim ladrão Sly Cooper recupera as páginas do livro da família, roubadas pelo bando que matou seu pai.",
      en: "Raccoon thief Sly Cooper recovers the pages of his family book, stolen by the gang that killed his father.",
    },
  },
  'metroid-dread': {
    releasedAt: '2021-10-08',
    developer: 'MercurySteam',
    publisher: 'Nintendo',
    genres: ['Metroidvania'],
    summary: {
      pt: "Samus explora o planeta ZDR fugindo dos robôs E.M.M.I., que a caçam pelos corredores.",
      en: "Samus explores planet ZDR while fleeing the E.M.M.I. robots that hunt her through its corridors.",
    },
  },
  'shadow-the-hedgehog': {
    releasedAt: '2005-11-15',
    developer: 'Sega Studio USA',
    publisher: 'Sega',
    genres: ['Plataforma', 'Ação'],
    summary: {
      pt: "Shadow busca o próprio passado durante uma invasão alienígena, com caminhos que mudam conforme as escolhas.",
      en: "Shadow searches for his own past during an alien invasion, with routes that change with his choices.",
    },
  },
  'gta-vi': {
    releasedAt: '2026-11-19',
    developer: 'Rockstar North',
    publisher: 'Rockstar Games',
    genres: ['Ação e aventura', 'Mundo aberto'],
    summary: {
      pt: "Lucia e Jason no estado de Leonida, uma versão da Flórida, em torno de Vice City.",
      en: "Lucia and Jason in the state of Leonida, a take on Florida, centred on Vice City.",
    },
  },
  'last-of-us-remastered': {
    releasedAt: '2014-07-29',
    developer: 'Naughty Dog',
    publisher: 'Sony Computer Entertainment',
    genres: ['Ação e aventura', 'Sobrevivência'],
    summary: {
      pt: "Joel atravessa os Estados Unidos devastados por uma infecção escoltando Ellie, com a expansão Left Behind.",
      en: "Joel crosses an infection-ravaged United States escorting Ellie, with the Left Behind expansion.",
    },
  },
  'burnout-revenge': {
    releasedAt: '2006-03-07',
    developer: 'Criterion Games',
    publisher: 'Electronic Arts',
    genres: ['Corrida'],
    summary: {
      pt: "Corridas em alta velocidade em que bater nos rivais e no trânsito é parte da estratégia.",
      en: "High-speed racing where slamming rivals and traffic is part of the strategy.",
    },
  },
  'drakengard-3': {
    releasedAt: '2013-12-19',
    developer: 'Access Games',
    publisher: 'Square Enix',
    genres: ['RPG de ação', 'Hack and slash'],
    summary: {
      pt: "A diva Zero e seu dragão caçam as próprias irmãs, num prólogo da série que deu origem a NieR.",
      en: "The Intoner Zero and her dragon hunt down her own sisters, in a prequel to the series that led to NieR.",
    },
  },
  'crash-bandicoot': {
    releasedAt: '1996-09-09',
    developer: 'Naughty Dog',
    publisher: 'Sony Computer Entertainment',
    genres: ['Plataforma'],
    summary: {
      pt: "Crash atravessa as ilhas Wumpa para salvar Tawna e deter o Dr. Neo Cortex.",
      en: "Crash crosses the Wumpa Islands to rescue Tawna and stop Dr. Neo Cortex.",
    },
  },
  'ninja-gaiden-2': {
    releasedAt: '2008-06-03',
    developer: 'Team Ninja',
    publisher: 'Microsoft Game Studios',
    genres: ['Ação', 'Hack and slash'],
    summary: {
      pt: "Ryu Hayabusa enfrenta os Arquidemônios pelo mundo, em combates rápidos e violentos.",
      en: "Ryu Hayabusa takes on the Greater Fiends across the world, in fast and brutal combat.",
    },
  },
  'king-kong': {
    releasedAt: '2005-11-22',
    developer: 'Ubisoft Montpellier',
    publisher: 'Ubisoft',
    genres: ['Ação e aventura'],
    summary: {
      pt: "A Ilha da Caveira do filme de 2005, jogada ora como o roteirista Jack Driscoll, ora como o próprio Kong.",
      en: "Skull Island from the 2005 film, played both as screenwriter Jack Driscoll and as Kong himself.",
    },
  },
  'pokemon-mystery-dungeon-red': {
    releasedAt: '2005-11-17',
    developer: 'Chunsoft',
    publisher: 'Nintendo',
    genres: ['RPG'],
    summary: {
      pt: "Um humano acorda transformado em Pokémon e forma uma equipe de resgate que explora masmorras geradas a cada visita.",
      en: "A human wakes up as a Pokémon and forms a rescue team that explores dungeons generated anew on each visit.",
    },
  },
  'viva-pinata-tip': {
    releasedAt: '2008-09-02',
    developer: 'Rare',
    publisher: 'Microsoft Game Studios',
    genres: ['Simulação'],
    summary: {
      pt: "Um jardim para atrair, criar e proteger piñatas vivas, agora também no deserto e na tundra.",
      en: "A garden for attracting, raising and protecting living piñatas, now in the desert and the tundra too.",
    },
  },
  'super-mario-64-ds': {
    releasedAt: '2004-11-21',
    developer: 'Nintendo EAD',
    publisher: 'Nintendo',
    genres: ['Plataforma'],
    summary: {
      pt: "A versão de Super Mario 64 para o DS, com Yoshi, Luigi e Wario jogáveis e estrelas novas.",
      en: "The DS version of Super Mario 64, with Yoshi, Luigi and Wario playable and new stars.",
    },
  },
  'lego-dimensions': {
    releasedAt: '2015-09-27',
    developer: 'TT Fusion',
    publisher: 'Warner Bros. Interactive Entertainment',
    genres: ['Ação e aventura'],
    summary: {
      pt: "Bonecos e peças LEGO reais sobre uma base levam personagens de dezenas de franquias para o jogo.",
      en: "Real LEGO figures and builds on a toy pad bring characters from dozens of franchises into the game.",
    },
  },
  'saints-row': {
    releasedAt: '2006-08-29',
    developer: 'Volition',
    publisher: 'THQ',
    genres: ['Ação e aventura', 'Mundo aberto'],
    summary: {
      pt: "Um novato entra para a gangue dos Saints e toma Stilwater bairro a bairro.",
      en: "A newcomer joins the Saints gang and takes Stilwater one district at a time.",
    },
  },
  'demons-souls': {
    releasedAt: '2009-02-05',
    developer: 'FromSoftware',
    publisher: 'Sony Computer Entertainment',
    genres: ['RPG de ação', 'Soulslike'],
    summary: {
      pt: "O reino de Boletaria, tomado por uma névoa e por demônios, num combate difícil que deu origem a Dark Souls.",
      en: "The kingdom of Boletaria, swallowed by fog and demons, in the demanding combat that led to Dark Souls.",
    },
  },
  'naruto-rise-of-a-ninja': {
    releasedAt: '2007-10-30',
    developer: 'Ubisoft Montreal',
    publisher: 'Ubisoft',
    genres: ['Luta', 'Ação e aventura'],
    summary: {
      pt: "Konoha aberta para explorar e o início da história de Naruto, com lutas em 3D entre ninjas.",
      en: "Konoha open to explore and the start of Naruto’s story, with 3D fights between ninjas.",
    },
  },
  'banjo-kazooie-nuts-bolts': {
    releasedAt: '2008-11-11',
    developer: 'Rare',
    publisher: 'Microsoft Game Studios',
    genres: ['Aventura', 'Sandbox'],
    summary: {
      pt: "Banjo e Kazooie constroem veículos peça por peça para vencer os desafios propostos pelo Senhor dos Jogos.",
      en: "Banjo and Kazooie build vehicles piece by piece to beat the challenges set by the Lord of Games.",
    },
  },
  'mega-man-x': {
    releasedAt: '1993-12-17',
    developer: 'Capcom',
    publisher: 'Capcom',
    genres: ['Plataforma', 'Ação'],
    summary: {
      pt: "X enfrenta os Mavericks de Sigma, ganhando a arma de cada chefe derrotado.",
      en: "X takes on Sigma’s Mavericks, earning the weapon of every boss he defeats.",
    },
  },
  'ratchet-and-clank': {
    releasedAt: '2002-11-04',
    developer: 'Insomniac Games',
    publisher: 'Sony Computer Entertainment',
    genres: ['Plataforma', 'Tiro em terceira pessoa'],
    summary: {
      pt: "O mecânico Ratchet e o robô Clank cruzam a galáxia com um arsenal de armas improváveis.",
      en: "Mechanic Ratchet and robot Clank cross the galaxy with an arsenal of unlikely weapons.",
    },
  },
  'kirby-64': {
    releasedAt: '2000-03-24',
    developer: 'HAL Laboratory',
    publisher: 'Nintendo',
    genres: ['Plataforma'],
    summary: {
      pt: "Kirby recolhe os fragmentos de um cristal e combina duas habilidades copiadas em poderes novos.",
      en: "Kirby gathers the shards of a crystal and combines two copied abilities into new powers.",
    },
  },
  'odin-sphere-leifthrasir': {
    releasedAt: '2016-01-14',
    developer: 'Vanillaware',
    publisher: 'Atlus',
    genres: ['RPG de ação'],
    summary: {
      pt: "Cinco histórias cruzadas num reino à beira do fim, desenhadas à mão, refeitas a partir do jogo de PS2.",
      en: "Five intertwined stories in a kingdom nearing its end, hand-drawn, remade from the PS2 game.",
    },
  },
  'eternal-sonata': {
    releasedAt: '2007-06-14',
    developer: 'tri-Crescendo',
    publisher: 'Namco Bandai Games',
    genres: ['RPG'],
    summary: {
      pt: "O sonho de Chopin em seus últimos dias, um mundo de fantasia em que luz e sombra mudam o combate.",
      en: "Chopin’s dream in his final days, a fantasy world where light and shadow change the combat.",
    },
  },
  'parappa-the-rapper-2': {
    releasedAt: '2001-08-30',
    developer: 'NanaOn-Sha',
    publisher: 'Sony Computer Entertainment',
    genres: ['Ritmo'],
    summary: {
      pt: "O cachorro PaRappa rima no tempo da música para salvar a cidade, que está virando macarrão.",
      en: "PaRappa the dog raps in time with the music to save his town, which is turning into noodles.",
    },
  },
  'cod-finest-hour': {
    releasedAt: '2004-11-16',
    developer: 'Spark Unlimited',
    publisher: 'Activision',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: "A Segunda Guerra nos fronts soviético, africano e europeu, na primeira versão de Call of Duty para console.",
      en: "The Second World War on the Soviet, African and European fronts, in the first Call of Duty made for consoles.",
    },
  },
  'vib-ribbon': {
    releasedAt: '1999-12-12',
    developer: 'NanaOn-Sha',
    publisher: 'Sony Computer Entertainment',
    genres: ['Ritmo'],
    summary: {
      pt: "A coelhinha Vibri percorre uma linha que forma obstáculos ao ritmo da música, inclusive de CDs do jogador.",
      en: "Vibri the rabbit runs along a line that forms obstacles to the music, the player’s own CDs included.",
    },
  },
  'super-mario-world': {
    releasedAt: '1990-11-21',
    developer: 'Nintendo EAD',
    publisher: 'Nintendo',
    genres: ['Plataforma'],
    summary: {
      pt: "Mario e Yoshi atravessam a Dinosaur Land para resgatar a princesa, com saídas secretas por todo o mapa.",
      en: "Mario and Yoshi cross Dinosaur Land to rescue the princess, with secret exits all over the map.",
    },
  },
  'panzer-dragoon-saga': {
    releasedAt: '1998-01-29',
    developer: 'Team Andromeda',
    publisher: 'Sega',
    genres: ['RPG'],
    summary: {
      pt: "Edge, montado num dragão, persegue o império por um mundo em ruínas, em batalhas de posição em volta do inimigo.",
      en: "Edge rides a dragon after the Empire across a ruined world, in battles fought by circling the enemy.",
    },
  },
  '007-from-russia-with-love': {
    releasedAt: '2005-11-01',
    developer: 'EA Redwood Shores',
    publisher: 'Electronic Arts',
    genres: ['Tiro em terceira pessoa'],
    summary: {
      pt: "A história do filme de 1963 com Sean Connery, que voltou a dar a voz e o rosto a James Bond.",
      en: "The story of the 1963 film with Sean Connery, who returned to give James Bond his voice and face.",
    },
  },
  'ratchet-tools-of-destruction': {
    releasedAt: '2007-10-23',
    developer: 'Insomniac Games',
    publisher: 'Sony Computer Entertainment',
    genres: ['Plataforma', 'Tiro em terceira pessoa'],
    summary: {
      pt: "Ratchet foge do imperador Tachyon e descobre o destino dos Lombax, a sua espécie.",
      en: "Ratchet flees Emperor Tachyon and uncovers the fate of the Lombaxes, his own kind.",
    },
  },
  'dino-crisis': {
    releasedAt: '1999-07-01',
    developer: 'Capcom',
    publisher: 'Capcom',
    genres: ['Survival horror'],
    summary: {
      pt: "Regina investiga uma ilha de pesquisa tomada por dinossauros, dos criadores de Resident Evil.",
      en: "Regina investigates a research island overrun by dinosaurs, from the makers of Resident Evil.",
    },
  },
  'silent-hill-3': {
    releasedAt: '2003-05-23',
    developer: 'Team Silent',
    publisher: 'Konami',
    genres: ['Survival horror'],
    summary: {
      pt: "Heather é arrastada para um pesadelo que a leva de volta à cidade de Silent Hill.",
      en: "Heather is dragged into a nightmare that leads her back to the town of Silent Hill.",
    },
  },
  'killzone-3': {
    releasedAt: '2011-02-22',
    developer: 'Guerrilla Games',
    publisher: 'Sony Computer Entertainment',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: "A guerra contra os Helghast continua no planeta deles, logo depois do fim de Killzone 2.",
      en: "The war against the Helghast goes on across their home planet, right after the end of Killzone 2.",
    },
  },
  'infamous-first-light': {
    releasedAt: '2014-08-26',
    developer: 'Sucker Punch Productions',
    publisher: 'Sony Computer Entertainment',
    genres: ['Ação e aventura', 'Mundo aberto'],
    summary: {
      pt: "A história de Fetch, com poderes de neon, antes de inFAMOUS Second Son.",
      en: "The story of Fetch and her neon powers, before inFAMOUS Second Son.",
    },
  },
  'paper-mario-ttyd': {
    releasedAt: '2004-07-22',
    developer: 'Intelligent Systems',
    publisher: 'Nintendo',
    genres: ['RPG'],
    summary: {
      pt: "Mario procura as Estrelas de Cristal atrás da Porta Milenar, em batalhas por turnos encenadas num palco.",
      en: "Mario seeks the Crystal Stars behind the Thousand-Year Door, in turn-based battles staged on a theatre stage.",
    },
  },
  'killzone-2': {
    releasedAt: '2009-02-27',
    developer: 'Guerrilla Games',
    publisher: 'Sony Computer Entertainment',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: "A ISA invade o planeta Helghan para capturar o imperador Visari.",
      en: "The ISA invades the planet Helghan to capture Emperor Visari.",
    },
  },
  'metroid-zero-mission': {
    releasedAt: '2004-02-09',
    developer: 'Nintendo R&D1',
    publisher: 'Nintendo',
    genres: ['Metroidvania'],
    summary: {
      pt: "O primeiro Metroid refeito, com o planeta Zebes ampliado e um capítulo novo no fim.",
      en: "The first Metroid remade, with planet Zebes expanded and a new chapter at the end.",
    },
  },
  'svr-2007': {
    releasedAt: '2006-11-14',
    developer: 'Yuke\'s',
    publisher: 'THQ',
    genres: ['Luta', 'Esporte'],
    summary: {
      pt: "Luta livre da WWE com o elenco de 2006 e o modo de carreira de uma temporada.",
      en: "WWE wrestling with the 2006 roster and a season-long career mode.",
    },
  },
  'kirby-amazing-mirror': {
    releasedAt: '2004-04-15',
    developer: 'HAL Laboratory',
    publisher: 'Nintendo',
    genres: ['Plataforma', 'Metroidvania'],
    summary: {
      pt: "Kirby, dividido em quatro, explora um labirinto de espelhos interligado.",
      en: "Kirby, split into four, explores an interconnected maze of mirrors.",
    },
  },
  'ace-combat-5': {
    releasedAt: '2004-10-21',
    developer: 'Namco',
    publisher: 'Namco',
    genres: ['Simulação de voo'],
    summary: {
      pt: "Combates aéreos com o esquadrão Wardog numa guerra entre Osea e Yuktobania.",
      en: "Air combat with Wardog squadron in a war between Osea and Yuktobania.",
    },
  },
  'pokemon-pinball-rs': {
    releasedAt: '2003-08-01',
    developer: 'Jupiter',
    publisher: 'Nintendo',
    genres: ['Arcade'],
    summary: {
      pt: "Pinball em que a bola captura e choca os Pokémon da região de Hoenn.",
      en: "Pinball where the ball catches and hatches the Pokémon of the Hoenn region.",
    },
  },
  'xenoblade-chronicles': {
    releasedAt: '2010-06-10',
    developer: 'Monolith Soft',
    publisher: 'Nintendo',
    genres: ['RPG'],
    summary: {
      pt: "Shulk empunha a espada Monado num mundo construído sobre os corpos de dois titãs.",
      en: "Shulk wields the Monado sword in a world built on the bodies of two titans.",
    },
  },
  'golden-sun': {
    releasedAt: '2001-08-01',
    developer: 'Camelot Software Planning',
    publisher: 'Nintendo',
    genres: ['RPG'],
    summary: {
      pt: "Isaac e seus amigos usam a Psinergia para impedir que os faróis elementais sejam acesos.",
      en: "Isaac and his friends use Psynergy to stop the elemental lighthouses from being lit.",
    },
  },
  'valkyrie-profile': {
    releasedAt: '1999-12-22',
    developer: 'tri-Ace',
    publisher: 'Enix',
    genres: ['RPG'],
    summary: {
      pt: "A valquíria Lenneth recruta as almas de guerreiros mortos para o Ragnarok.",
      en: "The valkyrie Lenneth recruits the souls of fallen warriors for Ragnarok.",
    },
  },
  'mega-man-x4': {
    releasedAt: '1997-08-01',
    developer: 'Capcom',
    publisher: 'Capcom',
    genres: ['Plataforma', 'Ação'],
    summary: {
      pt: "X ou Zero, à escolha, contra a rebelião da Repliforce.",
      en: "X or Zero, the player’s pick, against the Repliforce rebellion.",
    },
  },
  'crash-twinsanity': {
    releasedAt: '2004-09-28',
    developer: 'Traveller\'s Tales Oxford',
    publisher: 'Vivendi Universal Games',
    genres: ['Plataforma'],
    summary: {
      pt: "Crash e o Dr. Neo Cortex, obrigados a se aliar contra os Gêmeos Malvados.",
      en: "Crash and Dr. Neo Cortex forced to team up against the Evil Twins.",
    },
  },
  '13-sentinels': {
    releasedAt: '2019-11-28',
    developer: 'Vanillaware',
    publisher: 'Atlus',
    genres: ['Aventura', 'Estratégia em tempo real'],
    summary: {
      pt: "Treze estudantes, robôs gigantes e uma história contada fora de ordem, entre aventura e batalhas táticas.",
      en: "Thirteen students, giant robots and a story told out of order, between adventure and tactical battles.",
    },
  },
  'crackdown': {
    releasedAt: '2007-02-20',
    developer: 'Realtime Worlds',
    publisher: 'Microsoft Game Studios',
    genres: ['Ação', 'Mundo aberto'],
    summary: {
      pt: "Um agente que fica mais forte a cada crime combatido limpa Pacific City das gangues.",
      en: "An agent who grows stronger with every crime he fights clears Pacific City of its gangs.",
    },
  },
  'gears-of-war-judgment': {
    releasedAt: '2013-03-19',
    developer: 'People Can Fly',
    publisher: 'Microsoft Studios',
    genres: ['Tiro em terceira pessoa'],
    summary: {
      pt: "O esquadrão Kilo de Baird, julgado por um tribunal militar, nos primeiros dias da guerra contra os Locust.",
      en: "Baird’s Kilo squad, on trial before a military tribunal, in the first days of the war against the Locust.",
    },
  },
  'dragon-quest-viii': {
    releasedAt: '2004-11-27',
    developer: 'Level-5',
    publisher: 'Square Enix',
    genres: ['RPG'],
    summary: {
      pt: "Um guarda e seu rei, transformado em sapo, perseguem o bobo da corte Dhoulmagus pelo mundo.",
      en: "A guard and his king, turned into a toad, pursue the jester Dhoulmagus across the world.",
    },
  },
  'pokemon-legends-arceus': {
    releasedAt: '2022-01-28',
    developer: 'Game Freak',
    publisher: 'Nintendo',
    genres: ['RPG', 'Ação e aventura'],
    summary: {
      pt: "A região de Hisui no passado, com Pokémon soltos em áreas abertas, para estudar e capturar.",
      en: "The Hisui region long ago, with Pokémon roaming open areas to study and catch.",
    },
  },
  'ridge-racer-6': {
    releasedAt: '2005-11-22',
    developer: 'Namco',
    publisher: 'Namco',
    genres: ['Corrida'],
    summary: {
      pt: "Corridas de derrapagem com o nitro, num mapa de mais de duzentos eventos.",
      en: "Drift racing with nitrous, across a map of more than two hundred events.",
    },
  },
  'castlevania-hod': {
    releasedAt: '2010-08-04',
    developer: 'Konami',
    publisher: 'Konami',
    genres: ['Metroidvania'],
    summary: {
      pt: "Heróis de toda a série exploram juntos, em até seis jogadores, um castelo visto inteiro na tela.",
      en: "Heroes from across the series explore together, up to six players, a castle seen whole on screen.",
    },
  },
  'pgr2': {
    releasedAt: '2003-11-18',
    developer: 'Bizarre Creations',
    publisher: 'Microsoft Game Studios',
    genres: ['Corrida'],
    summary: {
      pt: "Corridas por ruas de cidades reais, em que estilo ao volante vale pontos, os Kudos.",
      en: "Racing through real city streets, where style at the wheel earns points, the Kudos.",
    },
  },
  'fight-night-champion': {
    releasedAt: '2011-03-15',
    developer: 'EA Canada',
    publisher: 'EA Sports',
    genres: ['Esporte', 'Luta'],
    summary: {
      pt: "Boxe com os golpes no analógico e um modo história sobre a carreira de Andre Bishop.",
      en: "Boxing with punches on the analogue stick and a story mode about Andre Bishop’s career.",
    },
  },
  'forza-motorsport-3': {
    releasedAt: '2009-10-27',
    developer: 'Turn 10 Studios',
    publisher: 'Microsoft Game Studios',
    genres: ['Corrida'],
    summary: {
      pt: "Simulação de corrida com mais de quatrocentos carros e um botão para voltar no tempo.",
      en: "Racing simulation with more than four hundred cars and a button to rewind time.",
    },
  },
  'cod2-big-red-one': {
    releasedAt: '2005-11-01',
    developer: 'Treyarch',
    publisher: 'Activision',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: "A Primeira Divisão de Infantaria dos EUA, da África do Norte à Alemanha, na Segunda Guerra.",
      en: "The US 1st Infantry Division, from North Africa to Germany, in the Second World War.",
    },
  },
  '007-everything-or-nothing': {
    releasedAt: '2004-02-17',
    developer: 'EA Redwood Shores',
    publisher: 'Electronic Arts',
    genres: ['Tiro em terceira pessoa'],
    summary: {
      pt: "Uma aventura original de James Bond com o rosto e a voz de Pierce Brosnan.",
      en: "An original James Bond adventure with Pierce Brosnan’s face and voice.",
    },
  },
  'ridge-racer-v': {
    releasedAt: '2000-03-04',
    developer: 'Namco',
    publisher: 'Namco',
    genres: ['Corrida'],
    summary: {
      pt: "Derrapagens pelas ruas de Ridge City, entre os primeiros jogos do PlayStation 2.",
      en: "Drifting through the streets of Ridge City, among the first PlayStation 2 games.",
    },
  },
  'ssf2t-hd-remix': {
    releasedAt: '2008-11-26',
    developer: 'Backbone Entertainment',
    publisher: 'Capcom',
    genres: ['Luta'],
    summary: {
      pt: "Super Street Fighter II Turbo redesenhado em alta resolução e com o equilíbrio revisto.",
      en: "Super Street Fighter II Turbo redrawn in high resolution and rebalanced.",
    },
  },
  'hyrule-warriors-aoi': {
    releasedAt: '2025-11-06',
    developer: 'Koei Tecmo',
    publisher: 'Nintendo',
    genres: ['Ação', 'Hack and slash'],
    summary: {
      pt: "A Guerra do Selamento contada por Zelda, presa no passado de Hyrule, em batalhas contra exércitos inteiros.",
      en: "The Imprisoning War told through Zelda, stranded in Hyrule’s past, in battles against whole armies.",
    },
  },
  'ssx-2012': {
    releasedAt: '2012-02-28',
    developer: 'EA Canada',
    publisher: 'Electronic Arts',
    genres: ['Esporte'],
    summary: {
      pt: "Snowboard em montanhas reais do mundo todo, descendo picos inteiros de helicóptero até a base.",
      en: "Snowboarding across real mountains around the world, dropping from a helicopter down entire peaks.",
    },
  },
  'sin-and-punishment': {
    releasedAt: '2000-11-21',
    developer: 'Treasure',
    publisher: 'Nintendo',
    genres: ['Tiro', 'Trilho'],
    summary: {
      pt: "Tiro sobre trilhos no Japão do futuro, com mira livre e espada para rebater projéteis.",
      en: "A rail shooter in a future Japan, with free aiming and a sword to bat projectiles back.",
    },
  },
  'einhander': {
    releasedAt: '1997-11-20',
    developer: 'Square',
    publisher: 'Square',
    genres: ['Tiro', 'Arcade'],
    summary: {
      pt: "Nave de rolagem lateral que arranca as armas dos inimigos abatidos e as usa contra eles.",
      en: "A side-scrolling shooter whose ship tears the weapons off downed enemies and turns them on the rest.",
    },
  },
  'resident-evil-3': {
    releasedAt: '1999-09-22',
    developer: 'Capcom',
    publisher: 'Capcom',
    genres: ['Survival horror'],
    summary: {
      pt: "Jill Valentine foge de Raccoon City perseguida pelo Nemesis.",
      en: "Jill Valentine escapes Raccoon City, hunted by the Nemesis.",
    },
  },
  'rogue-galaxy': {
    releasedAt: '2005-12-08',
    developer: 'Level-5',
    publisher: 'Sony Computer Entertainment',
    genres: ['RPG de ação'],
    summary: {
      pt: "Jaster vira pirata espacial e cruza planetas inteiros em combates em tempo real.",
      en: "Jaster becomes a space pirate and crosses whole planets in real-time combat.",
    },
  },
  'crash-bandicoot-2': {
    releasedAt: '1997-10-31',
    developer: 'Naughty Dog',
    publisher: 'Sony Computer Entertainment',
    genres: ['Plataforma'],
    summary: {
      pt: "Crash recolhe cristais a pedido do Dr. Neo Cortex, que diz querer salvar o mundo.",
      en: "Crash gathers crystals for Dr. Neo Cortex, who claims he wants to save the world.",
    },
  },
  'crash-wrath-of-cortex': {
    releasedAt: '2001-10-29',
    developer: 'Traveller\'s Tales',
    publisher: 'Universal Interactive',
    genres: ['Plataforma'],
    summary: {
      pt: "Crash enfrenta Crunch e as máscaras elementais criadas por Cortex e Uka Uka.",
      en: "Crash faces Crunch and the elemental masks created by Cortex and Uka Uka.",
    },
  },
  'project-gotham-racing': {
    releasedAt: '2001-11-15',
    developer: 'Bizarre Creations',
    publisher: 'Microsoft',
    genres: ['Corrida'],
    summary: {
      pt: "Corridas por Londres, Nova York, São Francisco e Tóquio, com pontos por estilo ao volante.",
      en: "Racing through London, New York, San Francisco and Tokyo, with points for style at the wheel.",
    },
  },
  'perfect-dark-zero': {
    releasedAt: '2005-11-22',
    developer: 'Rare',
    publisher: 'Microsoft Game Studios',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: "Joanna Dark começa como caçadora de recompensas, num prólogo de Perfect Dark.",
      en: "Joanna Dark starts out as a bounty hunter, in a prequel to Perfect Dark.",
    },
  },
  'kameo': {
    releasedAt: '2005-11-22',
    developer: 'Rare',
    publisher: 'Microsoft Game Studios',
    genres: ['Ação e aventura'],
    summary: {
      pt: "A princesa elfa Kameo se transforma em guerreiros elementais para resgatar a família.",
      en: "Elf princess Kameo turns into elemental warriors to rescue her family.",
    },
  },
  'gran-turismo-5': {
    releasedAt: '2010-11-24',
    developer: 'Polyphony Digital',
    publisher: 'Sony Computer Entertainment',
    genres: ['Corrida'],
    summary: {
      pt: "Simulação de corrida com mais de mil carros, rali, karts e o circuito de Nürburgring.",
      en: "Racing simulation with more than a thousand cars, rally, karts and the Nürburgring.",
    },
  },
  'mega-man-x6': {
    releasedAt: '2001-11-29',
    developer: 'Capcom',
    publisher: 'Capcom',
    genres: ['Plataforma', 'Ação'],
    summary: {
      pt: "X enfrenta o Gate e os Nightmares depois da queda da colônia Eurasia.",
      en: "X takes on Gate and the Nightmares after the fall of the Eurasia colony.",
    },
  },
  'sonic-riders': {
    releasedAt: '2006-02-21',
    developer: 'Sonic Team',
    publisher: 'Sega',
    genres: ['Corrida'],
    summary: {
      pt: "Sonic e os amigos correm em pranchas flutuantes contra os Babylon Rogues.",
      en: "Sonic and friends race on hoverboards against the Babylon Rogues.",
    },
  },
  'dragon-age-origins': {
    releasedAt: '2009-11-03',
    developer: 'BioWare',
    publisher: 'Electronic Arts',
    genres: ['RPG'],
    summary: {
      pt: "Um Guardião Cinzento reúne aliados em Ferelden contra a Praga e a horda das trevas.",
      en: "A Grey Warden gathers allies across Ferelden against the Blight and the darkspawn.",
    },
  },
  'gears-of-war-3': {
    releasedAt: '2011-09-20',
    developer: 'Epic Games',
    publisher: 'Microsoft Studios',
    genres: ['Tiro em terceira pessoa'],
    summary: {
      pt: "Marcus Fenix e o esquadrão Delta no fim da guerra contra os Locust e os Lambent.",
      en: "Marcus Fenix and Delta squad at the end of the war against the Locust and the Lambent.",
    },
  },
  'table-tennis': {
    releasedAt: '2006-05-23',
    developer: 'Rockstar San Diego',
    publisher: 'Rockstar Games',
    genres: ['Esporte'],
    summary: {
      pt: "Tênis de mesa com efeito na bola e trocas de bola que esquentam ponto a ponto.",
      en: "Table tennis with spin on the ball and rallies that heat up point by point.",
    },
  },
  'xenogears': {
    releasedAt: '1998-02-11',
    developer: 'Square',
    publisher: 'Square',
    genres: ['RPG'],
    summary: {
      pt: "Fei Fong Wong e robôs gigantes, os Gears, no meio de uma guerra entre duas nações.",
      en: "Fei Fong Wong and giant robots, the Gears, caught in a war between two nations.",
    },
  },
  'true-crime-nyc': {
    releasedAt: '2005-11-15',
    developer: 'Luxoflux',
    publisher: 'Activision',
    genres: ['Ação e aventura', 'Mundo aberto'],
    summary: {
      pt: "Marcus Reed, ex-criminoso que virou policial, numa Nova York aberta.",
      en: "Marcus Reed, a former criminal turned cop, in an open New York City.",
    },
  },
  'knack-2': {
    releasedAt: '2017-09-05',
    developer: 'SIE Japan Studio',
    publisher: 'Sony Interactive Entertainment',
    genres: ['Plataforma', 'Ação'],
    summary: {
      pt: "Knack cresce e encolhe juntando relíquias, agora com cooperativo para dois.",
      en: "Knack grows and shrinks by gathering relics, now with two-player co-op.",
    },
  },
  'knack': {
    releasedAt: '2013-11-15',
    developer: 'SIE Japan Studio',
    publisher: 'Sony Computer Entertainment',
    genres: ['Plataforma', 'Ação'],
    summary: {
      pt: "Um ser feito de relíquias antigas cresce a cada peça que junta, contra os goblins.",
      en: "A creature made of ancient relics grows with every piece it gathers, against the goblins.",
    },
  },
  'armored-core-4': {
    releasedAt: '2006-12-21',
    developer: 'FromSoftware',
    publisher: 'FromSoftware',
    genres: ['Ação'],
    summary: {
      pt: "Robôs de combate montados peça por peça numa guerra de corporações.",
      en: "Combat mechs assembled part by part in a war between corporations.",
    },
  },
  'zone-of-the-enders': {
    releasedAt: '2001-03-01',
    developer: 'Konami',
    publisher: 'Konami',
    genres: ['Ação'],
    summary: {
      pt: "O garoto Leo pilota o robô Jehuty para fugir de uma colônia em Júpiter.",
      en: "Young Leo pilots the robot Jehuty to escape a colony orbiting Jupiter.",
    },
  },
  'mega-man-x5': {
    releasedAt: '2000-11-30',
    developer: 'Capcom',
    publisher: 'Capcom',
    genres: ['Plataforma', 'Ação'],
    summary: {
      pt: "X e Zero têm 16 horas para impedir que a colônia Eurasia caia na Terra.",
      en: "X and Zero have sixteen hours to stop the Eurasia colony from crashing into Earth.",
    },
  },
  'goldeneye-reloaded': {
    releasedAt: '2011-11-01',
    developer: 'Eurocom',
    publisher: 'Activision',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: "A refilmagem de 2010 de GoldenEye com Daniel Craig, em alta definição e com missões extras.",
      en: "The 2010 GoldenEye reimagining with Daniel Craig, in high definition with extra missions.",
    },
  },
  'haunting-ground': {
    releasedAt: '2005-04-21',
    developer: 'Capcom',
    publisher: 'Capcom',
    genres: ['Survival horror'],
    summary: {
      pt: "Fiona acorda presa num castelo e foge dos perseguidores com a ajuda da cadela Hewie.",
      en: "Fiona wakes up trapped in a castle and flees her pursuers with the help of Hewie the dog.",
    },
  },
  'mk-vs-dc': {
    releasedAt: '2008-11-16',
    developer: 'Midway Games',
    publisher: 'Midway Games',
    genres: ['Luta'],
    summary: {
      pt: "Os lutadores de Mortal Kombat contra os heróis e vilões da DC.",
      en: "The Mortal Kombat fighters against the heroes and villains of DC.",
    },
  },
  'shadows-of-the-empire': {
    releasedAt: '1996-12-03',
    developer: 'LucasArts',
    publisher: 'Nintendo',
    genres: ['Ação'],
    summary: {
      pt: "Dash Rendar entre os filmes O Império Contra-Ataca e O Retorno de Jedi, de Hoth a Coruscant.",
      en: "Dash Rendar between The Empire Strikes Back and Return of the Jedi, from Hoth to Coruscant.",
    },
  },
  'far-cry-instincts': {
    releasedAt: '2005-09-27',
    developer: 'Ubisoft Montreal',
    publisher: 'Ubisoft',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: "Jack Carver ganha instintos animais numa ilha tropical tomada por mercenários.",
      en: "Jack Carver gains animal instincts on a tropical island overrun by mercenaries.",
    },
  },
  'far-cry-instincts-predator': {
    releasedAt: '2006-03-28',
    developer: 'Ubisoft Montreal',
    publisher: 'Ubisoft',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: "Far Cry Instincts e a continuação Evolution juntos, refeitos para o Xbox 360.",
      en: "Far Cry Instincts and its sequel Evolution together, remade for the Xbox 360.",
    },
  },
  'the-warriors': {
    releasedAt: '2005-10-17',
    developer: 'Rockstar Toronto',
    publisher: 'Rockstar Games',
    genres: ['Ação', 'Luta'],
    summary: {
      pt: "A gangue do filme de 1979 atravessa Nova York de volta a Coney Island, briga por briga.",
      en: "The gang from the 1979 film crosses New York back to Coney Island, one brawl at a time.",
    },
  },
  'yoshis-story': {
    releasedAt: '1997-12-21',
    developer: 'Nintendo EAD',
    publisher: 'Nintendo',
    genres: ['Plataforma'],
    summary: {
      pt: "Os Yoshis atravessam um livro ilustrado para recuperar a Árvore da Felicidade.",
      en: "The Yoshis cross a pop-up storybook to win back the Super Happy Tree.",
    },
  },
  'def-jam-vendetta': {
    releasedAt: '2003-04-01',
    developer: 'EA Canada',
    publisher: 'EA Sports Big',
    genres: ['Luta', 'Esporte'],
    summary: {
      pt: "Luta livre com rappers da Def Jam num circuito clandestino.",
      en: "Wrestling with Def Jam rappers in an underground circuit.",
    },
  },
  'shadow-of-rome': {
    releasedAt: '2005-02-08',
    developer: 'Capcom',
    publisher: 'Capcom',
    genres: ['Ação'],
    summary: {
      pt: "Gladiadores na arena e intriga no Senado após o assassinato de Júlio César.",
      en: "Gladiators in the arena and intrigue in the Senate after the murder of Julius Caesar.",
    },
  },
  'rock-band-3': {
    releasedAt: '2010-10-26',
    developer: 'Harmonix',
    publisher: 'MTV Games',
    genres: ['Ritmo'],
    summary: {
      pt: "Banda de rock com guitarra, baixo, bateria, voz e, pela primeira vez, teclado.",
      en: "A rock band with guitar, bass, drums, vocals and, for the first time, keys.",
    },
  },
  'bayonetta-3': {
    releasedAt: '2022-10-28',
    developer: 'PlatinumGames',
    publisher: 'Nintendo',
    genres: ['Ação', 'Hack and slash'],
    summary: {
      pt: "Bayonetta atravessa o multiverso e invoca demônios gigantes contra os Homunculi.",
      en: "Bayonetta crosses the multiverse and summons giant demons against the Homunculi.",
    },
  },
  'shadow-tower': {
    releasedAt: '1998-06-25',
    developer: 'FromSoftware',
    publisher: 'FromSoftware',
    genres: ['RPG de ação'],
    summary: {
      pt: "Masmorras em primeira pessoa numa torre amaldiçoada, com equipamento que se desgasta.",
      en: "First-person dungeons in a cursed tower, with gear that wears out.",
    },
  },
  'infinite-undiscovery': {
    releasedAt: '2008-09-02',
    developer: 'tri-Ace',
    publisher: 'Square Enix',
    genres: ['RPG de ação'],
    summary: {
      pt: "Capell, confundido com um herói, luta para cortar as correntes que prendem a lua.",
      en: "Capell, mistaken for a hero, fights to cut the chains that bind the moon.",
    },
  },
  'gh-warriors-of-rock': {
    releasedAt: '2010-09-28',
    developer: 'Neversoft',
    publisher: 'Activision',
    genres: ['Ritmo'],
    summary: {
      pt: "Guitar Hero com um modo história narrado por Gene Simmons sobre guerreiros do rock.",
      en: "Guitar Hero with a story mode narrated by Gene Simmons about warriors of rock.",
    },
  },
  'wwf-no-mercy': {
    releasedAt: '2000-11-17',
    developer: 'AKI Corporation',
    publisher: 'THQ',
    genres: ['Luta', 'Esporte'],
    summary: {
      pt: "Luta livre da WWF com um modo de carreira cheio de caminhos e um editor de lutadores.",
      en: "WWF wrestling with a branching career mode and a wrestler editor.",
    },
  },
  'halo-reach': {
    releasedAt: '2010-09-14',
    developer: 'Bungie',
    publisher: 'Microsoft Game Studios',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: "O Esquadrão Noble na queda do planeta Reach, logo antes de Halo: Combat Evolved.",
      en: "Noble Team in the fall of the planet Reach, just before Halo: Combat Evolved.",
    },
  },
  'god-hand': {
    releasedAt: '2006-09-14',
    developer: 'Clover Studio',
    publisher: 'Capcom',
    genres: ['Ação', 'Luta'],
    summary: {
      pt: "Gene usa o braço divino para derrotar demônios com combos montados pelo jogador.",
      en: "Gene uses a divine arm to beat demons with combos the player assembles.",
    },
  },
  'mario-party': {
    releasedAt: '1998-12-18',
    developer: 'Hudson Soft',
    publisher: 'Nintendo',
    genres: ['Festa'],
    summary: {
      pt: "Tabuleiro com minijogos entre cada rodada, para quatro jogadores.",
      en: "A board game with minigames between rounds, for four players.",
    },
  },
  'twisted-metal-black': {
    releasedAt: '2001-06-18',
    developer: 'Incognito Entertainment',
    publisher: 'Sony Computer Entertainment',
    genres: ['Ação'],
    summary: {
      pt: "Combate entre carros armados, com pilotos fugidos de um hospício.",
      en: "Armed car combat, with drivers escaped from an asylum.",
    },
  },
  'gta-iv': {
    releasedAt: '2008-04-29',
    developer: 'Rockstar North',
    publisher: 'Rockstar Games',
    genres: ['Ação e aventura', 'Mundo aberto'],
    summary: {
      pt: "Niko Bellic chega a Liberty City atrás do sonho americano e de um acerto de contas.",
      en: "Niko Bellic arrives in Liberty City chasing the American dream and an old score.",
    },
  },
  'ridge-racer-type-4': {
    releasedAt: '1998-12-03',
    developer: 'Namco',
    publisher: 'Namco',
    genres: ['Corrida'],
    summary: {
      pt: "Uma temporada de corridas por equipes, com mais de trezentos carros para liberar.",
      en: "A season of team racing, with more than three hundred cars to unlock.",
    },
  },
  'mario-luigi-brothership': {
    releasedAt: '2024-11-07',
    developer: 'Acquire',
    publisher: 'Nintendo',
    genres: ['RPG'],
    summary: {
      pt: "Os irmãos navegam numa ilha-navio para reconectar as ilhas de Concordia.",
      en: "The brothers sail on an island-ship to reconnect the islands of Concordia.",
    },
  },
  'soulcalibur-iv': {
    releasedAt: '2008-07-29',
    developer: 'Project Soul',
    publisher: 'Namco Bandai Games',
    genres: ['Luta'],
    summary: {
      pt: "Luta com armas em 3D, com Darth Vader e Yoda como convidados.",
      en: "Weapons-based 3D fighting, with Darth Vader and Yoda as guests.",
    },
  },
  'metal-gear-solid': {
    releasedAt: '1998-09-03',
    developer: 'Konami',
    publisher: 'Konami',
    genres: ['Ação', 'Furtividade'],
    summary: {
      pt: "Solid Snake se infiltra em Shadow Moses para deter a FOXHOUND e o Metal Gear REX.",
      en: "Solid Snake infiltrates Shadow Moses to stop FOXHOUND and Metal Gear REX.",
    },
  },
  'f-zero-x': {
    releasedAt: '1998-07-14',
    developer: 'Nintendo EAD',
    publisher: 'Nintendo',
    genres: ['Corrida'],
    summary: {
      pt: "Trinta naves por corrida a mais de mil quilômetros por hora, a sessenta quadros por segundo.",
      en: "Thirty machines per race at over a thousand kilometres an hour, at sixty frames per second.",
    },
  },
  'parasite-eve': {
    releasedAt: '1998-03-29',
    developer: 'Square',
    publisher: 'Square',
    genres: ['RPG', 'Survival horror'],
    summary: {
      pt: "A policial Aya Brea enfrenta Eve, uma ameaça que nasce nas mitocôndrias, em Nova York.",
      en: "Police officer Aya Brea faces Eve, a threat born in the mitochondria, in New York.",
    },
  },
  'star-fox-snes': {
    releasedAt: '1993-02-21',
    developer: 'Nintendo EAD',
    publisher: 'Nintendo',
    genres: ['Tiro', 'Trilho'],
    summary: {
      pt: "Fox McCloud e a equipe Star Fox em naves de polígonos, com o chip Super FX.",
      en: "Fox McCloud and the Star Fox team in polygon ships, powered by the Super FX chip.",
    },
  },
  'civilization-revolution': {
    releasedAt: '2008-07-08',
    developer: 'Firaxis Games',
    publisher: '2K Games',
    genres: ['Estratégia'],
    summary: {
      pt: "Uma civilização da Idade da Pedra à era espacial, em partidas mais curtas, feitas para console.",
      en: "A civilisation from the Stone Age to the space age, in shorter games built for consoles.",
    },
  },
  'earthbound': {
    releasedAt: '1994-08-27',
    developer: 'Ape e HAL Laboratory',
    publisher: 'Nintendo',
    genres: ['RPG'],
    summary: {
      pt: "Ness e os amigos atravessam uma América dos anos 1990 contra o alienígena Giygas.",
      en: "Ness and his friends cross a 1990s America against the alien Giygas.",
    },
  },
  'splatoon': {
    releasedAt: '2015-05-28',
    developer: 'Nintendo EAD',
    publisher: 'Nintendo',
    genres: ['Tiro em terceira pessoa'],
    summary: {
      pt: "Inklings pintam o chão com tinta em batalhas de quatro contra quatro.",
      en: "Inklings cover the ground in ink in four-against-four battles.",
    },
  },
  'fire-emblem-fates': {
    releasedAt: '2015-06-25',
    developer: 'Intelligent Systems',
    publisher: 'Nintendo',
    genres: ['RPG tático'],
    summary: {
      pt: "Corrin escolhe entre a família de sangue e a família que o criou, em batalhas táticas.",
      en: "Corrin chooses between a birth family and the family that raised them, in tactical battles.",
    },
  },
  'burnout-3': {
    releasedAt: '2004-09-07',
    developer: 'Criterion Games',
    publisher: 'Electronic Arts',
    genres: ['Corrida'],
    summary: {
      pt: "Corridas em que tirar os rivais da pista com batidas enche a barra de nitro.",
      en: "Racing where knocking rivals off the road fills the boost bar.",
    },
  },
  'otogi': {
    releasedAt: '2002-12-12',
    developer: 'FromSoftware',
    publisher: 'FromSoftware',
    genres: ['Ação', 'Hack and slash'],
    summary: {
      pt: "Raikoh, guerreiro morto e trazido de volta, purifica o Japão feudal de demônios.",
      en: "Raikoh, a dead warrior brought back, cleanses feudal Japan of demons.",
    },
  },
  'crackdown-2': {
    releasedAt: '2010-07-06',
    developer: 'Ruffian Games',
    publisher: 'Microsoft Game Studios',
    genres: ['Ação', 'Mundo aberto'],
    summary: {
      pt: "Os agentes voltam a Pacific City, agora tomada por mutantes que saem à noite.",
      en: "The agents return to Pacific City, now overrun by mutants that come out at night.",
    },
  },
  'splatterhouse': {
    releasedAt: '2010-11-23',
    developer: 'BottleRocket e Namco Bandai',
    publisher: 'Namco Bandai Games',
    genres: ['Ação', 'Hack and slash'],
    summary: {
      pt: "Rick veste a Máscara do Terror para resgatar a namorada de uma mansão cheia de monstros.",
      en: "Rick puts on the Terror Mask to rescue his girlfriend from a mansion full of monsters.",
    },
  },
  '50-cent-blood-on-the-sand': {
    releasedAt: '2009-02-24',
    developer: 'Swordfish Studios',
    publisher: 'THQ',
    genres: ['Tiro em terceira pessoa'],
    summary: {
      pt: "50 Cent e a G-Unit perseguem uma caveira cravejada de diamantes no Oriente Médio.",
      en: "50 Cent and G-Unit chase a diamond-encrusted skull through the Middle East.",
    },
  },
  'mischief-makers': {
    releasedAt: '1997-06-27',
    developer: 'Treasure',
    publisher: 'Enix',
    genres: ['Plataforma'],
    summary: {
      pt: "A robô Marina agarra, sacode e arremessa inimigos para resgatar seu criador.",
      en: "Robot Marina grabs, shakes and throws enemies to rescue her creator.",
    },
  },
  'ogre-battle-64': {
    releasedAt: '1999-07-14',
    developer: 'Quest',
    publisher: 'Nintendo',
    genres: ['RPG tático', 'Estratégia'],
    summary: {
      pt: "Magnus lidera unidades por um mapa de guerra em tempo real numa rebelião contra o reino.",
      en: "Magnus leads units across a real-time war map in a rebellion against the realm.",
    },
  },
  'hydro-thunder-hurricane': {
    releasedAt: '2010-07-28',
    developer: 'Vector Unit',
    publisher: 'Microsoft Game Studios',
    genres: ['Corrida', 'Arcade'],
    summary: {
      pt: "Corridas de lancha em pistas cheias de saltos, atalhos e ondas.",
      en: "Speedboat racing on tracks full of jumps, shortcuts and waves.",
    },
  },
  'klonoa': {
    releasedAt: '1997-12-11',
    developer: 'Namco',
    publisher: 'Namco',
    genres: ['Plataforma'],
    summary: {
      pt: "Klonoa agarra inimigos com o anel do vento para atravessar o mundo dos sonhos.",
      en: "Klonoa grabs enemies with his wind ring to cross the world of dreams.",
    },
  },
  'jet-force-gemini': {
    releasedAt: '1999-10-11',
    developer: 'Rare',
    publisher: 'Nintendo',
    genres: ['Tiro em terceira pessoa'],
    summary: {
      pt: "Juno, Vela e o cão Lupus enfrentam o exército de insetos de Mizar.",
      en: "Juno, Vela and Lupus the dog take on Mizar’s insect army.",
    },
  },
  'aerogauge': {
    releasedAt: '1997-12-19',
    developer: 'Locomotive',
    publisher: 'ASCII Entertainment',
    genres: ['Corrida', 'Futurista'],
    summary: {
      pt: "Corrida futurista com naves que flutuam sobre a pista, em alta velocidade.",
      en: "Futuristic racing in machines that hover over the track at high speed.",
    },
  },
  'aidyn-chronicles': {
    releasedAt: '2001-03-20',
    developer: 'H2O Entertainment',
    publisher: 'THQ',
    genres: ['RPG'],
    summary: {
      pt: "O escudeiro Alaron cruza o reino de Gwernia em busca da cura para um ferimento mágico.",
      en: "The squire Alaron crosses the kingdom of Gwernia seeking a cure for a magical wound.",
    },
  },
  'automobili-lamborghini': {
    releasedAt: '1997-11-22',
    developer: 'Titus France',
    publisher: 'Titus France',
    genres: ['Corrida'],
    summary: {
      pt: "Corridas com Lamborghinis e outros superesportivos da época, também em tela dividida.",
      en: "Racing Lamborghinis and other supercars of the era, split screen included.",
    },
  },
  'beetle-adventure-racing': {
    releasedAt: '1999-03-23',
    developer: 'Paradigm Entertainment',
    publisher: 'Electronic Arts',
    genres: ['Corrida'],
    summary: {
      pt: "O New Beetle da Volkswagen em pistas cheias de atalhos e caminhos secretos.",
      en: "Volkswagen's New Beetle on tracks full of shortcuts and secret paths.",
    },
  },
  'blast-corps': {
    releasedAt: '1997-03-21',
    developer: 'Rare',
    publisher: 'Nintendo',
    genres: ['Ação', 'Quebra-cabeça'],
    summary: {
      pt: "Uma equipe de demolição abre caminho para um caminhão de mísseis nucleares desgovernado.",
      en: "A demolition crew clears the way for a runaway nuclear missile carrier.",
    },
  },
  'bomberman-64': {
    releasedAt: '1997-09-26',
    developer: 'Hudson Soft',
    publisher: 'Hudson Soft',
    genres: ['Ação', 'Quebra-cabeça'],
    summary: {
      pt: "Bomberman em mundos 3D contra Altair, com bombas que crescem, rolam e podem ser arremessadas.",
      en: "Bomberman in 3D worlds against Altair, with bombs that grow, roll and can be thrown.",
    },
  },
  'bomberman-hero': {
    releasedAt: '1998-04-30',
    developer: 'A.I',
    publisher: 'Hudson Soft',
    genres: ['Plataforma', 'Ação'],
    summary: {
      pt: "Bomberman parte para resgatar a princesa Millian em fases de plataforma em 3D.",
      en: "Bomberman sets out to rescue Princess Millian in 3D platforming stages.",
    },
  },
  'castlevania-lod': {
    releasedAt: '1999-12-08',
    developer: 'Konami Computer Entertainment Kobe',
    publisher: 'Konami',
    genres: ['Ação', 'Aventura'],
    summary: {
      pt: "Cornell, um homem-lobo, invade o castelo de Drácula oito anos antes do Castlevania de 1999 para N64.",
      en: "Cornell, a werewolf, storms Dracula's castle eight years before the 1999 Castlevania for N64.",
    },
  },
  'harvest-moon-64': {
    releasedAt: '1999-02-05',
    developer: 'Victor Interactive Software',
    publisher: 'Pack-In Soft',
    genres: ['Simulação'],
    summary: {
      pt: "Um jovem herda a fazenda do avô e divide os dias entre plantação, animais e a vida na vila.",
      en: "A young man inherits his grandfather's farm and splits his days between crops, animals and village life.",
    },
  },
  'killer-instinct-gold': {
    releasedAt: '1996-11-25',
    developer: 'Rare',
    publisher: 'Nintendo',
    genres: ['Luta'],
    summary: {
      pt: "A versão de Nintendo 64 de Killer Instinct 2, com combos longos e golpes finais Ultra.",
      en: "The Nintendo 64 version of Killer Instinct 2, with long combos and Ultra finishers.",
    },
  },
  'quest-64': {
    releasedAt: '1998-06-10',
    developer: 'Imagineer',
    publisher: 'THQ',
    genres: ['RPG'],
    summary: {
      pt: "O aprendiz de mago Brian procura o pai e um livro roubado, e aprende magia com os quatro elementos.",
      en: "Apprentice mage Brian searches for his father and a stolen book, learning magic from the four elements.",
    },
  },
  'rocket-robot-on-wheels': {
    releasedAt: '1999-11-12',
    developer: 'Sucker Punch Productions',
    publisher: 'Ubi Soft',
    genres: ['Plataforma'],
    summary: {
      pt: "Um robô de uma roda só conserta um parque de diversões sabotado pelo guaxinim Jojo.",
      en: "A one-wheeled robot repairs an amusement park sabotaged by Jojo the raccoon.",
    },
  },
  'rush-2': {
    releasedAt: '1998-11-11',
    developer: 'Atari Games',
    publisher: 'Midway',
    genres: ['Corrida', 'Arcade'],
    summary: {
      pt: "Corridas arcade por cidades americanas, com saltos enormes e atalhos escondidos.",
      en: "Arcade racing through American cities, with huge jumps and hidden shortcuts.",
    },
  },
  'rogue-squadron': {
    releasedAt: '1998-12-08',
    developer: 'Factor 5',
    publisher: 'LucasArts',
    genres: ['Ação', 'Simulação de voo'],
    summary: {
      pt: "Luke Skywalker e Wedge Antilles lideram o Esquadrão Rogue em missões de X-wing entre os filmes.",
      en: "Luke Skywalker and Wedge Antilles lead Rogue Squadron in X-wing missions set between the films.",
    },
  },
  'starcraft-64': {
    releasedAt: '2000-06-13',
    developer: 'Blizzard Entertainment e Mass Media',
    publisher: 'Nintendo',
    genres: ['Estratégia em tempo real'],
    summary: {
      pt: "O StarCraft do PC, com a expansão Brood War, adaptado ao controle do Nintendo 64.",
      en: "The PC StarCraft, Brood War expansion included, adapted to the Nintendo 64 controller.",
    },
  },
  'super-robot-wars-64': {
    releasedAt: '1999-10-29',
    developer: 'AI',
    publisher: 'Banpresto',
    genres: ['RPG tático'],
    summary: {
      pt: "Robôs de vários animes, de Gundam a Mazinger, lado a lado num RPG tático lançado só no Japão.",
      en: "Robots from many anime, from Gundam to Mazinger, side by side in a tactics RPG released only in Japan.",
    },
  },
  'wcw-vs-nwo-world-tour': {
    releasedAt: '1997-12-02',
    developer: 'AKI Corporation e Asmik Ace',
    publisher: 'THQ',
    genres: ['Luta', 'Esporte'],
    summary: {
      pt: "Luta livre da WCW de 1997, com o sistema de agarrões que a AKI levaria depois a WWF No Mercy.",
      en: "WCW wrestling from 1997, with the grappling system AKI later carried into WWF No Mercy.",
    },
  },
  'ape-escape': {
    releasedAt: '1999-06-22',
    developer: 'Sony Computer Entertainment Japan',
    publisher: 'Sony Computer Entertainment',
    genres: ['Plataforma'],
    summary: {
      pt: "Spike captura macacos espalhados pela história, no primeiro jogo que exigia o controle DualShock.",
      en: "Spike catches monkeys scattered through history, in the first game to require the DualShock controller.",
    },
  },
  'hercules-ps1': {
    releasedAt: '1997-07-03',
    developer: 'Eurocom',
    publisher: 'Virgin Interactive',
    genres: ['Plataforma', 'Ação'],
    summary: {
      pt: "Hércules treina com Filoctetes e enfrenta Hades em fases inspiradas no filme da Disney.",
      en: "Hercules trains with Phil and takes on Hades in stages drawn from the Disney film.",
    },
  },
  'medal-of-honor': {
    releasedAt: '1999-11-10',
    developer: 'DreamWorks Interactive',
    publisher: 'Electronic Arts',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: "O tenente Jimmy Patterson age atrás das linhas alemãs na Segunda Guerra, num jogo idealizado por Steven Spielberg.",
      en: "Lieutenant Jimmy Patterson operates behind German lines in World War II, in a game conceived by Steven Spielberg.",
    },
  },
  'medievil': {
    releasedAt: '1998-10-09',
    developer: 'SCE Cambridge Studio',
    publisher: 'Sony Computer Entertainment',
    genres: ['Ação', 'Aventura'],
    summary: {
      pt: "Sir Daniel Fortesque, cavaleiro morto na primeira batalha, volta do túmulo cem anos depois para deter Zarok.",
      en: "Sir Daniel Fortesque, a knight who fell in the first battle, rises from the grave a century later to stop Zarok.",
    },
  },
  'ridge-racer': {
    releasedAt: '1994-12-03',
    developer: 'Namco',
    publisher: 'Namco',
    genres: ['Corrida', 'Arcade'],
    summary: {
      pt: "Corrida arcade de derrapagens que chegou junto com o PlayStation no Japão.",
      en: "Drift-heavy arcade racing that launched alongside the PlayStation in Japan.",
    },
  },
  'street-fighter-alpha-3': {
    releasedAt: '1998-12-23',
    developer: 'Capcom',
    publisher: 'Capcom',
    genres: ['Luta'],
    summary: {
      pt: "Luta 2D com três estilos para cada personagem, os ismos, e o maior elenco da série Alpha.",
      en: "A 2D fighter with three styles for every character, the isms, and the largest roster in the Alpha series.",
    },
  },
  'street-fighter-ex-plus-alpha': {
    releasedAt: '1997-07-17',
    developer: 'Arika',
    publisher: 'Capcom',
    genres: ['Luta'],
    summary: {
      pt: "O primeiro Street Fighter em 3D, com lutadores clássicos e novos criados pela Arika.",
      en: "The first 3D Street Fighter, with classic fighters and new ones created by Arika.",
    },
  },
  'strider-2': {
    releasedAt: '2000-02-24',
    developer: 'Capcom',
    publisher: 'Capcom',
    genres: ['Ação', 'Plataforma'],
    summary: {
      pt: "Strider Hiryu volta com a espada Cypher para enfrentar de novo o Grandmaster Meio.",
      en: "Strider Hiryu returns with his Cypher blade to face Grandmaster Meio again.",
    },
  },
  'syphon-filter-2': {
    releasedAt: '2000-03-14',
    developer: 'Eidetic',
    publisher: '989 Studios',
    genres: ['Ação', 'Tiro em terceira pessoa'],
    summary: {
      pt: "Gabe Logan e Lian Xing, caçados pela própria agência, seguem atrás do vírus Syphon Filter.",
      en: "Gabe Logan and Lian Xing, hunted by their own agency, stay on the trail of the Syphon Filter virus.",
    },
  },
  'tomba': {
    releasedAt: '1997-12-25',
    developer: 'Whoopee Camp',
    publisher: 'Whoopee Camp',
    genres: ['Plataforma', 'Aventura'],
    summary: {
      pt: "Um garoto selvagem de cabelo rosa persegue os Porcos Malvados que roubaram o bracelete do avô.",
      en: "A pink-haired wild boy chases the Evil Pigs who stole his grandfather's bracelet.",
    },
  },
  'twisted-metal-2': {
    releasedAt: '1996-11-08',
    developer: 'SingleTrac',
    publisher: 'Sony Computer Entertainment',
    genres: ['Ação', 'Corrida'],
    summary: {
      pt: "Combate de carros pelo mundo, de Los Angeles a Paris, no torneio de Calypso.",
      en: "Car combat around the world, from Los Angeles to Paris, in Calypso's tournament.",
    },
  },
  'downhill-domination': {
    releasedAt: '2003-07-22',
    developer: 'Incognito Entertainment',
    publisher: 'Sony Computer Entertainment',
    genres: ['Corrida', 'Esporte'],
    summary: {
      pt: "Mountain bike ladeira abaixo, com manobras e golpes nos rivais no meio da descida.",
      en: "Downhill mountain biking, with tricks and hits on rivals on the way down.",
    },
  },
  'guitar-hero-ii': {
    releasedAt: '2006-11-07',
    developer: 'Harmonix',
    publisher: 'RedOctane',
    genres: ['Ritmo'],
    summary: {
      pt: "A guitarra de plástico de volta, agora com baixo e guitarra base no modo cooperativo.",
      en: "The plastic guitar is back, now with bass and rhythm guitar in co-op.",
    },
  },
  'rampage-total-destruction': {
    releasedAt: '2006-04-24',
    developer: 'Pipeworks Software',
    publisher: 'Midway',
    genres: ['Ação', 'Arcade'],
    summary: {
      pt: "George, Lizzie, Ralph e outros monstros gigantes derrubam prédios cidade por cidade.",
      en: "George, Lizzie, Ralph and other giant monsters level buildings city by city.",
    },
  },
  'socom-ii': {
    releasedAt: '2003-11-04',
    developer: 'Zipper Interactive',
    publisher: 'Sony Computer Entertainment',
    genres: ['Tiro em terceira pessoa'],
    summary: {
      pt: "Missões táticas de um esquadrão de SEALs, com comandos de voz e partidas online.",
      en: "Tactical missions for a SEAL squad, with voice commands and online matches.",
    },
  },
  'shinobi-ps2': {
    releasedAt: '2002-11-12',
    developer: 'Overworks',
    publisher: 'Sega',
    genres: ['Ação', 'Hack and slash'],
    summary: {
      pt: "Hotsuma e a espada Akujiki, que se alimenta das almas dos inimigos, numa Tóquio destruída.",
      en: "Hotsuma and the Akujiki blade, which feeds on enemy souls, in a ruined Tokyo.",
    },
  },
  'transformers-armada': {
    releasedAt: '2004-05-07',
    developer: 'Melbourne House',
    publisher: 'Atari',
    genres: ['Ação', 'Tiro em terceira pessoa'],
    summary: {
      pt: "Optimus Prime, Hot Shot e Red Alert enfrentam os Decepticons com a ajuda dos Mini-Cons.",
      en: "Optimus Prime, Hot Shot and Red Alert take on the Decepticons with help from the Mini-Cons.",
    },
  },
  'urban-reign': {
    releasedAt: '2005-09-13',
    developer: 'Namco',
    publisher: 'Namco',
    genres: ['Luta', 'Briga'],
    summary: {
      pt: "Brad Hawk, lutador contratado, enfrenta as gangues de uma cidade em brigas de rua.",
      en: "Brad Hawk, a hired fighter, takes on a city's gangs in street brawls.",
    },
  },
  'smackdown-hctp': {
    releasedAt: '2003-10-27',
    developer: 'Yuke\'s',
    publisher: 'THQ',
    genres: ['Luta', 'Esporte'],
    summary: {
      pt: "Luta livre com o elenco da WWE de 2003 e um modo temporada movido a rivalidades.",
      en: "Wrestling with the 2003 WWE roster and a season mode built on rivalries.",
    },
  },
  '007-agent-under-fire': {
    releasedAt: '2002-03-26',
    developer: 'EA Redwood Shores',
    publisher: 'Electronic Arts',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: "James Bond numa história original, sem filme por trás, contra uma organização que clona líderes mundiais.",
      en: "James Bond in an original story, with no film behind it, against an organization cloning world leaders.",
    },
  },
  'bloody-roar-extreme': {
    releasedAt: '2003-05-27',
    developer: 'Eighting',
    publisher: 'Konami',
    genres: ['Luta'],
    summary: {
      pt: "Lutadores que viram feras no meio da luta, numa versão ampliada de Bloody Roar: Primal Fury.",
      en: "Fighters who turn into beasts mid-fight, in an expanded version of Bloody Roar: Primal Fury.",
    },
  },
  'colin-mcrae-rally-2005': {
    releasedAt: '2004-09-24',
    developer: 'Codemasters',
    publisher: 'Codemasters',
    genres: ['Corrida', 'Rali'],
    summary: {
      pt: "Rali por vários países, com um modo carreira que passa por dezenas de carros.",
      en: "Rally across many countries, with a career mode spanning dozens of cars.",
    },
  },
  'dead-or-alive-2-ultimate': {
    releasedAt: '2004-10-26',
    developer: 'Team Ninja',
    publisher: 'Tecmo',
    genres: ['Luta'],
    summary: {
      pt: "Dead or Alive 2 refeito para o Xbox, com cenários de vários andares e as primeiras lutas online da série.",
      en: "Dead or Alive 2 remade for the Xbox, with multi-level stages and the series' first online fights.",
    },
  },
  'midtown-madness-3': {
    releasedAt: '2003-06-17',
    developer: 'Digital Illusions CE',
    publisher: 'Microsoft Game Studios',
    genres: ['Corrida', 'Mundo aberto'],
    summary: {
      pt: "Corridas livres por Paris e Washington, com trabalhos de entregador, taxista e policial.",
      en: "Free-roaming races through Paris and Washington, with jobs as a courier, a cabbie and a cop.",
    },
  },
  'predator-concrete-jungle': {
    releasedAt: '2005-04-15',
    developer: 'Eurocom',
    publisher: 'Vivendi Universal Games',
    genres: ['Ação', 'Hack and slash'],
    summary: {
      pt: "Um Predador exilado volta à Terra para recuperar a honra numa cidade futurista dominada pelo crime.",
      en: "An exiled Predator returns to Earth to win back his honour in a crime-ridden future city.",
    },
  },
  'scarface-twiy': {
    releasedAt: '2006-10-10',
    developer: 'Radical Entertainment',
    publisher: 'Vivendi Games',
    genres: ['Ação e aventura', 'Mundo aberto'],
    summary: {
      pt: "E se Tony Montana sobrevivesse ao fim do filme: ele reconstrói o império em Miami.",
      en: "What if Tony Montana survived the end of the film: he rebuilds his empire in Miami.",
    },
  },
  'fifa-world-cup-2014': {
    releasedAt: '2014-04-15',
    developer: 'EA Canada',
    publisher: 'EA Sports',
    genres: ['Esporte', 'Futebol'],
    summary: {
      pt: "O jogo oficial da Copa do Mundo no Brasil, com as seleções e os estádios do torneio.",
      en: "The official game of the World Cup in Brazil, with the tournament's teams and stadiums.",
    },
  },
  'dead-or-alive-xtreme-2': {
    releasedAt: '2006-11-13',
    developer: 'Team Ninja',
    publisher: 'Tecmo',
    genres: ['Esporte'],
    summary: {
      pt: "Férias numa ilha com as lutadoras de Dead or Alive, entre vôlei de praia e minijogos na água.",
      en: "A holiday on an island with the Dead or Alive fighters, between beach volleyball and water minigames.",
    },
  },
  'destroy-all-humans-furon': {
    releasedAt: '2008-12-01',
    developer: 'Sandblast Games',
    publisher: 'THQ',
    genres: ['Ação', 'Mundo aberto'],
    summary: {
      pt: "O alienígena Crypto volta nos anos 70, abduzindo humanos e destruindo cidades com o disco voador.",
      en: "The alien Crypto returns in the 1970s, abducting humans and wrecking cities from his saucer.",
    },
  },
  'dodonpachi-saidaioujou': {
    releasedAt: '2013-05-30',
    developer: 'Cave',
    publisher: 'Cave',
    genres: ['Tiro', 'Arcade'],
    summary: {
      pt: "Tiro vertical de chuva de balas, o quinto jogo da série DonPachi.",
      en: "A vertical bullet-hell shooter, the fifth game in the DonPachi series.",
    },
  },
  'raging-blast-2': {
    releasedAt: '2010-11-02',
    developer: 'Spike',
    publisher: 'Namco Bandai Games',
    genres: ['Luta'],
    summary: {
      pt: "Lutas em 3D de Dragon Ball Z, com voo livre e cenários que se despedaçam.",
      en: "Dragon Ball Z fights in 3D, with free flight and stages that break apart.",
    },
  },
  'earthworm-jim-hd': {
    releasedAt: '2010-06-09',
    developer: 'Gameloft',
    publisher: 'Gameloft',
    genres: ['Plataforma'],
    summary: {
      pt: "A minhoca de supertraje do jogo de 1994, redesenhada em alta definição e com cooperativo.",
      en: "The super-suited worm of the 1994 game, redrawn in high definition, with co-op.",
    },
  },
  'fifa-09': {
    releasedAt: '2008-10-02',
    developer: 'EA Canada',
    publisher: 'EA Sports',
    genres: ['Esporte', 'Futebol'],
    summary: {
      pt: "Futebol com o modo Seja um Profissional, em que se controla um único jogador em campo.",
      en: "Football with Be a Pro, where you control a single player on the pitch.",
    },
  },
  'naruto-storm-2': {
    releasedAt: '2010-10-15',
    developer: 'CyberConnect2',
    publisher: 'Namco Bandai Games',
    genres: ['Luta'],
    summary: {
      pt: "Lutas em 3D que seguem o anime Naruto Shippuden, com chefes gigantes e cenas interativas.",
      en: "Fights in 3D that follow the Naruto Shippuden anime, with giant bosses and interactive scenes.",
    },
  },
  'naruto-storm-3-full-burst': {
    releasedAt: '2013-10-22',
    developer: 'CyberConnect2',
    publisher: 'Namco Bandai Games',
    genres: ['Luta'],
    summary: {
      pt: "A Quarta Grande Guerra Ninja em lutas 3D, numa edição ampliada com um capítulo novo para Kabuto.",
      en: "The Fourth Great Ninja War in 3D fights, in an expanded edition with a new chapter for Kabuto.",
    },
  },
  'naruto-storm-revolution': {
    releasedAt: '2014-09-11',
    developer: 'CyberConnect2',
    publisher: 'Bandai Namco Games',
    genres: ['Luta'],
    summary: {
      pt: "Lutas em 3D de Naruto Shippuden com mais de cem personagens e histórias inéditas fora do anime.",
      en: "Naruto Shippuden fights in 3D with more than a hundred characters and stories not told in the anime.",
    },
  },
  'pirates-at-worlds-end': {
    releasedAt: '2007-05-22',
    developer: 'Eurocom',
    publisher: 'Disney Interactive Studios',
    genres: ['Ação', 'Aventura'],
    summary: {
      pt: "Jack Sparrow e Will Turner nas histórias do segundo e do terceiro filme da série.",
      en: "Jack Sparrow and Will Turner through the stories of the second and third films.",
    },
  },
  'rayman-3-hd': {
    releasedAt: '2012-03-21',
    developer: 'Ubisoft Shanghai',
    publisher: 'Ubisoft',
    genres: ['Plataforma'],
    summary: {
      pt: "Rayman persegue André, um lum negro que espalha capangas pelo mundo, agora em alta definição.",
      en: "Rayman chases André, a black lum spreading Hoodlums across the world, now in high definition.",
    },
  },
  'stuntman-ignition': {
    releasedAt: '2007-08-28',
    developer: 'Paradigm Entertainment',
    publisher: 'THQ',
    genres: ['Corrida', 'Ação'],
    summary: {
      pt: "Um dublê grava cenas de ação para filmes fictícios, cada manobra marcada no tempo certo.",
      en: "A stunt driver shoots action scenes for fictional films, every stunt cued to the right moment.",
    },
  },
  'tmnt-turtles-in-time-reshelled': {
    releasedAt: '2009-08-05',
    developer: 'Ubisoft Singapore',
    publisher: 'Ubisoft',
    genres: ['Ação', 'Briga'],
    summary: {
      pt: "O beat em up de 1991 das Tartarugas Ninja refeito em 3D, para até quatro jogadores.",
      en: "The 1991 Turtles in Time beat 'em up remade in 3D, for up to four players.",
    },
  },
  'wwe-12': {
    releasedAt: '2011-11-22',
    developer: 'Yuke\'s',
    publisher: 'THQ',
    genres: ['Luta', 'Esporte'],
    summary: {
      pt: "O primeiro depois do fim do nome SmackDown vs. Raw, com o modo Road to WrestleMania.",
      en: "The first after the SmackDown vs. Raw name was dropped, with the Road to WrestleMania mode.",
    },
  },
  'wwe-13': {
    releasedAt: '2012-10-30',
    developer: 'Yuke\'s',
    publisher: 'THQ',
    genres: ['Luta', 'Esporte'],
    summary: {
      pt: "Luta livre com o modo Attitude Era, que recria a WWE do fim dos anos 90.",
      en: "Wrestling with the Attitude Era mode, recreating the WWE of the late 1990s.",
    },
  },
  'wwe-2k14': {
    releasedAt: '2013-10-29',
    developer: 'Yuke\'s',
    publisher: '2K Sports',
    genres: ['Luta', 'Esporte'],
    summary: {
      pt: "O primeiro da série pela 2K, com o modo 30 Years of WrestleMania.",
      en: "The series' first under 2K, with the 30 Years of WrestleMania mode.",
    },
  },
  'ryu-ga-gotoku-kenzan': {
    releasedAt: '2008-03-06',
    developer: 'Sega',
    publisher: 'Sega',
    genres: ['Ação e aventura', 'Briga'],
    summary: {
      pt: "Um spin-off de Yakuza no Japão do século XVII, com o espadachim Miyamoto Musashi.",
      en: "A Yakuza spin-off set in 17th-century Japan, following the swordsman Miyamoto Musashi.",
    },
  },
  'soulcalibur-ii-hd': {
    releasedAt: '2013-11-19',
    developer: 'Project Soul',
    publisher: 'Namco Bandai Games',
    genres: ['Luta'],
    summary: {
      pt: "Soulcalibur II em alta definição, com partidas online e os convidados Heihachi e Spawn.",
      en: "Soulcalibur II in high definition, with online matches and guest fighters Heihachi and Spawn.",
    },
  },
  'rayman-3-gba': {
    releasedAt: '2003-02-21',
    developer: 'Ludi Factory',
    publisher: 'Ubi Soft',
    genres: ['Plataforma'],
    summary: {
      pt: "Uma versão própria para o Game Boy Advance, em 2D, com fases diferentes das do console.",
      en: "A version of its own for the Game Boy Advance, in 2D, with stages unlike the console game's.",
    },
  },
  'yo-kai-watch-4': {
    releasedAt: '2019-12-05',
    developer: 'Level-5',
    publisher: 'Level-5',
    genres: ['RPG'],
    summary: {
      pt: "Versão ampliada de Yo-kai Watch 4, que cruza gerações da série e só saiu no Japão.",
      en: "An expanded Yo-kai Watch 4, crossing generations of the series, released only in Japan.",
    },
  },
  'tomodachi-life-ltd': {
    releasedAt: '2026-04-16',
    developer: 'Nintendo EPD',
    publisher: 'Nintendo',
    genres: ['Simulação'],
    summary: {
      pt: "Miis vivem numa ilha uma vida que o jogador observa: amizades, brigas, namoros e sonhos estranhos.",
      en: "Miis live out island lives the player watches: friendships, quarrels, romances and odd dreams.",
    },
  },
  'deus-ex-hr': {
    releasedAt: '2011-08-23',
    developer: 'Eidos-Montréal',
    publisher: 'Square Enix',
    genres: ['RPG de ação', 'Furtividade'],
    summary: {
      pt: "Adam Jensen, chefe de segurança com implantes cibernéticos, investiga um ataque em 2027.",
      en: "Adam Jensen, a security chief with cybernetic implants, investigates an attack in 2027.",
    },
  },
  'binding-of-isaac': {
    releasedAt: '2011-09-28',
    developer: 'Edmund McMillen e Florian Himsl',
    genres: ['Ação', 'Roguelike'],
    summary: {
      pt: "Isaac foge pelo porão da mãe em salas geradas ao acaso, e cada partida é diferente.",
      en: "Isaac flees through his mother's basement in randomly generated rooms, and every run is different.",
    },
  },
  'touhou-6': {
    releasedAt: '2002-08-11',
    developer: 'Team Shanghai Alice',
    publisher: 'Team Shanghai Alice',
    genres: ['Tiro'],
    summary: {
      pt: "Reimu e Marisa enfrentam uma névoa vermelha que cobre Gensokyo, no primeiro Touhou para Windows.",
      en: "Reimu and Marisa face a scarlet mist covering Gensokyo, in the first Touhou for Windows.",
    },
  },
  'medievil-2019': {
    releasedAt: '2019-10-25',
    developer: 'Other Ocean Emeryville',
    publisher: 'Sony Interactive Entertainment',
    genres: ['Ação', 'Aventura'],
    summary: {
      pt: "A refilmagem de MediEvil para o PS4: Sir Daniel Fortesque volta do túmulo para deter o feiticeiro Zarok.",
      en: "The PS4 remake of MediEvil: Sir Daniel Fortesque rises from the grave to stop the sorcerer Zarok.",
    },
  },
  'time-crisis-4': {
    releasedAt: '2006-06-20',
    developer: 'Nex Entertainment',
    publisher: 'Namco Bandai Games',
    genres: ['Tiro', 'Arcade'],
    summary: {
      pt: "Tiro com pistola de luz e um pedal para se proteger atrás das coberturas, com troca entre quatro armas.",
      en: "A light-gun shooter with a pedal to duck behind cover, switching between four weapons.",
    },
  },
  'serial-experiments-lain': {
    releasedAt: '1998-11-26',
    developer: 'Pioneer LDC',
    publisher: 'Pioneer LDC',
    genres: ['Aventura'],
    summary: {
      pt: "Arquivos de áudio, vídeo e diário sobre Lain, uma garota ligada à rede Wired, lançado só no Japão.",
      en: "Audio, video and diary files about Lain, a girl drawn into the Wired network, released only in Japan.",
    },
  },
  'super-mario-rpg-2023': {
    releasedAt: '2023-11-17',
    developer: 'ArtePiazza',
    publisher: 'Nintendo',
    genres: ['RPG'],
    summary: {
      pt: "A refilmagem do RPG de 1996: Mario, Mallow e Geno juntam as estrelas da Estrela dos Desejos contra Smithy.",
      en: "The remake of the 1996 RPG: Mario, Mallow and Geno gather the Star Road pieces against Smithy.",
    },
  },
  'alien-trilogy': {
    releasedAt: '1996-02-29',
    developer: 'Probe Entertainment',
    publisher: 'Acclaim Entertainment',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: "Ripley enfrenta xenomorfos em fases baseadas nos três primeiros filmes de Alien.",
      en: "Ripley takes on xenomorphs in levels drawn from the first three Alien films.",
    },
  },
  'ffcc-echoes-of-time': {
    releasedAt: '2009-01-29',
    developer: 'Square Enix',
    publisher: 'Square Enix',
    genres: ['RPG de ação'],
    summary: {
      pt: "Um jovem de uma aldeia na floresta sai em busca da cura para uma garota, com cooperativo entre DS e Wii.",
      en: "A youngster from a forest village sets out to cure a girl, with co-op between the DS and the Wii.",
    },
  },
  'iss-deluxe': {
    releasedAt: '1997-02-14',
    developer: 'Konami',
    publisher: 'Konami',
    genres: ['Esporte', 'Futebol'],
    summary: {
      pt: "Futebol da Konami com seleções do mundo inteiro, na versão de PlayStation lançada só na Europa.",
      en: "Konami football with national teams from around the world, in the PlayStation version released only in Europe.",
    },
  },
  'resistance-fall-of-man': {
    releasedAt: '2006-11-11',
    developer: 'Insomniac Games',
    publisher: 'Sony Computer Entertainment',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: "Uma Grã-Bretanha alternativa de 1951, tomada pelos Quimera, e o sargento Nathan Hale contra eles.",
      en: "An alternate 1951 Britain overrun by the Chimera, and Sergeant Nathan Hale against them.",
    },
  },
  'resistance-2': {
    releasedAt: '2008-11-04',
    developer: 'Insomniac Games',
    publisher: 'Sony Computer Entertainment',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: "Nathan Hale leva a guerra contra os Quimera aos Estados Unidos, com cooperativo online para oito.",
      en: "Nathan Hale takes the war against the Chimera to the United States, with eight-player online co-op.",
    },
  },
  'resistance-3': {
    releasedAt: '2011-09-06',
    developer: 'Insomniac Games',
    publisher: 'Sony Computer Entertainment',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: "Joseph Capelli cruza uns Estados Unidos devastados até Nova York para fechar a torre dos Quimera.",
      en: "Joseph Capelli crosses a ravaged United States to New York to shut down the Chimera tower.",
    },
  },
  'nsmbu': {
    releasedAt: '2012-11-18',
    developer: 'Nintendo EAD',
    publisher: 'Nintendo',
    genres: ['Plataforma'],
    summary: {
      pt: "Mario em 2D para até cinco jogadores, com o GamePad do Wii U colocando blocos na fase.",
      en: "2D Mario for up to five players, with the Wii U GamePad placing blocks in the level.",
    },
  },
  'valkyrie-profile-2': {
    releasedAt: '2006-06-22',
    developer: 'tri-Ace',
    publisher: 'Square Enix',
    genres: ['RPG'],
    summary: {
      pt: "A princesa Alicia divide o corpo com a valquíria Silmeria, séculos antes do primeiro Valkyrie Profile.",
      en: "Princess Alicia shares her body with the valkyrie Silmeria, centuries before the first Valkyrie Profile.",
    },
  },
  'soulcalibur-iii': {
    releasedAt: '2005-10-25',
    developer: 'Project Soul',
    publisher: 'Namco',
    genres: ['Luta'],
    summary: {
      pt: "Luta 3D com armas, criação de personagens e o modo de estratégia Chronicles of the Sword.",
      en: "Weapon-based 3D fighting, with character creation and the Chronicles of the Sword strategy mode.",
    },
  },
  'tenchu-z': {
    releasedAt: '2006-10-05',
    developer: 'K2',
    publisher: 'FromSoftware',
    genres: ['Ação', 'Furtividade'],
    summary: {
      pt: "Um ninja criado pelo jogador cumpre missões de assassinato para o clã Azuma, com cooperativo online.",
      en: "A player-made ninja carries out assassinations for the Azuma clan, with online co-op.",
    },
  },
  'alienation': {
    releasedAt: '2016-04-26',
    developer: 'Housemarque',
    publisher: 'Sony Interactive Entertainment',
    genres: ['Tiro', 'Ação'],
    summary: {
      pt: "Tiro com visão de cima contra uma invasão alienígena, para até quatro jogadores.",
      en: "A top-down shooter against an alien invasion, for up to four players.",
    },
  },
  'rocksmith-2014': {
    releasedAt: '2013-10-22',
    developer: 'Ubisoft San Francisco',
    publisher: 'Ubisoft',
    genres: ['Ritmo'],
    summary: {
      pt: "Uma guitarra ou baixo de verdade ligado ao computador, com músicas e aulas que se ajustam ao jogador.",
      en: "A real guitar or bass plugged into the computer, with songs and lessons that adapt to the player.",
    },
  },
  'mario-kart-wii': {
    releasedAt: '2008-04-10',
    developer: 'Nintendo EAD',
    publisher: 'Nintendo',
    genres: ['Corrida'],
    summary: {
      pt: "Kart com motos pela primeira vez, o volante Wii Wheel e corridas online para doze.",
      en: "Kart racing with bikes for the first time, the Wii Wheel and twelve-player online races.",
    },
  },
  'kid-icarus-uprising': {
    releasedAt: '2012-03-22',
    developer: 'Project Sora',
    publisher: 'Nintendo',
    genres: ['Tiro', 'Ação'],
    summary: {
      pt: "Pit enfrenta a volta de Medusa, entre voos de tiro sobre trilhos e combate em terra.",
      en: "Pit faces the return of Medusa, between on-rails flight shooting and ground combat.",
    },
  },
  'harvest-moon-snes': {
    releasedAt: '1996-08-09',
    developer: 'Amccus',
    publisher: 'Pack-In-Video',
    genres: ['Simulação'],
    summary: {
      pt: "O primeiro Harvest Moon: um jovem recupera uma fazenda abandonada em dois anos e meio.",
      en: "The first Harvest Moon: a young man restores an abandoned farm in two and a half years.",
    },
  },
  'gta-san-andreas': {
    releasedAt: '2004-10-26',
    developer: 'Rockstar North',
    publisher: 'Rockstar Games',
    genres: ['Ação e aventura', 'Mundo aberto'],
    summary: {
      pt: "CJ volta a Los Santos em 1992 e cruza um estado inteiro de cidades, desertos e campos.",
      en: "CJ returns to Los Santos in 1992 and crosses a whole state of cities, desert and countryside.",
    },
  },
  'cod-mw3': {
    releasedAt: '2011-11-08',
    developer: 'Infinity Ward e Sledgehammer Games',
    publisher: 'Activision',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: "O fim da trilogia Modern Warfare, com a Terceira Guerra Mundial chegando à Europa.",
      en: "The end of the Modern Warfare trilogy, with World War III reaching Europe.",
    },
  },
  'gow-sons-of-sparta': {
    releasedAt: '2026-11-16',
    developer: 'Mega Cat Studios',
    publisher: 'Sony Interactive Entertainment',
    genres: ['Ação', 'Plataforma'],
    summary: {
      pt: "Kratos e o irmão Deimos ainda jovens, em Esparta, num God of War em 2D.",
      en: "Kratos and his brother Deimos as young Spartans, in a 2D God of War.",
    },
  },
  'halo-3': {
    releasedAt: '2007-09-25',
    developer: 'Bungie',
    publisher: 'Microsoft Game Studios',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: "Master Chief volta à Terra para encerrar a guerra contra os Covenant e o Flood.",
      en: "Master Chief returns to Earth to end the war against the Covenant and the Flood.",
    },
  },
  'skyward-sword-hd': {
    releasedAt: '2021-07-16',
    developer: 'Tantalus Media',
    publisher: 'Nintendo',
    genres: ['Ação e aventura'],
    summary: {
      pt: "A origem da Master Sword, com Link e Zelda em Skyloft, refeita em alta definição com controles por botão.",
      en: "The origin of the Master Sword, with Link and Zelda in Skyloft, remade in HD with button controls.",
    },
  },
  'yakuza-dead-souls': {
    releasedAt: '2011-06-09',
    developer: 'Sega',
    publisher: 'Sega',
    genres: ['Tiro em terceira pessoa', 'Ação'],
    summary: {
      pt: "Kamurocho tomada por zumbis, e Kiryu, Majima, Akiyama e Ryuji com armas em vez de punhos.",
      en: "Kamurocho overrun by zombies, and Kiryu, Majima, Akiyama and Ryuji with guns instead of fists.",
    },
  },
  'catherine-full-body': {
    releasedAt: '2019-02-14',
    developer: 'Atlus',
    publisher: 'Atlus',
    genres: ['Quebra-cabeça', 'Aventura'],
    summary: {
      pt: "Vincent escala torres de blocos em pesadelos, dividido entre Katherine, Catherine e a nova Rin.",
      en: "Vincent climbs block towers in nightmares, torn between Katherine, Catherine and the new Rin.",
    },
  },
  'bleach-soul-resurreccion': {
    releasedAt: '2011-06-23',
    developer: 'Racjin',
    publisher: 'Sony Computer Entertainment',
    genres: ['Ação', 'Hack and slash'],
    summary: {
      pt: "Os ceifeiros de Bleach contra hordas de Hollows, do arco de Hueco Mundo até a luta com Aizen.",
      en: "The Bleach soul reapers against hordes of Hollows, from the Hueco Mundo arc to the fight with Aizen.",
    },
  },
  'gta-2': {
    releasedAt: '1999-10-22',
    developer: 'DMA Design',
    publisher: 'Rockstar Games',
    genres: ['Ação', 'Mundo aberto'],
    summary: {
      pt: "GTA com visão de cima numa cidade do futuro, onde gangues rivais disputam o jogador.",
      en: "Top-down GTA in a city of the future, where rival gangs compete for the player.",
    },
  },
  'persona-3-fes': {
    releasedAt: '2007-04-19',
    developer: 'Atlus',
    publisher: 'Atlus',
    genres: ['RPG'],
    summary: {
      pt: "Persona 3 com o epílogo The Answer: estudantes enfrentam sombras na hora secreta da meia-noite.",
      en: "Persona 3 with The Answer epilogue: students fight shadows in the hidden hour at midnight.",
    },
  },
  'starlancer': {
    releasedAt: '2000-04-28',
    developer: 'Warthog Games e Digital Anvil',
    publisher: 'Microsoft',
    genres: ['Simulação de voo', 'Ação'],
    summary: {
      pt: "Combate espacial em 2160, com um esquadrão de voluntários na guerra entre a Aliança e a Coalizão.",
      en: "Space combat in 2160, with a volunteer squadron in the war between the Alliance and the Coalition.",
    },
  },
  'thps2x': {
    releasedAt: '2001-11-15',
    developer: 'Treyarch',
    publisher: 'Activision',
    genres: ['Esporte'],
    summary: {
      pt: "Tony Hawk's Pro Skater 2 para o Xbox, com as pistas do primeiro jogo e fases novas.",
      en: "Tony Hawk's Pro Skater 2 for the Xbox, with the first game's parks and new levels.",
    },
  },
  'battlefield-bad-company': {
    releasedAt: '2008-06-23',
    developer: 'DICE',
    publisher: 'Electronic Arts',
    genres: ['Tiro em primeira pessoa'],
    summary: {
      pt: "Quatro soldados de um pelotão descartável desertam atrás de ouro, em cenários que desmoronam.",
      en: "Four soldiers from an expendable squad go AWOL after gold, in levels that crumble.",
    },
  },
  'war-of-the-monsters': {
    releasedAt: '2003-01-14',
    developer: 'Incognito Entertainment',
    publisher: 'Sony Computer Entertainment',
    genres: ['Luta', 'Ação'],
    summary: {
      pt: "Monstros gigantes de filmes B se enfrentam em cidades que podem ser destruídas e usadas como arma.",
      en: "Giant B-movie monsters fight in cities that can be wrecked and used as weapons.",
    },
  },
  'enchanted-arms': {
    releasedAt: '2006-01-12',
    developer: 'FromSoftware',
    publisher: 'FromSoftware',
    genres: ['RPG'],
    summary: {
      pt: "Atsuma, estudante com um braço misterioso, enfrenta golens fora de controle depois de uma catástrofe.",
      en: "Atsuma, a student with a mysterious arm, takes on golems gone out of control after a catastrophe.",
    },
  },
  'nba-street-v3': {
    releasedAt: '2005-02-08',
    developer: 'EA Canada',
    publisher: 'EA Sports BIG',
    genres: ['Esporte'],
    summary: {
      pt: "Basquete de rua com enterradas exageradas, quadras famosas e um modo para criar a própria quadra.",
      en: "Street basketball with outrageous dunks, famous courts and a mode to build your own court.",
    },
  },
  'daytona-usa': {
    releasedAt: '2011-10-26',
    developer: 'Sega AM2',
    publisher: 'Sega',
    genres: ['Corrida', 'Arcade'],
    summary: {
      pt: "O fliperama de corrida de 1994 da Sega, relançado no Xbox 360 com online e modo de desafios.",
      en: "Sega's 1994 racing arcade game, re-released on the Xbox 360 with online play and a challenge mode.",
    },
  },
  'star-fox-2026': {
    releasedAt: '2026-06-25',
    developer: 'Velan Studios',
    publisher: 'Nintendo',
    genres: ['Tiro'],
    summary: {
      pt: "Fox McCloud e a equipe Star Fox de volta ao combate aéreo, num jogo novo da série feito para o Switch 2.",
      en: "Fox McCloud and the Star Fox team back in aerial combat, in a new entry in the series made for the Switch 2.",
    },
  },
  'splatoon-raiders': {
    releasedAt: '2026-07-23',
    developer: 'Nintendo EPD',
    publisher: 'Nintendo',
    genres: ['Ação'],
    summary: {
      pt: "Um derivado da série Splatoon, com as armas de tinta dos Inklings, lançado para o Switch 2.",
      en: "A spin-off of the Splatoon series, with the Inklings' ink weapons, released for the Switch 2.",
    },
  },
  'tatsunoko-vs-capcom': {
    releasedAt: '2010-01-26',
    developer: 'Eighting',
    publisher: 'Capcom',
    genres: ['Luta'],
    summary: {
      pt: "Luta em duplas que junta heróis da Capcom e dos animes do estúdio Tatsunoko, na versão ampliada para o Wii.",
      en: "Tag-team fighting that pits Capcom heroes against characters from Tatsunoko anime, in the expanded Wii release.",
    },
  },
  'nfs-se': {
    releasedAt: '1996-12-30',
    developer: 'EA Seattle',
    publisher: 'Electronic Arts',
    genres: ['Corrida'],
    summary: {
      pt: "A edição para PC do primeiro Need for Speed, com pistas extras, versões para MS-DOS e Windows 95 e corridas em rede.",
      en: "The PC edition of the first Need for Speed, with extra tracks, MS-DOS and Windows 95 versions and network racing.",
    },
  },
  'nhl-legacy-edition': {
    releasedAt: '2015-09-15',
    developer: 'EA Canada',
    publisher: 'EA Sports',
    genres: ['Esporte'],
    summary: {
      pt: "Hóquei da EA para PS3 e Xbox 360, uma atualização do NHL 15 lançada no mesmo dia que o NHL 16.",
      en: "EA's hockey for the PS3 and Xbox 360, an update of NHL 15 released the same day as NHL 16.",
    },
  },
  'metal-slug-xx': {
    releasedAt: '2010-05-19',
    developer: 'SNK Playmore',
    publisher: 'SNK Playmore',
    genres: ['Ação', 'Tiro'],
    summary: {
      pt: "Metal Slug 7 refeito com uma personagem nova, Leona, e fases extras, lançado no Xbox Live Arcade.",
      en: "Metal Slug 7 reworked with a new playable character, Leona, and extra stages, released on Xbox Live Arcade.",
    },
  },
  'el-chavo-kart': {
    releasedAt: '2014-02-21',
    developer: 'Efecto Studios',
    publisher: 'Televisa Home Entertainment',
    genres: ['Corrida'],
    summary: {
      pt: "Kart com Chaves, Quico, Chiquinha e a turma da vila, em pistas baseadas no seriado.",
      en: "Kart racing with El Chavo, Quico, La Chilindrina and the rest of the neighbourhood, on tracks drawn from the show.",
    },
  },
  'breath-of-fire-3': {
    releasedAt: '1997-09-11',
    developer: 'Capcom',
    publisher: 'Capcom',
    genres: ['RPG'],
    summary: {
      pt: "Ryu, um jovem que se transforma em dragão, cresce ao longo de uma jornada contra uma ordem que caçou sua espécie.",
      en: "Ryu, a boy who turns into a dragon, grows up on a journey against an order that hunted his kind.",
    },
  },
  'mario-party-2': {
    releasedAt: '1999-12-17',
    developer: 'Hudson Soft',
    publisher: 'Nintendo',
    genres: ['Festa'],
    summary: {
      pt: "Tabuleiro e minijogos para quatro, agora com fantasias temáticas para cada mapa e itens comprados na loja.",
      en: "A board game with minigames for four, now with themed costumes for each map and items bought at the shop.",
    },
  },
  'mario-party-3': {
    releasedAt: '2000-12-07',
    developer: 'Hudson Soft',
    publisher: 'Nintendo',
    genres: ['Festa'],
    summary: {
      pt: "O último Mario Party do Nintendo 64, com um modo de duelo e um modo história para um jogador.",
      en: "The last Mario Party on the Nintendo 64, with a duel mode and a single-player story mode.",
    },
  },
  'snowboard-kids': {
    releasedAt: '1997-12-12',
    developer: 'Racdym',
    publisher: 'Atlus',
    genres: ['Corrida', 'Esporte'],
    summary: {
      pt: "Corrida de snowboard com itens e pistas de fantasia, de crianças descendo montanhas, parques e até uma cidade.",
      en: "Snowboard racing with items and fanciful courses, with kids riding down mountains, theme parks and even a town.",
    },
  },
  'the-order-1886': {
    releasedAt: '2015-02-20',
    developer: 'Ready at Dawn',
    publisher: 'Sony Computer Entertainment',
    genres: ['Tiro em terceira pessoa', 'Ação e aventura'],
    summary: {
      pt: "Uma Londres vitoriana alternativa, onde os Cavaleiros da Távola Redonda enfrentam meio-homens com armas de época.",
      en: "An alternate Victorian London, where the Knights of the Round Table fight half-breeds with period weapons.",
    },
  },
  'shining-force-3': {
    releasedAt: '1997-12-11',
    developer: 'Sonic! Software Planning',
    publisher: 'Sega',
    genres: ['RPG tático'],
    summary: {
      pt: "Batalhas táticas em turnos numa guerra entre a República de Aspinia e o Império de Destonia, contada em três cenários.",
      en: "Turn-based tactical battles in a war between the Republic of Aspinia and the Empire of Destonia, told in three scenarios.",
    },
  },
  'ninja-blade': {
    releasedAt: '2009-01-29',
    developer: 'FromSoftware',
    publisher: 'Microsoft Game Studios',
    genres: ['Ação', 'Hack and slash'],
    summary: {
      pt: "Um ninja contra uma infestação de parasitas que transforma Tóquio, com lutas contra chefes gigantes.",
      en: "A ninja against a parasite outbreak that is transforming Tokyo, with fights against giant bosses.",
    },
  },
  'outrun-online-arcade': {
    releasedAt: '2009-04-15',
    developer: 'Sumo Digital',
    publisher: 'Sega',
    genres: ['Corrida', 'Arcade'],
    summary: {
      pt: "OutRun 2006 refeito para download, com as Ferraris e as estradas que se dividem, agora com corridas online.",
      en: "OutRun 2006 reworked as a download, with the Ferraris and branching roads, now with online races.",
    },
  },
  'ufc-undisputed-3': {
    releasedAt: '2012-02-14',
    developer: 'Yuke\'s',
    publisher: 'THQ',
    genres: ['Luta', 'Esporte'],
    summary: {
      pt: "Luta de MMA licenciada pelo UFC, com as regras do Pride e um modo carreira.",
      en: "UFC-licensed MMA fighting, with Pride rules and a career mode.",
    },
  },
  'afro-samurai': {
    releasedAt: '2009-01-27',
    developer: 'Namco Bandai Games',
    publisher: 'Namco Bandai Games',
    genres: ['Ação', 'Hack and slash'],
    summary: {
      pt: "Afro busca vingança pela morte do pai, com cortes que fatiam os inimigos e o estilo do anime.",
      en: "Afro seeks revenge for his father's death, with sword cuts that slice enemies apart and the anime's style.",
    },
  },
  'burnout-dominator': {
    releasedAt: '2007-03-06',
    developer: 'EA UK',
    publisher: 'Electronic Arts',
    genres: ['Corrida'],
    summary: {
      pt: "A série volta a focar na corrida: o turbo enche com direção arriscada e pode ser encadeado, e o Crash Mode dos anteriores sai.",
      en: "The series goes back to racing: boost fills with risky driving and can be chained, and the Crash Mode of earlier games is gone.",
    },
  },
  'metroid-prime-trilogy': {
    releasedAt: '2009-08-24',
    developer: 'Retro Studios',
    publisher: 'Nintendo',
    genres: ['Ação e aventura', 'Tiro em primeira pessoa'],
    summary: {
      pt: "Os três Metroid Prime numa coleção para o Wii, todos com a mira pelo Wii Remote que estreou em Metroid Prime 3.",
      en: "The three Metroid Prime games in one Wii collection, all with the Wii Remote aiming introduced in Metroid Prime 3.",
    },
  },
  'midnight-club-3-remix': {
    releasedAt: '2006-03-13',
    developer: 'Rockstar San Diego',
    publisher: 'Rockstar Games',
    genres: ['Corrida', 'Mundo aberto'],
    summary: {
      pt: "Corridas de rua em cidades abertas, com carros e motos licenciados e personalização no estilo da revista DUB; a Remix soma Tóquio e mais veículos.",
      en: "Street racing across open cities, with licensed cars and bikes and customisation in the style of DUB magazine; Remix adds Tokyo and more vehicles.",
    },
  },
  'forza-motorsport': {
    releasedAt: '2005-05-03',
    developer: 'Turn 10 Studios',
    publisher: 'Microsoft Game Studios',
    genres: ['Corrida', 'Simulação'],
    summary: {
      pt: "O primeiro Forza: simulação de corrida com centenas de carros licenciados, danos visíveis e corridas online pelo Xbox Live.",
      en: "The first Forza: a racing simulation with hundreds of licensed cars, visible damage and online races over Xbox Live.",
    },
  },
  'rainbow-six-3': {
    releasedAt: '2003-10-28',
    developer: 'Ubisoft Montreal',
    publisher: 'Ubisoft',
    genres: ['Tiro em primeira pessoa', 'Estratégia'],
    summary: {
      pt: "A equipe antiterrorismo Rainbow em missões táticas, na versão própria do Xbox, com ordens dadas por voz pelo headset.",
      en: "The Rainbow counter-terrorism team on tactical missions, in the Xbox's own version, with orders given by voice through the headset.",
    },
  },
  'gta-liberty-city-stories': {
    releasedAt: '2005-10-25',
    developer: 'Rockstar Leeds',
    publisher: 'Rockstar Games',
    genres: ['Ação e aventura', 'Mundo aberto'],
    summary: {
      pt: "Toni Cipriani sobe na máfia de Liberty City em 1998, três anos antes de GTA III e na mesma cidade.",
      en: "Toni Cipriani rises through Liberty City's Mafia in 1998, three years before GTA III and in the same city.",
    },
  },
  'vagrant-story': {
    releasedAt: '2000-02-10',
    developer: 'Square',
    publisher: 'Square',
    genres: ['RPG de ação'],
    summary: {
      pt: "Ashley Riot persegue um líder de seita pela cidade amaldiçoada de Leá Monde, num combate que mira cada parte do corpo do inimigo.",
      en: "Ashley Riot pursues a cult leader through the cursed city of Leá Monde, in combat that targets each part of an enemy's body.",
    },
  },
  'fire-emblem-sacred-stones': {
    releasedAt: '2004-10-07',
    developer: 'Intelligent Systems',
    publisher: 'Nintendo',
    genres: ['RPG tático'],
    summary: {
      pt: "Os gêmeos Eirika e Ephraim enfrentam um império que caiu sob a influência de pedras antigas, com mapa-múndi e classes que se ramificam.",
      en: "The twins Eirika and Ephraim face an empire that has fallen under the sway of ancient stones, with a world map and branching classes.",
    },
  },
  'breath-of-fire-4': {
    releasedAt: '2000-04-27',
    developer: 'Capcom',
    publisher: 'Capcom',
    genres: ['RPG'],
    summary: {
      pt: "Ryu e a princesa Nina procuram a irmã dela, enquanto Fou-lu, um imperador de séculos atrás, desperta para retomar o trono.",
      en: "Ryu and Princess Nina search for her sister, while Fou-lu, an emperor from centuries past, awakens to reclaim his throne.",
    },
  },
  wet: {
    releasedAt: '2009-09-15',
    developer: 'Artificial Mind and Movement',
    publisher: 'Bethesda Softworks',
    genres: ['Ação', 'Tiro em terceira pessoa'],
    summary: {
      pt: 'Ação no estilo grindhouse: a mercenária Rubi Malone atira em câmera lenta enquanto desliza, salta e corre pelas paredes.',
      en: 'Grindhouse-style action: the mercenary Rubi Malone shoots in slow motion while sliding, leaping and running along walls.',
    },
  },
  'wave-race-64': {
    releasedAt: '1996-09-27',
    developer: 'Nintendo EAD',
    publisher: 'Nintendo',
    genres: ['Corrida'],
    summary: {
      pt: 'Corrida de jet ski em que a água é a pista: as ondas mudam a cada volta e decidem a linha de cada curva.',
      en: 'Jet ski racing where the water is the track: the waves shift every lap and decide the line through each turn.',
    },
  },
  'space-station-silicon-valley': {
    releasedAt: '1998-10-22',
    developer: 'DMA Design',
    publisher: 'Take-Two Interactive',
    genres: ['Plataforma'],
    summary: {
      pt: 'Um microchip que assume o corpo dos animais robóticos que derrota, e usa a habilidade de cada um para atravessar a estação.',
      en: 'A microchip that takes over the robotic animals it defeats, using each one’s ability to cross the station.',
    },
  },
  'hard-corps-uprising': {
    releasedAt: '2011-02-16',
    developer: 'Arc System Works',
    publisher: 'Konami',
    genres: ['Ação', 'Plataforma'],
    summary: {
      pt: 'Spin-off de Contra feito pelo estúdio de Guilty Gear, com arte desenhada à mão e um sistema de avanço que deixa o jogador comprar vidas e habilidades entre as fases. Corre e atira para a direita, difícil como manda a série.',
      en: 'A Contra spin-off from the Guilty Gear studio, with hand-drawn art and a progression system that lets the player buy lives and abilities between stages. Run and gun to the right, as hard as the series demands.',
    },
  },
  "twilight-princess": {
    releasedAt: "2006-12-02",
    developer: "Nintendo EAD",
    publisher: "Nintendo",
    genres: ["Ação", "Aventura"],
    summary: {
      pt: "Link vira lobo ao entrar no Crepúsculo que cobre Hyrule e conta com Midna para devolver a luz a cada região. O Zelda mais sombrio da sua geração, com combate a cavalo e masmorras longas.",
      en: "Link turns into a wolf on entering the Twilight that covers Hyrule, and relies on Midna to restore the light to each region. The darkest Zelda of its generation, with mounted combat and long dungeons.",
    },
  },
  "link-to-the-past": {
    releasedAt: "1991-11-21",
    developer: "Nintendo EAD",
    publisher: "Nintendo",
    genres: ["Ação", "Aventura"],
    summary: {
      pt: "Link alterna entre o Mundo da Luz e o Mundo das Trevas para salvar os descendentes dos sábios. Fixou a estrutura de masmorras, itens e mapa que a série segue até hoje.",
      en: "Link moves between the Light World and the Dark World to rescue the descendants of the sages. It set the dungeon, item and map structure the series still follows.",
    },
  },
  "mario-kart-64": {
    releasedAt: "1996-12-14",
    developer: "Nintendo EAD",
    publisher: "Nintendo",
    genres: ["Corrida"],
    summary: {
      pt: "Kart em pistas tridimensionais para até quatro jogadores em tela dividida, com o modo Batalha de balões. Foi aqui que estreou o casco azul, que persegue quem está na frente.",
      en: "Kart racing on three-dimensional tracks for up to four players in split-screen, with balloon Battle mode. It is where the blue shell, which hunts the leader, first appeared.",
    },
  },
  "star-fox-64": {
    releasedAt: "1997-04-27",
    developer: "Nintendo EAD",
    publisher: "Nintendo",
    genres: ["Tiro"],
    summary: {
      pt: "Tiro sobre trilhos na Arwing, com rotas que se dividem conforme o desempenho em cada fase. Foi o primeiro jogo a vibrar o controle, com o Rumble Pak.",
      en: "On-rails shooting in the Arwing, with routes that branch on how well each stage goes. It was the first game to shake the controller, through the Rumble Pak.",
    },
  },
  "banjo-kazooie": {
    releasedAt: "1998-06-29",
    developer: "Rare",
    publisher: "Nintendo",
    genres: ["Plataforma"],
    summary: {
      pt: "Plataforma 3D da Rare em que o urso Banjo e a ave Kazooie juntam peças de quebra-cabeça para resgatar a irmã de Banjo da bruxa Gruntilda.",
      en: "A Rare 3D platformer in which Banjo the bear and Kazooie the bird collect jigsaw pieces to rescue Banjo’s sister from the witch Gruntilda.",
    },
  },
  "perfect-dark": {
    releasedAt: "2000-05-22",
    developer: "Rare",
    publisher: "Nintendo",
    genres: ["Tiro em primeira pessoa"],
    summary: {
      pt: "Tiro em primeira pessoa da Rare, sucessor espiritual de GoldenEye, com a agente Joanna Dark, armas de função dupla e adversários controlados pelo computador no multijogador.",
      en: "Rare’s first-person shooter and the spiritual successor to GoldenEye, with agent Joanna Dark, dual-function weapons and computer-controlled opponents in multiplayer.",
    },
  },
  "dk64": {
    releasedAt: "1999-11-22",
    developer: "Rare",
    publisher: "Nintendo",
    genres: ["Plataforma"],
    summary: {
      pt: "Plataforma 3D com cinco Kongs jogáveis, cada um com habilidades e coletáveis próprios. Exigia o Expansion Pak para rodar.",
      en: "A 3D platformer with five playable Kongs, each with abilities and collectables of its own. It needed the Expansion Pak to run.",
    },
  },
  "wind-waker": {
    releasedAt: "2002-12-13",
    developer: "Nintendo EAD",
    publisher: "Nintendo",
    genres: ["Ação", "Aventura"],
    summary: {
      pt: "Zelda em cel-shading sobre um mar que cobre Hyrule, navegado com a Batuta do Vento. Dividiu opiniões no lançamento e hoje está entre os mais queridos da série.",
      en: "Cel-shaded Zelda over a sea that covers Hyrule, sailed with the Wind Waker baton. Divisive at launch, it is now among the series’ best loved.",
    },
  },
  "wind-waker-hd": {
    releasedAt: "2013-09-20",
    developer: "Nintendo EAD",
    publisher: "Nintendo",
    genres: ["Ação", "Aventura"],
    summary: {
      pt: "A versão em alta definição do Zelda de cel-shading, com iluminação refeita e uma vela mais rápida que encurta a navegação pelo Grande Mar.",
      en: "The high-definition take on the cel-shaded Zelda, with reworked lighting and a faster sail that shortens the crossings of the Great Sea.",
    },
  },
  "animal-crossing": {
    releasedAt: "2002-09-16",
    developer: "Nintendo EAD",
    publisher: "Nintendo",
    genres: ["Simulação"],
    summary: {
      pt: "Vida numa vila de animais que segue o relógio real: estações, feriados e vizinhos que mudam com o tempo. Guardava jogos de NES como prêmio.",
      en: "Life in a village of animals that runs on the real clock: seasons, holidays and neighbours that change over time. It hid NES games as rewards.",
    },
  },
  "mario-strikers": {
    releasedAt: "2005-11-18",
    developer: "Next Level Games",
    publisher: "Nintendo",
    genres: ["Esporte"],
    summary: {
      pt: "Futebol de cinco contra cinco sem regras nem árbitro, com itens, superchutes e trombadas contra a cerca elétrica.",
      en: "Five-a-side football with no rules and no referee, with items, super strikes and tackles into the electric fence.",
    },
  },
  "links-awakening": {
    releasedAt: "2019-09-20",
    developer: "Grezzo",
    publisher: "Nintendo",
    genres: ["Ação", "Aventura"],
    summary: {
      pt: "Refação do Zelda de Game Boy em visual de brinquedo, com Link preso na ilha Koholint tentando acordar o Peixe do Vento.",
      en: "A remake of the Game Boy Zelda in a toy-like style, with Link stranded on Koholint Island trying to wake the Wind Fish.",
    },
  },
  "bayonetta-2": {
    releasedAt: "2018-02-16",
    developer: "PlatinumGames",
    publisher: "Nintendo",
    genres: ["Ação"],
    summary: {
      pt: "Ação de combos em que a esquiva no tempo exato congela o mundo por instantes. A versão de Switch é a que o projeto recompila.",
      en: "Combo-driven action in which a perfectly timed dodge freezes the world for a moment. The Switch release is the one the project recompiles.",
    },
  },
  "pt": {
    releasedAt: "2014-08-12",
    developer: "7780s Studio",
    publisher: "Konami",
    genres: ["Terror"],
    summary: {
      pt: "Teaser jogável de terror em primeira pessoa: um único corredor que se repete e muda a cada volta. Saiu da loja em 2015 e só existe onde já estava instalado.",
      en: "A playable first-person horror teaser: a single corridor that loops and changes on every pass. It was pulled from the store in 2015 and exists only where it was already installed.",
    },
  },
  "uncharted-collection": {
    releasedAt: "2015-10-07",
    developer: "Bluepoint Games",
    publisher: "Sony Computer Entertainment",
    genres: ["Ação", "Aventura"],
    summary: {
      pt: "Os três primeiros Uncharted de PS3 remasterizados numa coleção, com 60 quadros e iluminação refeita. Nathan Drake atrás de tesouros em ruínas, trens e desertos.",
      en: "The first three PS3 Uncharted games remastered as one collection, at 60 frames with reworked lighting. Nathan Drake chasing treasure through ruins, trains and deserts.",
    },
  },
  "sotc-ps4": {
    releasedAt: "2018-02-06",
    developer: "Bluepoint Games",
    publisher: "Sony Interactive Entertainment",
    genres: ["Ação", "Aventura"],
    summary: {
      pt: "A refação para PS4 da jornada de Wander, que enfrenta dezesseis colossos para trazer uma garota de volta. O mesmo jogo, com motor e arte refeitos do zero.",
      en: "The PS4 remake of Wander’s journey to fell sixteen colossi and bring a girl back. The same game, with its engine and art rebuilt from scratch.",
    },
  },
  "dbz-bt3": {
    releasedAt: "2007-10-04",
    developer: "Spike",
    publisher: "Namco Bandai Games",
    genres: ["Luta"],
    summary: {
      pt: "Luta em arenas tridimensionais com mais de 160 personagens de Dragon Ball, o maior elenco da série. É o terceiro e último Tenkaichi de PS2.",
      en: "Fighting in three-dimensional arenas with over 160 Dragon Ball characters, the largest roster in the series. The third and last Tenkaichi on PS2.",
    },
  },
  "psx-doom": {
    releasedAt: "1995-11-16",
    developer: "Williams Entertainment",
    publisher: "Williams Entertainment",
    genres: ["Tiro em primeira pessoa"],
    summary: {
      pt: "A versão de PlayStation de Doom, com iluminação colorida, fases próprias e uma trilha ambiente que trocou o metal pelo terror. Um jogo diferente do Doom de PC, e é por isso que tem port próprio.",
      en: "The PlayStation version of Doom, with coloured lighting, its own levels and an ambient score that traded metal for dread. A different game from PC Doom, which is why it has a port of its own.",
    },
  },
  "skate-3": {
    releasedAt: "2010-05-11",
    developer: "EA Black Box",
    publisher: "Electronic Arts",
    genres: ["Esporte"],
    summary: {
      pt: "Skate em equipe na cidade de Port Carverton, com o controle pelos dois analógicos da série e um editor de pistas. Ficou famoso também pela física que dá errado.",
      en: "Team skateboarding in Port Carverton, with the series’ twin-stick controls and a park editor. It is just as famous for its physics going wrong.",
    },
  },
  "lost-odyssey": {
    releasedAt: "2007-12-06",
    developer: "Mistwalker",
    publisher: "Microsoft Game Studios",
    genres: ["RPG"],
    summary: {
      pt: "RPG de turnos de Hironobu Sakaguchi sobre Kaim, um imortal que recupera mil anos de memórias em contos escritos entre as batalhas.",
      en: "A turn-based RPG from Hironobu Sakaguchi about Kaim, an immortal who recovers a thousand years of memories through short written tales.",
    },
  },
  "sonic-06": {
    releasedAt: "2006-11-14",
    developer: "Sonic Team",
    publisher: "Sega",
    genres: ["Plataforma", "Ação"],
    summary: {
      pt: "O Sonic dos quinze anos da série, com três personagens jogáveis em Soleanna. Saiu com carregamentos longos e bugs que viraram lenda — exatamente o que um port nativo pode corrigir.",
      en: "The series’ fifteenth-anniversary Sonic, with three playable characters in Soleanna. It shipped with long loads and legendary bugs — exactly what a native port can fix.",
    },
  },
  "dantes-inferno": {
    releasedAt: "2010-02-09",
    developer: "Visceral Games",
    publisher: "Electronic Arts",
    genres: ["Ação"],
    summary: {
      pt: "Ação hack and slash pelos nove círculos do Inferno da Divina Comédia, com Dante empunhando a foice da Morte.",
      en: "Hack-and-slash action through the nine circles of Hell from the Divine Comedy, with Dante wielding Death’s scythe.",
    },
  },
  "ace-combat-6": {
    releasedAt: "2007-10-23",
    developer: "Project Aces",
    publisher: "Namco Bandai Games",
    genres: ["Simulação", "Ação"],
    summary: {
      pt: "Combate aéreo com dezenas de alvos ao mesmo tempo e operações em várias frentes, sobre uma cidade sitiada.",
      en: "Aerial combat against dozens of targets at once, with operations on several fronts over a city under siege.",
    },
  },
  "simpsons-game": {
    releasedAt: "2007-10-30",
    developer: "EA Redwood Shores",
    publisher: "Electronic Arts",
    genres: ["Ação", "Plataforma"],
    summary: {
      pt: "Os Simpsons descobrem que estão dentro de um videogame e atravessam fases que parodiam outros jogos, cada membro da família com um poder próprio.",
      en: "The Simpsons find out they are inside a video game and cross levels that parody other games, each family member with a power of their own.",
    },
  },
  "tekken-6": {
    releasedAt: "2009-10-27",
    developer: "Namco Bandai Games",
    publisher: "Namco Bandai Games",
    genres: ["Luta"],
    summary: {
      pt: "A sexta luta principal da série, com o Rage, que aumenta o dano quando a vida está baixa, e cenários de vários níveis.",
      en: "The sixth main fighting game in the series, with Rage, which raises damage when health runs low, and multi-level stages.",
    },
  },
  "blue-dragon": {
    releasedAt: "2006-12-07",
    developer: "Mistwalker",
    publisher: "Microsoft Game Studios",
    genres: ["RPG"],
    summary: {
      pt: "RPG de turnos de Hironobu Sakaguchi, com arte de Akira Toriyama, em que cada personagem luta com uma sombra em forma de criatura. Foi o jogo que tentou levar o Xbox 360 ao público japonês.",
      en: "A turn-based RPG from Hironobu Sakaguchi, with art by Akira Toriyama, in which each character fights alongside a shadow shaped like a creature. It was the game meant to win Japanese players over to the Xbox 360.",
    },
  },
  "fable-2": {
    releasedAt: "2008-10-21",
    developer: "Lionhead Studios",
    publisher: "Microsoft Game Studios",
    genres: ["RPG", "Ação"],
    summary: {
      pt: "RPG de mundo aberto em Albion, com um cachorro que acompanha o herói por toda a vida e escolhas morais que mudam o corpo e a reputação do personagem.",
      en: "An open-world RPG set in Albion, with a dog that follows the hero for life and moral choices that change the character’s body and reputation.",
    },
  },
}

export function gameFor(key: string | null): GameMeta | null {
  return key ? (GAMES[key] ?? null) : null
}
