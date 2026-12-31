import { officialUrls } from '@/lib/game-facts';

export type PortugueseFaq = { question: string; answer: string };
export type PortugueseSection = { id: string; kicker: string; heading: string; paragraphs: string[]; bullets?: string[] };
export type PortugueseGuide = {
  slug: string;
  englishPath: string;
  modifiedDate?: string;
  verifiedDate?: string;
  germanPath: string;
  arabicPath: string;
  turkishPath: string;
  chinesePath?: string;
  keyword: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  answer: string;
  note: string;
  heroImage: string;
  heroAlt: string;
  confirmed: string[];
  unknown: string[];
  sections: PortugueseSection[];
  localContext: string[];
  faqs: PortugueseFaq[];
  related: string[];
};

export const portugueseGuides: PortugueseGuide[] = [
  {
    slug: 'dear-passengers-como-jogar', englishPath: '/dear-passengers-gameplay/', germanPath: '/de/dear-passengers-gameplay/', arabicPath: '/ar/dear-passengers-gameplay/', turkishPath: '/tr/dear-passengers-oynanis/',
    keyword: 'Dear Passengers como jogar', title: 'Dear Passengers: Como Jogar, Pilotar e Cuidar da Cabine',
    description: 'Dear Passengers como jogar: voo, cabine, passageiros, carga, física, clima, modo solo e coop on-line, com fatos confirmados e dúvidas abertas.',
    eyebrow: 'GUIA DE JOGABILIDADE · BRASIL', h1: 'Dear Passengers: como jogar e dividir o trabalho da tripulação?',
    intro: 'A busca “Dear Passengers como jogar” mistura curiosidade sobre pilotagem, serviço de bordo e cooperação. Este guia usa a descrição oficial da Steam e cenas publicadas pela FLEXUS, sem transformar cortes de trailer em sistemas, classes ou controles que o estúdio ainda não explicou.',
    answer: 'Em Dear Passengers, a tripulação escolhe os passageiros e as cargas. Durante a viagem, uma pessoa pilota enquanto as outras cuidam da cabine e reagem às turbulências. A FLEXUS confirmou a progressão entre voos e o limite atual de quatro pessoas na sala.',
    note: 'Texto da loja confirma recursos; trailer comprova apenas o que aparece na cena. Não tratamos animação promocional como promessa de carreira, árvore de melhorias, classe fixa ou simulação aeronáutica completa.',
    heroImage: '/images/hero-bg.webp', heroAlt: 'Imagem oficial da cabine para o guia brasileiro de como jogar Dear Passengers',
    confirmed: ['Pilotar e trabalhar dentro da cabine', 'Escolher passageiros e cargas', 'Física aplicada a pessoas e objetos', 'Um jogador e cooperativo on-line'],
    unknown: ['Quantidade e duração das missões', 'Lista de melhorias', 'Modelos de controle compatíveis', 'Salas para mais de quatro pessoas'],
    sections: [
      { id: 'ciclo', kicker: 'CICLO DO VOO', heading: 'Como começa uma partida de Dear Passengers?', paragraphs: [
        'A apresentação oficial de Dear Passengers começa antes da decolagem. A equipe decide quem e o que aceitar no manifesto. Cargas mais valiosas e passageiros mais difíceis podem render mais dinheiro, mas também aumentam a chance de problemas. A Steam confirma essa relação entre risco e pagamento; ainda não mostra contratos, moedas, níveis ou onde uma possível recompensa será usada.',
        'Depois da escolha, Dear Passengers conecta duas áreas do mesmo voo. O piloto lida com a aeronave e as condições do ar, enquanto a equipe de cabine atende passageiros, segura bagagem e impede que incidentes pequenos se acumulem. Uma manobra ou turbulência pode deslocar objetos e pessoas, fazendo a decisão do cockpit alterar diretamente o trabalho no corredor.'
      ]},
      { id: 'cockpit-cabine', kicker: 'COCKPIT E CABINE', heading: 'O que piloto e comissários fazem em Dear Passengers?', paragraphs: [
        'Pilotar a aeronave é uma tarefa confirmada, e os vídeos usam câmera em primeira pessoa no cockpit. Isso não confirma checklist realista, controle de tráfego aéreo, combustível detalhado ou física certificada de simulador. Dear Passengers pode usar o voo como fonte de decisões e caos sem pretender reproduzir todos os procedimentos de uma companhia aérea real.',
        'Na cabine, a equipe serve comida e bebida, mantém passageiros sob controle e protege cargas. A loja menciona passageiros, bagagem e objetos soltos sujeitos à física. Não há informação oficial sobre barra de satisfação, categorias fixas de passageiro, capacidade de inventário ou funções bloqueadas por classe. O [[/pt-br/dear-passengers-funcoes/|guia de funções da tripulação]] separa tarefas observadas de papéis inventados.'
      ]},
      { id: 'solo-online', kicker: 'MODOS DE JOGO', heading: 'Dear Passengers funciona sozinho e com amigos?', paragraphs: [
        'A Steam marca Dear Passengers como Um jogador e Cooperativo on-line. Jogar sozinho é, portanto, um recurso de produto confirmado. Ainda não sabemos se uma pessoa alternará rapidamente entre cockpit e cabine, receberá ajuda de personagens controlados pelo jogo ou encontrará objetivos simplificados. A existência do modo solo não explica sua execução.',
        'A FLEXUS confirmou convites e códigos de sala para jogar com amigos. A equipe também mencionou o chat por proximidade. Ainda não detalhou a busca pública por partidas. Confira [[/pt-br/dear-passengers-quantos-jogadores/|quantos jogadores cabem na sala]].'
      ]},
    ],
    localContext: [
      'No Brasil, “como jogar”, “como funciona” e “gameplay” convivem na mesma intenção. “Dear Passengers como jogar” responde a uma pergunta prática; “jogabilidade” é melhor para explicar sistemas. O nome do jogo permanece em inglês porque é uma marca, não uma frase a ser traduzida.',
      'A interface brasileira da Steam usa “Um jogador”, “Cooperativo on-line”, “Requisitos de sistema” e “Data de lançamento”. Empregamos esses termos reconhecíveis, mas deixamos claro que a interface do próprio jogo está marcada como indisponível em Português (Brasil).',
      'O limite atual de quatro pessoas vem das respostas da FLEXUS na Steam em 2 de outubro. O estúdio considera grupos maiores, mas ainda não garante essa opção para a estreia.'
    ],
    faqs: [
      { question: 'Como jogar Dear Passengers?', answer: 'Escolha passageiros e carga; durante o voo, divida pilotagem, serviço de cabine e resposta a emergências.' },
      { question: 'Dear Passengers tem modo solo?', answer: 'Sim. A Steam confirma um jogador, mas não explicou como uma pessoa administra todas as funções.' },
      { question: 'Dear Passengers é on-line?', answer: 'Sim. A FLEXUS confirmou convites e códigos de sala e mencionou o chat por proximidade.' },
      { question: 'Dear Passengers é simulador de voo?', answer: 'A FLEXUS confirmou o controle do avião e a possibilidade de remapear teclas. Ainda não sabemos o grau de realismo dos instrumentos.' },
      { question: 'Dear Passengers está em português?', answer: 'Não no momento. A Steam marca Português (Brasil) como indisponível para a interface do jogo.' },
      { question: 'Quando será possível jogar Dear Passengers?', answer: 'A Steam prevê o lançamento para o primeiro trimestre de 2027. Ainda não há dia definido nem demo pública.' },
    ], related: ['jogo-dear-passengers', 'dear-passengers-funcoes', 'dear-passengers-quantos-jogadores', 'dear-passengers-recursos-confirmados', 'jogos-parecidos-com-dear-passengers'],
  },
  {
    modifiedDate: '2026-12-31', verifiedDate: '31 de dezembro de 2026', slug: 'dear-passengers-quantos-jogadores', englishPath: '/dear-passengers-player-count/', germanPath: '/de/dear-passengers-spielerzahl/', arabicPath: '/ar/dear-passengers-player-count/', turkishPath: '/tr/dear-passengers-kac-kisilik/', chinesePath: '/zh-cn/dear-passengers-player-count/',
    keyword: 'Dear Passengers quantos jogadores', title: 'Dear Passengers: Quantos Jogadores? Coop e Limite da Sala',
    description: 'Dear Passengers aceita até quatro jogadores por sala. Saiba como jogar em dupla, entrar com código ou encarar o voo sozinho.',
    eyebrow: 'COOPERATIVO · ATÉ QUATRO JOGADORES', h1: 'Dear Passengers: quantos jogadores podem entrar na mesma partida?',
    intro: 'A sala de Dear Passengers comporta até quatro pessoas, incluindo quem criou a partida. Dá para jogar em dupla sem precisar completar o grupo. A Steam também confirma o modo solo.',
    answer: 'Segundo a FLEXUS, o limite atual é de quatro jogadores no cooperativo on-line. Os amigos poderão entrar por convite ou código de sala. O estúdio estuda ampliar esse limite, sem garantir a mudança para o lançamento.',
    note: 'A fonte do limite é a sessão de perguntas e respostas publicada pela FLEXUS na Steam em 2 de outubro de 2026. Tela dividida, coop local e crossplay continuam sem confirmação.',
    heroImage: '/images/hero-bg.webp', heroAlt: 'Tripulação na cabine para o guia de quantos jogadores Dear Passengers suporta',
    confirmed: ['Modo para um jogador', 'Cooperativo on-line para até quatro', 'Divisão entre cockpit e cabine'], unknown: ['Salas com mais de quatro pessoas', 'Crossplay', 'Tela dividida e coop local', 'Busca pública por partidas e ajustes de voz'],
    sections: [
      { id: 'sem-numero', kicker: 'RESPOSTA OFICIAL', heading: 'Quantas vagas há por sala de Dear Passengers?', paragraphs: [
        'A Steam lista os modos “Um jogador” e “Cooperativo on-line”. A FLEXUS explicou nas [[https://store.steampowered.com/news/app/4534960/view/675133527946167235|respostas de 2 de outubro]] que o máximo atual é de quatro pessoas no total.',
        'Se vocês são dois, um pode pilotar enquanto o outro cuida dos passageiros. Com quatro pessoas, dá para dividir a atenção entre o serviço, a bagagem e as emergências. São sugestões de organização, sem classes obrigatórias anunciadas.'
      ]},
      { id: 'online', kicker: 'COOPERATIVO ON-LINE', heading: 'O que já se sabe sobre o coop de Dear Passengers?', paragraphs: [
        'A proposta de Dear Passengers distribui trabalho: alguém pilota, enquanto outras pessoas cuidam de serviço, passageiros, carga e problemas da cabine. Isso confirma cooperação assimétrica entre áreas do avião. Não esclarece se todos podem trocar de função, se existe líder de sala ou se cada missão exige uma composição específica.',
        'Há convites e códigos de sala. A FLEXUS também mencionou o chat por proximidade, mas ainda não detalhou regiões dos servidores, entrada em voos já iniciados nem busca pública por partidas.'
      ]},
      { id: 'solo-crossplay', kicker: 'SOLO E PLATAFORMAS', heading: 'Modo solo, tela dividida e crossplay estão confirmados?', paragraphs: [
        'O modo solo está confirmado, mas seu funcionamento permanece aberto. Dear Passengers pode permitir alternância de postos, assistência automática ou outra solução; nenhuma delas foi anunciada. Por isso, não descrevemos personagens de IA como fato. A pergunta “dá para jogar sem amigos?” tem resposta sim; “como a cabine funciona sozinho?” ainda não.',
        'Windows pela Steam é a única plataforma confirmada. Sem versões de PlayStation, Xbox ou Switch anunciadas, não existe base para afirmar crossplay. A loja também não marca Remote Play Together nem coop local. O [[/pt-br/dear-passengers-data-de-lancamento/|guia de lançamento e plataformas]] acompanha mudanças sem criar páginas separadas para rumores de console.'
      ]},
    ],
    localContext: [
      'Para quem joga com mais quatro amigos, vale lembrar que o anfitrião ocupa uma das vagas. Um grupo de cinco pessoas excede o limite descrito pela FLEXUS.',
      'Se a ideia é jogar de casa com uma pessoa em outro lugar, o modo anunciado é o cooperativo on-line. Quem divide o mesmo computador ainda precisa aguardar informações sobre coop local.',
      'A FLEXUS ainda não divulgou dados sobre servidores no Brasil. O limite de jogadores não indica qual será a latência da sua conexão.'
    ],
    faqs: [
      { question: 'Quantos jogadores tem Dear Passengers?', answer: 'Há modo solo e cooperativo on-line para até quatro pessoas.' },
      { question: 'Dear Passengers é para quatro jogadores?', answer: 'Sim. Quatro é o limite atual, e a FLEXUS também prevê partidas em dupla.' },
      { question: 'Dá para jogar Dear Passengers sozinho?', answer: 'Sim, a Steam lista modo para um jogador; a adaptação das funções não foi explicada.' },
      { question: 'Dear Passengers tem tela dividida?', answer: 'Não há confirmação de tela dividida ou coop local.' },
      { question: 'Dear Passengers terá crossplay?', answer: 'Não foi anunciado; Windows é a única plataforma atual.' },
      { question: 'Dear Passengers tem matchmaking?', answer: 'A FLEXUS confirmou convites e códigos de sala. A busca pública por partidas não foi detalhada.' },
    ], related: ['dear-passengers-como-jogar', 'dear-passengers-funcoes', 'dear-passengers-data-de-lancamento', 'dear-passengers-demo'],
  },
  {
    slug: 'dear-passengers-data-de-lancamento', englishPath: '/dear-passengers-release-date/', germanPath: '/de/dear-passengers-release/', arabicPath: '/ar/dear-passengers-release/', turkishPath: '/tr/dear-passengers-cikis-tarihi/', chinesePath: '/zh-cn/dear-passengers-release-date/',
    keyword: 'Dear Passengers data de lançamento', title: 'Dear Passengers: data de lançamento no primeiro trimestre de 2027',
    description: 'A Steam prevê o lançamento de Dear Passengers no primeiro trimestre de 2027. Veja o que se sabe sobre preço no Brasil, demo, consoles e português brasileiro.',
    eyebrow: 'LANÇAMENTO NO BRASIL · ATUALIZADO', h1: 'Qual é a data de lançamento de Dear Passengers?',
    intro: 'A previsão de lançamento na Steam passou de 2026 para o primeiro trimestre de 2027. Para quem esperava jogar até o fim do ano, a nova previsão vai de janeiro a março de 2027.',
    answer: 'Dear Passengers tem lançamento previsto para o primeiro trimestre de 2027 no PC com Windows, pela Steam. Em 27 de dezembro de 2026, a página ainda não informava dia, preço em reais, pré-venda ou inscrição em testes abertos.',
    note: 'A data da verificação indica quando consultamos a loja. A Steam não informa nessa página em que dia a previsão mudou nem o motivo do adiamento.',
    heroImage: '/images/hero-bg.webp', heroAlt: 'Aeronave de Dear Passengers para o guia brasileiro de data de lançamento',
    confirmed: ['Primeiro trimestre de 2027', 'Windows PC', 'Distribuição pela Steam', 'FLEXUS como desenvolvedora e distribuidora'], unknown: ['Mês e dia exatos', 'Preço em reais', 'Consoles, Mac e Linux', 'Pré-venda ou acesso antecipado'],
    sections: [
      { id: 'janela', kicker: 'JANELA OFICIAL', heading: 'Quando sai Dear Passengers no Brasil?', paragraphs: [
        'A indicação Q1 2027 na Steam corresponde a janeiro, fevereiro e março. Ainda não há um mês definido nem horário de liberação para o Brasil.',
        'O dia 31 de dezembro que apareceu em sites de terceiros nunca foi uma data oficial. Da mesma forma, o fim do trimestre em 31 de março não determina o dia do lançamento.'
      ]},
      { id: 'preco-plataformas', kicker: 'PREÇO E PLATAFORMAS', heading: 'Dear Passengers terá preço no Brasil e versão para console?', paragraphs: [
        'O preço de Dear Passengers não foi publicado. Não existe valor em reais, dólar, desconto de lançamento ou confirmação de jogo gratuito. A tag “Gratuito para Jogar” pode aparecer entre marcadores populares enviados ou aplicados na Steam, mas marcador não substitui preço oficial nem botão de compra.',
        'Windows PC é a única plataforma listada. PlayStation 5, Xbox Series, Nintendo Switch, Mac, Linux, Game Pass e Epic Games Store não foram anunciados. Uma futura versão pode existir, mas ela precisa de comunicado próprio. O mesmo vale para crossplay e progressão compartilhada.'
      ]},
      { id: 'brasil-idioma', kicker: 'BRASIL E IDIOMA', heading: 'O lançamento brasileiro terá Português do Brasil?', paragraphs: [
        'A loja pode ser visualizada em português, mas a tabela de idiomas marca Português (Brasil) como indisponível para o produto. Dear Passengers atualmente oferece interface em inglês, árabe, chinês simplificado, turco, ucraniano e japonês; não há áudio ou legenda pt-BR confirmados.',
        'Isso não impede compra no Brasil quando o jogo for lançado, mas afeta acessibilidade e decisão de compra. Também não autoriza prometer preço regional. Este site oferece informação em português brasileiro e informa a ausência do idioma no jogo, sem misturar as duas coisas. A [[/pt-br/dear-passengers-noticias/|página de notícias]] acompanhará alterações oficiais.'
      ]},
    ],
    localContext: [
      'Adicione Dear Passengers à lista de desejos da Steam para receber o aviso de lançamento. O jogo ainda não está à venda.',
      'No Brasil, preço precisa ser citado em reais apenas quando a loja realmente o publica. Conversão especulativa em dólar ignora preço regional, impostos e mudanças de câmbio.',
      'A data dos testes fechados é independente do lançamento. Acompanhe o Discord da FLEXUS para saber quando haverá uma chamada para testes.'
    ],
    faqs: [
      { question: 'Quando lança Dear Passengers?', answer: 'No primeiro trimestre de 2027 para Windows. O dia ainda não foi anunciado.' },
      { question: 'Dear Passengers lança em 31 de dezembro?', answer: 'Não. A previsão atual da Steam é de janeiro a março de 2027.' },
      { question: 'Quanto vai custar Dear Passengers?', answer: 'O preço ainda não foi divulgado, inclusive no Brasil.' },
      { question: 'Dear Passengers vai sair para PS5 ou Xbox?', answer: 'Nenhuma versão de console foi anunciada.' },
      { question: 'Dear Passengers estará em português?', answer: 'A Steam marca Português (Brasil) como indisponível no produto atualmente.' },
      { question: 'Dear Passengers terá acesso antecipado?', answer: 'Acesso antecipado e pré-venda não foram anunciados.' },
    ], related: ['dear-passengers-noticias', 'dear-passengers-demo', 'dear-passengers-requisitos', 'dear-passengers-desenvolvedora-flexus'],
  },
  {
    slug: 'dear-passengers-demo', englishPath: '/dear-passengers-demo/', germanPath: '/de/dear-passengers-demo/', arabicPath: '/ar/dear-passengers-demo/', turkishPath: '/tr/dear-passengers-demo/',
    modifiedDate: '2026-12-27', verifiedDate: '27 de dezembro de 2026',
    keyword: 'Dear Passengers demo', title: 'Demo de Dear Passengers: testes fechados e acesso na Steam',
    description: 'A Steam ainda não oferece a demo de Dear Passengers. Confira os planos para testes fechados e onde acompanhar os avisos da FLEXUS.',
    eyebrow: 'DEMO E TESTES · 27 DE DEZEMBRO DE 2026', h1: 'Existe uma demo de Dear Passengers para baixar?',
    intro: 'Não há demo pública nem inscrição aberta para jogar Dear Passengers na Steam. A FLEXUS planeja testes fechados antes da estreia e recomenda acompanhar os avisos no Discord.',
    answer: 'Na consulta de 27 de dezembro de 2026, a Steam só permitia adicionar o jogo à lista de desejos. A FLEXUS falou sobre testes fechados em 2 de outubro, sem definir a data de acesso. O primeiro trimestre de 2027 é a previsão do jogo completo.',
    note: '“Planeja lançar” não significa “já lançou”. Só marcaremos a demo como disponível quando um canal oficial publicar acesso funcional e verificável.',
    heroImage: '/images/hero-bg.webp', heroAlt: 'Cabine oficial usada no guia brasileiro sobre a demo de Dear Passengers',
    confirmed: ['Participação da FLEXUS na Gamescom 2026', 'Testes fechados planejados pela FLEXUS', 'Jogo completo previsto para o primeiro trimestre de 2027'], unknown: ['Se uma build de Dear Passengers foi exibida na feira', 'Hands-on público', 'Data e conteúdo da demo', 'Steam Playtest ou botão de demo'],
    sections: [
      { id: 'estado', kicker: 'ESTADO ATUAL', heading: 'A demo de Dear Passengers já foi lançada?', paragraphs: [
        'Não. A página oficial de Dear Passengers na Steam oferece lista de desejos, mas não mostra botão de “Baixar demonstração” nem inscrição de Steam Playtest. Uma busca pode encontrar páginas que usam “demo”, “beta” ou “download” no título; sem ligação recíproca com FLEXUS ou Steam, isso não cria acesso legítimo.',
        'A comunidade pergunta quando saem beta e demo, inclusive em discussões exibidas pela Steam em português. Essas perguntas confirmam interesse, não uma resposta. O comentário de outro jogador dizendo que quer testar com amigos também não é convite oficial nem distribuição de chave.'
      ]},
      { id: 'gamescom', kicker: 'PLANO DA FLEXUS', heading: 'O que foi dito sobre a demo na Gamescom?', paragraphs: [
        'Em julho, um cofundador da FLEXUS falou sobre preparar uma versão para a Gamescom e liberar uma demo pública mais tarde. A feira terminou em 30 de agosto. A participação da equipe não comprova que os visitantes puderam jogar.',
        'Se surgir uma confirmação específica do jogo, registraremos build, data e tipo de acesso. Uma versão de evento e uma demo doméstica podem ter missões, estabilidade, controles ou limites diferentes. Até lá, não atribuímos a Dear Passengers hands-on público nem conteúdo observado na Gamescom.'
      ]},
      { id: 'seguranca', kicker: 'ACESSO SEGURO', heading: 'Como reconhecer um download legítimo da demo de Dear Passengers?', paragraphs: [
        'O caminho mais seguro é a própria página do produto na Steam ou um anúncio da FLEXUS que aponte para ela. Formulários externos devem ter ligação verificável em canal oficial. Arquivos executáveis, APK, torrent, “online fix” e chaves compartilhadas por terceiros não são uma demo confirmada.',
        'Dear Passengers é atualmente listado para Windows, então um APK de Android não combina com a plataforma oficial. Mesmo um arquivo para PC pode ser falso. O [[/pt-br/dear-passengers-baixar/|guia de download seguro]] explica sinais de domínio, assinatura e fonte sem hospedar arquivos.'
      ]},
    ],
    localContext: [
      'No Brasil, “demo”, “beta”, “teste” e “acesso antecipado” são usados como se fossem equivalentes, mas representam etapas diferentes. O título mantém “demo” porque é a consulta mais visível; o texto separa cada formato.',
      '“Baixar demo” tem intenção prática e alto risco de página enganosa. A resposta começa com disponibilidade real antes de explicar o plano da Gamescom.',
      'A Steam brasileira traduz demonstrações como “demonstração”, porém “demo” é a forma mais natural entre jogadores. Usamos os dois termos sem inventar uma versão localizada do jogo.'
    ],
    faqs: [
      { question: 'Dear Passengers tem demo?', answer: 'Ainda não há demo pública. A FLEXUS havia comunicado esse objetivo, mas a Steam não oferece demo nem Playtest.' },
      { question: 'Quando sai a demo de Dear Passengers?', answer: 'A data não foi anunciada.' },
      { question: 'Onde baixar a demo de Dear Passengers?', answer: 'Em nenhum lugar por enquanto. Verifique Steam e canais oficiais da FLEXUS.' },
      { question: 'Existe beta de Dear Passengers?', answer: 'A FLEXUS planeja testes fechados, sem inscrição aberta na Steam por enquanto.' },
      { question: 'Dear Passengers pôde ser testado na Gamescom?', answer: 'A presença da FLEXUS na feira foi confirmada. Não foi possível confirmar se os visitantes puderam jogar.' },
      { question: 'O progresso da demo vai para o jogo completo?', answer: 'Transferência de progresso não foi anunciada.' },
    ], related: ['dear-passengers-baixar', 'dear-passengers-data-de-lancamento', 'dear-passengers-noticias', 'dear-passengers-como-jogar'],
  },
  {
    slug: 'dear-passengers-baixar', englishPath: '/dear-passengers-download/', germanPath: '/de/dear-passengers-download/', arabicPath: '/ar/dear-passengers-download/', turkishPath: '/tr/dear-passengers-indir/', chinesePath: '/zh-cn/dear-passengers-download/',
    keyword: 'Dear Passengers baixar', title: 'Dear Passengers Baixar: Steam, Demo e Alerta de APK Falso',
    description: 'Dear Passengers baixar com segurança: situação oficial na Steam, ausência de versão pública, APK, torrent, crack, tamanho e páginas falsas.',
    eyebrow: 'DOWNLOAD SEGURO · SEM ARQUIVO FALSO', h1: 'Dear Passengers: onde baixar com segurança?',
    intro: 'A busca “Dear Passengers baixar” já existe no Brasil, mas o jogo ainda não foi lançado. Não há versão completa, demo pública, APK, crack ou torrent oficial. Esta página responde à intenção sem usar botão falso, contagem regressiva ou instalador que imite a Steam.',
    answer: 'Dear Passengers ainda não está disponível para download. A Steam prevê o lançamento no primeiro trimestre de 2027 e oferece a lista de desejos. A FLEXUS não liberou uma demo pública nem uma versão em APK.',
    note: 'Não hospedamos executáveis nem usamos botões de download para um produto indisponível. A disponibilidade é verificada diretamente na loja oficial antes de qualquer mudança de status.',
    heroImage: '/images/dear-passengers-download-safety.webp', heroAlt: 'Ilustração editorial de segurança para quem procura baixar Dear Passengers',
    confirmed: ['Página oficial ativa na Steam', 'Lançamento previsto para o primeiro trimestre de 2027', 'Windows como plataforma confirmada'], unknown: ['Data do download', 'Tamanho final do arquivo', 'Preço e proteção técnica', 'Pré-carregamento e regiões'],
    sections: [
      { id: 'agora', kicker: 'DISPONIBILIDADE', heading: 'É possível baixar Dear Passengers agora?', paragraphs: [
        'Não. A página de Dear Passengers informa que o jogo ainda não está disponível e oferece apenas a ação de adicionar à lista de desejos. Sem botão de compra, instalação ou demonstração, não existe arquivo oficial para baixar. Uma matéria brasileira pode usar “como baixar” para explicar a situação, mas isso não muda o estado da loja.',
        'O lançamento está previsto para Windows PC. Não há aplicativo Android ou iOS anunciado. Por isso, “Dear Passengers APK” é incompatível com as plataformas confirmadas. Sites podem reutilizar logo e capturas oficiais para parecer legítimos; identidade visual não substitui link vindo da Steam ou FLEXUS.'
      ]},
      { id: 'riscos', kicker: 'ARQUIVOS FALSOS', heading: 'APK, torrent e crack de Dear Passengers são oficiais?', paragraphs: [
        'Não. A FLEXUS não publicou APK, torrent, crack, repack, “online fix” ou versão grátis completa. Arquivos com esses rótulos podem pedir senha, extensão de navegador, desativação do antivírus ou login da Steam. Essas etapas criam risco de malware e roubo de conta sem fornecer o jogo real.',
        'Também não existe motivo para informar “tamanho do download” com base nos 4 GB da tabela mínima. Esse valor é espaço de armazenamento disponível exigido pela configuração atual, não o tamanho final do pacote. Atualizações, compressão e arquivos de lançamento podem alterar o download.'
      ]},
      { id: 'quando', kicker: 'QUANDO LANÇAR', heading: 'Como baixar Dear Passengers quando ficar disponível?', paragraphs: [
        'Quando o lançamento ocorrer, a página oficial da Steam deve exibir preço ou condição de acesso e o cliente instalará os arquivos. Confirme o App ID 4534960, o nome FLEXUS nos campos de desenvolvedora e distribuidora e o domínio steampowered.com. Não pesquise um espelho se a própria loja não liberar a instalação.',
        'Se uma demo pública vier antes, ela deve aparecer na loja ou em anúncio oficial verificável. O [[/pt-br/dear-passengers-demo/|status da demo de Dear Passengers]] acompanha essa diferença. Lista de desejos é a ação correta hoje; ela não baixa arquivos nem cobra valor.'
      ]},
    ],
    localContext: [
      '“Baixar” é mais natural no Brasil do que “descarregar”. Também aparecem “download PC”, “APK” e “torrent”. Reunimos essas formas numa página de segurança para não criar várias URLs atraindo a mesma intenção.',
      'A palavra “grátis” não pode ser deduzida de marcador popular ou ausência de preço. Até a Steam exibir modelo comercial, gratuito, pago e acesso antecipado são desconhecidos.',
      'A imagem desta página é editorial e não é captura de uma tela de download do jogo. Essa identificação impede que arte de segurança seja confundida com interface oficial.'
    ],
    faqs: [
      { question: 'Onde baixar Dear Passengers?', answer: 'Ainda não é possível; somente a página de lista de desejos está disponível na Steam.' },
      { question: 'Dear Passengers tem APK?', answer: 'Não. Android não foi anunciado e não existe APK oficial.' },
      { question: 'Existe torrent ou crack de Dear Passengers?', answer: 'Não existe versão oficial desse tipo; o jogo ainda não foi lançado.' },
      { question: 'Dear Passengers é grátis?', answer: 'O modelo comercial e o preço não foram anunciados.' },
      { question: 'Qual é o tamanho de Dear Passengers?', answer: 'O download final é desconhecido; 4 GB é o espaço mínimo listado, não tamanho confirmado.' },
      { question: 'Posso baixar a demo?', answer: 'Não agora. Uma demo pública é planejada, mas ainda não tem acesso.' },
    ], related: ['dear-passengers-demo', 'dear-passengers-requisitos', 'dear-passengers-data-de-lancamento', 'dear-passengers-noticias'],
  },
  {
    slug: 'dear-passengers-requisitos', englishPath: '/dear-passengers-system-requirements/', germanPath: '/de/dear-passengers-systemanforderungen/', arabicPath: '/ar/dear-passengers-system-requirements/', turkishPath: '/tr/dear-passengers-sistem-gereksinimleri/', chinesePath: '/zh-cn/dear-passengers-system-requirements/',
    keyword: 'Dear Passengers requisitos', title: 'Requisitos de Dear Passengers: Configuração Mínima para PC',
    description: 'Requisitos de Dear Passengers no PC: Windows 10, i5 2,5 GHz, 8 GB RAM, GTX 1060 ou RX 6600 XT, DirectX 12 e 4 GB, sem recomendados.',
    eyebrow: 'REQUISITOS PARA PC · VALORES OFICIAIS', h1: 'Quais são os requisitos de Dear Passengers no PC?',
    intro: 'Os requisitos de Dear Passengers já têm uma configuração mínima publicada na Steam. Recomendados, resolução, taxa de quadros e testes de notebook ainda não existem. Este guia mantém os valores como a loja os apresenta e evita transformar equivalência de hardware em benchmark não realizado.',
    answer: 'Os requisitos mínimos de Dear Passengers são Windows 10 de 64 bits, Intel Core i5 a 2,5 GHz ou equivalente, 8 GB de RAM, NVIDIA GeForce GTX 1060 ou AMD Radeon RX 6600 XT, DirectX 12 e 4 GB de espaço disponível. A FLEXUS ainda não publicou requisitos recomendados.',
    note: 'A tabela é copiada da fonte oficial com a data de verificação. “Mínimo” não garante qualidade específica, e 4 GB de armazenamento não é necessariamente o tamanho do download.',
    heroImage: '/images/hero-bg.webp', heroAlt: 'Imagem oficial para o guia brasileiro de requisitos de Dear Passengers',
    confirmed: ['Windows 10 de 64 bits', 'Core i5 a 2,5 GHz ou equivalente', '8 GB de RAM', 'GTX 1060 ou RX 6600 XT', 'DirectX 12 e 4 GB livres'], unknown: ['Configuração recomendada', 'Meta de resolução e FPS', 'Steam Deck', 'Notebook e gráficos integrados'],
    sections: [
      { id: 'tabela', kicker: 'CONFIGURAÇÃO MÍNIMA', heading: 'Tabela oficial de requisitos de Dear Passengers', paragraphs: [
        'A Steam lista sistema operacional Windows 10 de 64 bits; processador Intel Core i5 a 2,5 GHz ou equivalente; memória de 8 GB; placa de vídeo GeForce GTX 1060 ou Radeon RX 6600 XT; DirectX 12; e 4 GB de espaço disponível. Não há modelo específico de i5 nem detalhes de preset gráfico.',
        'A combinação GTX 1060 ou RX 6600 XT parece ampla porque as placas não têm desempenho idêntico em todos os jogos. Não corrigimos nem reinterpretamos a tabela: Dear Passengers está em desenvolvimento e a FLEXUS pode atualizá-la. O usuário deve tratar os valores como requisitos publicados, não como benchmark independente.'
      ]},
      { id: 'desempenho', kicker: 'O QUE NÃO ESTÁ NA TABELA', heading: 'Qual FPS e qualidade os requisitos de Dear Passengers entregam?', paragraphs: [
        'A loja não informa resolução, preset, taxa de quadros, versão do processador, VRAM, necessidade de SSD ou conexão de internet. Portanto, não é possível prometer 1080p a 60 FPS com a GTX 1060 nem dizer que a RX 6600 XT é recomendada. As duas aparecem na mesma linha mínima sem meta publicada.',
        'Notebook, GPU integrada e processadores abaixo de 2,5 GHz exigem teste real. Comparadores automáticos podem considerar apenas o nome do componente e ignorar geração, energia e refrigeração. Quando a demo for liberada, medições devem registrar versão, driver, cena, resolução e configuração.'
      ]},
      { id: 'plataformas', kicker: 'SISTEMA E COMPATIBILIDADE', heading: 'Dear Passengers roda em Mac, Linux ou Steam Deck?', paragraphs: [
        'Windows é o único sistema confirmado. A página não lista macOS ou SteamOS/Linux e não há anúncio de versão nativa. Compatibilidade por Proton não deve ser presumida antes de existir build pública. Da mesma forma, Dear Passengers ainda não tem classificação de compatibilidade com Steam Deck.',
        'A FLEXUS prevê suporte a controle e informou que será possível remapear teclas. Ainda não há uma lista completa de modelos e comandos. Veja o [[/pt-br/dear-passengers-como-jogar/|guia de jogabilidade]].'
      ]},
    ],
    localContext: [
      'No Brasil, “requisitos”, “requisitos mínimos”, “configuração” e “roda no meu PC” representam o mesmo funil. A URL usa “requisitos”, o termo oficial da Steam e a forma mais curta.',
      'Vírgula decimal é natural em “2,5 GHz”. Nomes de GPU, RAM e DirectX permanecem na nomenclatura técnica original para evitar ambiguidades.',
      'Algumas páginas locais acrescentam duração, engine e recomendados sem fonte. A tabela de Dear Passengers só inclui o que a Steam publicou e identifica todos os campos ausentes.'
    ],
    faqs: [
      { question: 'Quais são os requisitos mínimos de Dear Passengers?', answer: 'Windows 10 64 bits, i5 2,5 GHz, 8 GB RAM, GTX 1060 ou RX 6600 XT, DirectX 12 e 4 GB.' },
      { question: 'Quais são os requisitos recomendados?', answer: 'Ainda não foram publicados.' },
      { question: 'Dear Passengers roda em notebook?', answer: 'Não há teste oficial; depende do hardware real, energia e refrigeração.' },
      { question: 'Dear Passengers roda no Steam Deck?', answer: 'A compatibilidade com Steam Deck não foi avaliada oficialmente.' },
      { question: 'Dear Passengers precisa de SSD?', answer: 'A Steam não exige SSD na configuração atual.' },
      { question: 'Dear Passengers ocupa só 4 GB?', answer: 'A loja pede 4 GB livres; isso não confirma o tamanho final do download.' },
    ], related: ['dear-passengers-baixar', 'dear-passengers-como-jogar', 'dear-passengers-data-de-lancamento', 'dear-passengers-demo'],
  },
  {
    slug: 'dear-passengers-trailer', englishPath: '/dear-passengers-trailer/', germanPath: '/de/dear-passengers-trailer/', arabicPath: '/ar/dear-passengers-trailer/', turkishPath: '/tr/dear-passengers-fragman/',
    keyword: 'Dear Passengers trailer', title: 'Trailer de Dear Passengers: Cenas Confirmadas e Contexto',
    description: 'Trailer de Dear Passengers: análise do anúncio oficial e do teaser Another Friendslop Game, separando cenas, texto oficial, inferência e informação ausente.',
    eyebrow: 'TRAILER OFICIAL · ANÁLISE DE CENAS', h1: 'O que o trailer de Dear Passengers realmente confirma?',
    intro: 'O trailer de Dear Passengers apresenta cockpit, serviço de cabine, bagagem, clima e acidentes em cortes rápidos. Este guia diferencia descrição oficial, observação visual e interpretação. Também contextualiza o teaser “Another Friendslop Game” sem usar a controvérsia como prova de mecânica, data ou número de jogadores.',
    answer: 'O trailer de Dear Passengers confirma visualmente uma tripulação em primeira pessoa pilotando e trabalhando na cabine, com passageiros, cargas, objetos físicos, clima e emergências. O vídeo não confirma limite de jogadores, preço, data exata, consoles, VR, progressão ou controles. O teaser de 22 de julho também não trouxe esses dados.',
    note: 'Uma cena é registrada como observação, não como especificação técnica. Texto da Steam e anúncios da FLEXUS têm peso maior para plataforma, modos, idioma e lançamento.',
    heroImage: '/images/hero-bg.webp', heroAlt: 'Cena oficial usada na análise brasileira do trailer de Dear Passengers',
    confirmed: ['Cockpit e cabine em primeira pessoa', 'Passageiros e objetos reagindo à física', 'Serviço, carga e emergências', 'Dois vídeos oficiais publicados'], unknown: ['Salas para mais de quatro pessoas', 'Estrutura completa das missões', 'Lista de controles compatíveis e VR', 'Dia de lançamento, preço e consoles'],
    sections: [
      { id: 'anuncio', kicker: 'TRAILER DE ANÚNCIO', heading: 'Quais cenas aparecem no trailer de Dear Passengers?', paragraphs: [
        'O anúncio oficial mostra uma pessoa no cockpit e outras tarefas dentro da aeronave. Há atendimento, movimento de passageiros e bagagem, problemas estruturais e condições externas perigosas. Essas imagens são coerentes com a descrição da Steam: pilotar, trabalhar na cabine e tentar impedir que um problema vire desastre.',
        'Cortes de marketing não informam duração, ordem ou frequência. Um objeto, animal ou acidente visível pode ser evento raro, cena preparada ou conteúdo em desenvolvimento. Dear Passengers não deve ser descrito como campanha com sequência fixa apenas porque o trailer organiza imagens numa narrativa curta.'
      ]},
      { id: 'friendslop', kicker: 'TEASER DE 22 DE JULHO', heading: 'O que é o vídeo “Another Friendslop Game”?', paragraphs: [
        'No teaser de 37 segundos “Dear Passengers — Another Friendslop Game”, a FLEXUS dizia que o jogo se aproximava de dois milhões de listas de desejos. O anúncio de que chegou a essa marca veio em 31 de julho.',
        'O termo “friendslop” é usado de maneira autoconsciente para jogos sociais de caos e cooperação. Ele ajuda a entender o posicionamento do vídeo, não cria gênero técnico nem conjunto obrigatório de recursos. A reação política a nomes exibidos no trailer gerou discussão comunitária, mas não altera a ficha do produto.'
      ]},
      { id: 'nao-confirma', kicker: 'LIMITES DA EVIDÊNCIA', heading: 'O que o trailer de Dear Passengers não revela?', paragraphs: [
        'O limite de quatro pessoas foi explicado pela FLEXUS em outubro. Contar os personagens da cena não basta para saber o tamanho da sala. A visão em primeira pessoa também não confirma realidade virtual.',
        'Para informação prática, o trailer deve ser cruzado com Steam e declarações diretas. O [[/pt-br/dear-passengers-recursos-confirmados/|inventário de recursos confirmados]] registra cada afirmação por nível de evidência. Quando surgir vídeo novo, ele só justifica atualização se acrescentar cena ou declaração material.'
      ]},
    ],
    localContext: [
      'No Brasil, “trailer”, “trailer oficial” e “gameplay” frequentemente se misturam. Um trailer com cenas de jogo pode mostrar jogabilidade, mas não equivale a sessão contínua ou teste independente.',
      'A comunidade também procura a controvérsia do trailer. O contexto cabe na análise de vídeo e notícias; uma página isolada ampliaria um episódio sem nova intenção durável.',
      'O título oficial em inglês é preservado. “Another Friendslop Game” pode ser explicado, mas uma tradução inventada não deve substituir o nome publicado pela FLEXUS.'
    ],
    faqs: [
      { question: 'Onde assistir ao trailer oficial de Dear Passengers?', answer: 'Nos canais oficiais da FLEXUS e no vídeo de anúncio vinculado pela página do jogo.' },
      { question: 'O trailer confirma quatro jogadores?', answer: 'O limite atual de quatro jogadores foi confirmado pela FLEXUS nas respostas de outubro, e não pelo vídeo.' },
      { question: 'Dear Passengers terá VR?', answer: 'VR não foi anunciado; a câmera em primeira pessoa não é confirmação.' },
      { question: 'O teaser confirmou dois milhões de wishlists?', answer: 'O teaser de 22 de julho dizia que a marca estava próxima. A FLEXUS confirmou dois milhões em 31 de julho.' },
      { question: 'O trailer mostra gameplay real?', answer: 'Mostra cenas de jogo publicadas oficialmente, mas editadas; não é uma partida contínua.' },
      { question: 'O trailer revelou a data?', answer: 'Não. A Steam indica o primeiro trimestre de 2027.' },
    ], related: ['dear-passengers-recursos-confirmados', 'dear-passengers-como-jogar', 'dear-passengers-noticias', 'dear-passengers-quantos-jogadores'],
  },
  {
    slug: 'dear-passengers-noticias', englishPath: '/dear-passengers-news/', germanPath: '/de/dear-passengers-news/', arabicPath: '/ar/dear-passengers-news/', turkishPath: '/tr/dear-passengers-haberleri/',
    modifiedDate: '2026-12-27', verifiedDate: '27 de dezembro de 2026',
    keyword: 'Dear Passengers notícias', title: 'Dear Passengers Notícias: Wishlist, Trailer, Demo e Lançamento',
    description: 'A previsão de Dear Passengers mudou para o primeiro trimestre de 2027. Confira o que a FLEXUS anunciou sobre testes fechados e salas de quatro jogadores.',
    eyebrow: 'NOTÍCIAS VERIFICADAS · 27/12/2026', h1: 'Dear Passengers: notícias confirmadas e o que não mudou',
    intro: 'A previsão de estreia de Dear Passengers passou de 2026 para o primeiro trimestre de 2027. Conferimos a mudança na página da Steam em 27 de dezembro. Não há dia definido nem preço em reais.',
    answer: 'A nova previsão aparece na loja. A publicação mais recente da FLEXUS nas notícias da Steam continua sendo a mensagem de Halloween de 30 de outubro. Em 2 de outubro, o estúdio detalhou o cooperativo e os planos para testes fechados.',
    note: 'Rankings são fotografias datadas; números de wishlist são declarações da desenvolvedora. Ambos são registrados com fonte e não são convertidos em vendas, receita ou usuários ativos.',
    heroImage: '/images/dear-passengers-1-5-million-wishlists.webp', heroAlt: 'Arte oficial do marco de 1,5 milhão usada nas notícias brasileiras de Dear Passengers',
    confirmed: ['Mais de três milhões de listas de desejos segundo a FLEXUS', '2º lugar no Steam Top Wishlists em 27/12/2026', 'FLEXUS incluída como participante B2B no balanço oficial da Gamescom de 31/08', 'Primeiro trimestre de 2027'], unknown: ['Total vivo auditável pela Steam', 'Se uma build de Dear Passengers foi exibida na Gamescom', 'Se houve hands-on público na feira', 'Data e acesso da demo pública', 'Data exata e preço'],
    sections: [
      { id: 'lancamento-2027', kicker: 'STEAM · 27 DEZ 2026', heading: 'Estreia prevista entre janeiro e março de 2027', paragraphs: [
        'Ao conferir a [[/pt-br/dear-passengers-data-de-lancamento/|data de lançamento]] na Steam, encontramos a nova previsão para o primeiro trimestre de 2027. A loja não especifica em que dia ocorreu a mudança.',
        'Nas respostas de 2 de outubro, a FLEXUS explicou que até quatro pessoas podem jogar juntas por convite ou código de sala. O estúdio orientou os interessados em testes fechados a acompanhar o Discord. A mensagem de Halloween não abriu inscrições.'
      ]},
      { id: 'steam-wishlists', kicker: 'LISTAS DE DESEJOS', heading: 'Mais de três milhões de listas de desejos na Steam', paragraphs: [
        `No [[${officialUrls.kyivWishlists}|anúncio da Games Gathering Kyiv]], a FLEXUS informou que Dear Passengers já estava em mais de três milhões de listas de desejos na Steam.`,
        `Em 27 de dezembro de 2026, consultamos o [[${officialUrls.steamTopWishlists}|ranking de jogos mais desejados da Steam]] sem filtros de preferência. O jogo estava em 2º lugar, entre Deadlock e Light No Fire. A posição pode mudar e a contagem não mede vendas ou jogadores ativos.`
      ]},
      { id: 'flexus-top-three', kicker: 'FLEXUS · 2026-09-05 UTC', heading: "FLEXUS anuncia Top 3 nas listas de desejos", paragraphs: ["Em 5 de setembro de 2026 UTC, já 6 de setembro em Pequim, a FLEXUS anunciou que Dear Passengers chegou ao Top 3 das listas de desejos do Steam. Conferimos a publicação original em 18 de setembro. É um anúncio datado da desenvolvedora, não a posição ao vivo de hoje. O post não informa novo total de desejos, preço, data da demo ou dia de lançamento.", "[[https://x.com/Flexus_Games/status/2096355416355533302|Publicação original da FLEXUS]]"] },
      { id: 'linha-tempo', kicker: 'LINHA DO TEMPO', heading: 'Quais são as últimas notícias de Dear Passengers?', paragraphs: [
        'Em 2 de setembro, a listagem pública da Steam Top Wishlists, verificada sem filtros de preferências pessoais, colocou Dear Passengers na 4ª posição. É um recorte datado e variável, não ranking de vendas, quantidade absoluta de contas ou previsão de receita.',
        'A FLEXUS informou dois milhões de wishlists em 31 de julho. A marca de julho veio depois de 1,5 milhão e foi superada quando a equipe anunciou mais de três milhões na Games Gathering Kyiv. O post de 31 de julho permanecia, em 2 de setembro, a notícia mais recente dedicada ao jogo no feed da Steam.'
      ]},
      { id: 'demo-produto', kicker: 'DESENVOLVIMENTO', heading: 'As notícias mudaram data, demo ou plataformas?', paragraphs: [
        'A Steam agora prevê o lançamento entre janeiro e março de 2027 para Windows. A FLEXUS confirmou salas de até quatro jogadores. A loja ainda não informa preço nem oferece demo ou inscrição pública. O português brasileiro continua fora da lista de idiomas.',
        'A Gamescom terminou em 30 de agosto, e o balanço oficial da organização publicado em 31 de agosto incluiu a FLEXUS como participante B2B. Não há confirmação de que uma build de Dear Passengers tenha sido exibida nem de que tenha ocorrido hands-on público. A [[/pt-br/dear-passengers-demo/|página da demo]] separa participação do estúdio, possível build de feira e acesso doméstico.'
      ]},
      { id: 'como-filtrar', kicker: 'FILTRO EDITORIAL', heading: 'Como avaliamos uma notícia sobre Dear Passengers?', paragraphs: [
        'Primeiro verificamos se a afirmação está na Steam, canal oficial da FLEXUS ou entrevista direta identificada. Depois registramos data e palavras exatas. Uma matéria brasileira é útil para descobrir interesse e vocabulário, mas não substitui a fonte quando anuncia especificação, número ou calendário.',
        'A página brasileira Tera Time, por exemplo, apresenta 31 de dezembro, 35 horas de história, 150 horas para completar e percentuais de conclusão para Dear Passengers antes do lançamento. Esses campos não têm suporte na Steam e são marcados como não confirmados, não reproduzidos como ficha técnica.'
      ]},
    ],
    localContext: [
      '“Notícias” e “novidades” são naturais no Brasil. Usamos “notícias” para a rota e “novidades” em chamadas, mantendo um único hub cronológico para não abrir uma página fina a cada postagem.',
      'Wishlists pode aparecer como “listas de desejos”. O número é sempre atribuído à FLEXUS, enquanto a posição é vinculada à lista pública da Steam.',
      'Datas seguem o padrão DD/MM/AAAA no contexto brasileiro. Títulos só recebem “hoje” quando a página é realmente revisada naquele dia, evitando frescor artificial.'
    ],
    faqs: [
      { question: 'Qual é a última notícia de Dear Passengers?', answer: 'A loja passou a indicar o primeiro trimestre de 2027. A última notícia da FLEXUS na Steam é a mensagem de Halloween de 30 de outubro.' },
      { question: 'Quantas listas de desejos incluem Dear Passengers?', answer: 'A FLEXUS informou que o jogo passou de três milhões de listas de desejos na Steam. Na consulta de 27 de dezembro de 2026, estava em 2º lugar.' },
      { question: 'A data de lançamento mudou?', answer: 'Sim. A Steam alterou a previsão de 2026 para o primeiro trimestre de 2027.' },
      { question: 'A demo foi lançada?', answer: 'Não; existe plano, mas nenhum acesso público.' },
      { question: 'Dear Passengers tem data de 31 de dezembro?', answer: 'Não. A previsão atual da Steam é de janeiro a março de 2027.' },
      { question: 'Quantas pessoas jogam Dear Passengers?', answer: 'Há modo solo e cooperativo on-line para até quatro jogadores por sala.' },
    ], related: ['dear-passengers-data-de-lancamento', 'dear-passengers-demo', 'dear-passengers-trailer', 'dear-passengers-desenvolvedora-flexus'],
  },
  {
    slug: 'dear-passengers-recursos-confirmados', englishPath: '/dear-passengers-confirmed-features/', germanPath: '/de/dear-passengers-bestaetigte-features/', arabicPath: '/ar/dear-passengers-confirmed-features/', turkishPath: '/tr/dear-passengers-ozellikleri/',
    keyword: 'Dear Passengers recursos confirmados', title: 'Dear Passengers: Recursos Confirmados e Sistemas Desconhecidos',
    description: 'Recursos confirmados de Dear Passengers: coop on-line, solo, cockpit, cabine, física, clima e risco, sem transformar trailer em promessa.',
    eyebrow: 'INVENTÁRIO DE EVIDÊNCIAS', h1: 'Quais recursos de Dear Passengers estão realmente confirmados?',
    intro: 'Na Steam e nas respostas de outubro, a FLEXUS explicou como será o voo. Veja o que a equipe confirmou sobre a cabine, a física e o cooperativo e quais pontos ainda precisam de uma demonstração pública.',
    answer: 'Dear Passengers tem modo solo e cooperativo on-line para até quatro pessoas. A FLEXUS confirma pilotagem, tarefas de cabine, escolha de passageiros e carga, física, clima e progressão entre voos. A lista completa de recompensas ainda não foi publicada.',
    note: '“Confirmado” exige texto oficial explícito. “Observado” descreve apenas uma cena. “Planejado” pode mudar. “Desconhecido” é a resposta correta quando a FLEXUS ainda não publicou o detalhe.',
    heroImage: '/images/hero-bg.webp', heroAlt: 'Imagem oficial para o inventário brasileiro de recursos de Dear Passengers',
    confirmed: ['Um jogador e coop on-line para até quatro pessoas', 'Pilotagem e trabalho de cabine', 'Passageiros, carga e objetos físicos', 'Clima, turbulência e bolsas de ar', 'Risco por maior pagamento'], unknown: ['Recompensas e duração', 'Classes e habilidades', 'Busca pública por partidas', 'Acessibilidade e salas maiores'],
    sections: [
      { id: 'modos-tarefas', kicker: 'MODOS E TAREFAS', heading: 'Quais modos e funções Dear Passengers confirma?', paragraphs: [
        'A Steam marca Dear Passengers como jogo para uma pessoa e cooperativo on-line. A descrição coloca um integrante no cockpit e outros trabalhando na cabine. Pilotar, servir passageiros, controlar problemas e proteger carga fazem parte do conceito oficial. Isso não determina quantas pessoas entram nem obriga cada jogador a uma classe permanente.',
        'A equipe escolhe passageiros e cargas antes do voo, assumindo mais problemas em troca de maior pagamento. A frase confirma uma relação de risco e recompensa. Ela não confirma loja, moeda, árvore de melhorias, empresa administrável ou campanha. O destino do dinheiro permanece desconhecido.'
      ]},
      { id: 'fisica-clima', kicker: 'FÍSICA E AMBIENTE', heading: 'Como física e clima entram em Dear Passengers?', paragraphs: [
        'Passageiros, bagagem e objetos soltos reagem à física, e as ações do piloto podem afetar a cabine. A descrição também lista clima dinâmico, turbulência e bolsas de ar. Esses elementos sustentam a proposta de caos compartilhado, mas não fornecem modelo de dano, intensidade, geração procedural ou quantidade de eventos.',
        'Vídeos mostram emergências e situações incomuns. Uma cena observada comprova que aquele material foi publicado, não que todo item terá sistema próprio ou aparecerá na versão final. Dear Passengers está em desenvolvimento; conteúdo, equilíbrio e apresentação podem mudar antes do lançamento.'
      ]},
      { id: 'nao-anunciado', kicker: 'NÃO ANUNCIADO', heading: 'Quais recursos de Dear Passengers ainda são incertos?', paragraphs: [
        'A FLEXUS confirmou convites e códigos de sala e mencionou o chat por proximidade. Faltam detalhes sobre busca pública por partidas, coop local, tela dividida, Steam Deck, salvamento e duração das missões. A data exata ainda não foi anunciada.',
        'Páginas de fãs podem criar funções como marechal, intendente ou especialista em crocodilos. Dear Passengers mostra tarefas, mas não publica esse sistema de classes. O [[/pt-br/dear-passengers-funcoes/|guia de funções]] descreve cockpit e cabine sem transformar ações em profissões jogáveis confirmadas.'
      ]},
    ],
    localContext: [
      'Brasileiros buscam “recursos”, “como é o jogo”, “o que dá para fazer” e “gameplay”. A página de recursos funciona como ficha verificável, enquanto “como jogar” explica o ciclo sem disputar o mesmo título.',
      'A interface da Steam está traduzida, mas o produto não está em Português (Brasil). Essa diferença é um fato de acessibilidade, não um recurso de gameplay.',
      'Listas são fáceis de copiar e inflar. Cada item desta página precisa permanecer rastreável a texto ou material oficial e ser removido se a fonte mudar.'
    ],
    faqs: [
      { question: 'Quais recursos Dear Passengers confirma?', answer: 'Solo, coop on-line, pilotagem, cabine, passageiros, carga, física, clima e risco por pagamento.' },
      { question: 'Dear Passengers tem classes?', answer: 'Classes fixas não foram anunciadas.' },
      { question: 'Dear Passengers tem física?', answer: 'Sim, passageiros, bagagem e objetos de cabine são descritos como físicos.' },
      { question: 'Dear Passengers tem clima dinâmico?', answer: 'Sim, clima, turbulência e bolsas de ar estão na descrição oficial.' },
      { question: 'Dear Passengers tem chat de voz?', answer: 'A FLEXUS já mencionou o chat por proximidade, sem detalhar o alcance ou os ajustes de voz.' },
      { question: 'Dear Passengers terá progressão?', answer: 'Sim. A FLEXUS confirmou que haverá progressão entre voos. Os detalhes das recompensas ainda não foram divulgados.' },
    ], related: ['jogo-dear-passengers', 'dear-passengers-como-jogar', 'dear-passengers-funcoes', 'dear-passengers-quantos-jogadores'],
  },
  {
    slug: 'dear-passengers-funcoes', englishPath: '/dear-passengers-roles/', germanPath: '/de/dear-passengers-rollen/', arabicPath: '/ar/dear-passengers-roles/', turkishPath: '/tr/dear-passengers-rolleri/',
    keyword: 'Dear Passengers funções', title: 'Funções em Dear Passengers: Piloto e Equipe de Cabine',
    description: 'Funções em Dear Passengers: o que piloto e equipe de cabine fazem, tarefas confirmadas, coordenação e classes que ainda não foram anunciadas.',
    eyebrow: 'TRIPULAÇÃO · TAREFAS SEM CLASSES INVENTADAS', h1: 'Quais são as funções da tripulação em Dear Passengers?',
    intro: 'As funções em Dear Passengers se dividem visualmente entre cockpit e cabine, mas a FLEXUS não anunciou classes fixas, seleção de personagem ou árvore de habilidade por profissão. Este guia descreve responsabilidades confirmadas e evita nomes de função criados por wikis concorrentes.',
    answer: 'Dear Passengers confirma que uma pessoa pode pilotar enquanto outras trabalham dentro da cabine, atendem passageiros, protegem carga e reagem a problemas. Não está confirmado se “piloto” e “comissário” são classes permanentes, se todos trocam de posto ou se existem cargos adicionais com habilidades próprias.',
    note: 'Usamos “função” como tarefa no voo, não como classe técnica. Um cargo só será listado como classe quando a interface ou documentação oficial demonstrar seleção, regras e habilidades.',
    heroImage: '/images/hero-bg.webp', heroAlt: 'Tripulação oficial para o guia brasileiro de funções em Dear Passengers',
    confirmed: ['Pilotar a aeronave', 'Trabalhar dentro da cabine', 'Servir e controlar passageiros', 'Proteger carga e reagir a incidentes'], unknown: ['Classes fixas', 'Troca de função', 'Habilidades e recompensas por função', 'Composição obrigatória da equipe'],
    sections: [
      { id: 'piloto', kicker: 'COCKPIT', heading: 'Qual é a função do piloto em Dear Passengers?', paragraphs: [
        'A função mais clara no cockpit é pilotar. Clima, turbulência e bolsas de ar podem tornar a viagem instável, e manobras afetam pessoas e objetos na cabine. Dear Passengers conecta a condução ao trabalho do restante da equipe. Ainda não há detalhes sobre instrumentos, procedimentos, combustível, navegação ou nível de realismo.',
        'A FLEXUS prevê suporte a controle e permite remapear teclas, mas ainda não detalhou todos os comandos de voo. Não há planos atuais para suporte completo a HOTAS.'
      ]},
      { id: 'cabine', kicker: 'EQUIPE DE CABINE', heading: 'O que a equipe de cabine faz em Dear Passengers?', paragraphs: [
        'A cabine envolve serviço de comida e bebida, controle de passageiros, proteção de bagagem e resposta a incidentes. Como passageiros e objetos reagem à física, uma tarefa simples pode mudar quando o avião sofre movimento brusco. Essa descrição confirma responsabilidades, não uma classe chamada “comissário” com atributos definidos.',
        'Não foram publicados inventário, barra de humor, receitas, primeiros socorros detalhados ou especializações. Cenas podem mostrar ferramentas e ações diferentes, porém cada uma precisa de contexto antes de ser tratada como sistema. A equipe pode improvisar, mas a FLEXUS ainda não explicou regras de troca.'
      ]},
      { id: 'coordenacao', kicker: 'COORDENAÇÃO', heading: 'Como as funções de Dear Passengers se conectam?', paragraphs: [
        'Uma manobra pode atrapalhar o serviço de bordo. Por isso, vale combinar quem avisa o piloto quando surgir um problema. A FLEXUS mencionou o chat por proximidade, sem detalhar seu alcance.',
        'O limite de quatro pessoas não determina as funções de cada uma. Dá para jogar em dupla. O [[/pt-br/dear-passengers-quantos-jogadores/|guia de número de jogadores]] explica como entrar em uma sala.'
      ]},
    ],
    localContext: [
      '“Funções”, “papéis” e “classes” não são sinônimos perfeitos. No Brasil, função descreve o que alguém faz; classe sugere sistema formal. Escolhemos “funções” porque é compatível com a evidência atual.',
      '“Comissário de bordo” é uma tradução natural para trabalho de cabine, mas a Steam em inglês usa linguagem ampla de tripulação. O guia evita atribuir profissão regulamentada a cada personagem.',
      'Wikis concorrentes publicaram cargos e especialistas sem fonte. A versão brasileira oferece valor justamente ao separar tarefa visível de classe inexistente.'
    ],
    faqs: [
      { question: 'Quais são as funções em Dear Passengers?', answer: 'Pilotar, trabalhar na cabine, servir passageiros, proteger carga e responder a problemas.' },
      { question: 'Dear Passengers tem classes?', answer: 'Nenhum sistema de classes fixas foi anunciado.' },
      { question: 'Dá para trocar de função?', answer: 'A FLEXUS ainda não explicou troca de posto.' },
      { question: 'Existe engenheiro em Dear Passengers?', answer: 'Manutenção pode aparecer em cenas, mas uma classe de engenheiro não foi confirmada.' },
      { question: 'A equipe precisa de piloto?', answer: 'Pilotar é uma tarefa central, porém as regras de composição não foram divulgadas.' },
      { question: 'Dear Passengers tem chat de voz?', answer: 'A FLEXUS mencionou o chat por proximidade, sem detalhar todas as opções de voz.' },
    ], related: ['dear-passengers-como-jogar', 'dear-passengers-recursos-confirmados', 'dear-passengers-quantos-jogadores', 'dear-passengers-trailer', 'jogos-parecidos-com-dear-passengers'],
  },
  {
    slug: 'dear-passengers-desenvolvedora-flexus', englishPath: '/dear-passengers-developer-flexus/', germanPath: '/de/dear-passengers-entwickler-flexus/', arabicPath: '/ar/dear-passengers-developer/', turkishPath: '/tr/dear-passengers-gelistiricisi/',
    keyword: 'Dear Passengers desenvolvedora', title: 'Quem Desenvolve Dear Passengers? Perfil Verificado da FLEXUS',
    description: 'Desenvolvedora de Dear Passengers: o papel da FLEXUS, fontes oficiais, planos de demo, números de wishlist e informações ainda desconhecidas.',
    eyebrow: 'DESENVOLVEDORA E DISTRIBUIDORA', h1: 'Quem é a desenvolvedora de Dear Passengers?',
    intro: 'A desenvolvedora de Dear Passengers é a FLEXUS, que também aparece como distribuidora na Steam. Este perfil reúne apenas identidade vinculada ao produto, declarações diretas e anúncios datados. Domínios de fãs, bancos automáticos e alegações comunitárias não são apresentados como fala do estúdio.',
    answer: 'A FLEXUS desenvolve e distribui Dear Passengers para Windows. A previsão da Steam é o primeiro trimestre de 2027. O estúdio usa Unity e planeja testes fechados antes da estreia.',
    note: 'Identidade e produto são verificados na Steam. Planos vêm de entrevista atribuída. Números de wishlist são declarações da desenvolvedora, não auditoria independente de vendas ou jogadores.',
    heroImage: '/images/hero-bg.webp', heroAlt: 'Imagem oficial para o perfil brasileiro da desenvolvedora FLEXUS',
    confirmed: ['FLEXUS como desenvolvedora', 'FLEXUS como distribuidora', 'Windows no primeiro trimestre de 2027', 'Testes fechados planejados'], unknown: ['Versão da Unity', 'Orçamento e equipe final', 'Parceiros de console', 'Data exata e modelo comercial'],
    sections: [
      { id: 'identidade', kicker: 'IDENTIDADE OFICIAL', heading: 'Qual empresa faz Dear Passengers?', paragraphs: [
        'Os campos de desenvolvedora e distribuidora da página oficial de Dear Passengers mostram FLEXUS. Valve opera a Steam, mas não desenvolve o jogo. Sites com nomes parecidos, wikis e guias independentes não representam o estúdio só porque usam a marca ou capturas oficiais.',
        'Uma conta social precisa estar ligada pela Steam, site do estúdio ou referência verificável para ser tratada como oficial. Ao citar uma pessoa da FLEXUS, mantemos nome, publicação, data e condição da fala. Uma entrevista sobre intenção futura não equivale a recurso já entregue.'
      ]},
      { id: 'declaracoes', kicker: 'O QUE A FLEXUS DISSE', heading: 'Quais planos a desenvolvedora anunciou para Dear Passengers?', paragraphs: [
        'A descrição do produto apresenta uma tripulação da pior companhia aérea, dividida entre cockpit e cabine. Em entrevista direta, um cofundador falou sobre preparar uma build jogável para a Gamescom e liberar uma demo pública posteriormente. Até agora, a página da Steam não oferece essa demo.',
        `No [[${officialUrls.kyivWishlists}|anúncio da Games Gathering Kyiv]], a FLEXUS informou que Dear Passengers já estava em mais de três milhões de listas de desejos na Steam.`,
        'Em 31 de julho, a FLEXUS informou que Dear Passengers havia chegado a dois milhões de listas de desejos. O número representa interesse, não vendas ou jogadores ativos.'
      ]},
      { id: 'limites', kicker: 'INFORMAÇÕES AUSENTES', heading: 'O que ainda não sabemos sobre a produção de Dear Passengers?', paragraphs: [
        'A FLEXUS confirmou o uso da Unity. A versão da engine, o orçamento, a composição final da equipe e o cronograma detalhado ainda não foram publicados.',
        'A experiência anterior de uma empresa em jogos móveis não confirma Android para este produto. Da mesma forma, uma vaga de emprego não prova automaticamente tecnologia usada em Dear Passengers. O [[/pt-br/dear-passengers-noticias/|hub de notícias]] atualiza o perfil quando uma declaração oficial muda o produto.'
      ]},
    ],
    localContext: [
      'No Brasil, “desenvolvedora”, “quem fez”, “empresa do jogo” e “produtora” aparecem na mesma intenção. Steam usa “Desenvolvedor” e “Distribuidora”; explicamos os dois papéis mesmo quando a marca é igual.',
      'FLEXUS não deve ser traduzida nem confundida com Valve. O nome de marca permanece idêntico em português e nos dados estruturados.',
      'Números de wishlist são sempre acompanhados de “segundo a FLEXUS”. Essa atribuição evita que uma declaração de marketing pareça medição independente.'
    ],
    faqs: [
      { question: 'Quem desenvolve Dear Passengers?', answer: 'A FLEXUS, que também é listada como distribuidora.' },
      { question: 'Valve desenvolve Dear Passengers?', answer: 'Não. Valve opera a Steam; a desenvolvedora é a FLEXUS.' },
      { question: 'Qual engine Dear Passengers usa?', answer: 'A FLEXUS confirmou em 2 de outubro que o jogo usa Unity.' },
      { question: 'A FLEXUS confirmou uma demo?', answer: 'Confirmou o plano de uma build de Gamescom e uma demo pública posterior, sem data.' },
      { question: 'O que significa a marca de três milhões?', answer: 'Segundo a FLEXUS, o jogo entrou em mais de três milhões de listas de desejos da Steam. A contagem não mede jogadores ativos.' },
      { question: 'Dear Passengers terá versão mobile?', answer: 'Não foi anunciada; Windows é a única plataforma confirmada.' },
    ], related: ['dear-passengers-noticias', 'dear-passengers-demo', 'dear-passengers-data-de-lancamento', 'dear-passengers-recursos-confirmados'],
  },
  {
    slug: 'jogos-parecidos-com-dear-passengers', englishPath: '/games-like-dear-passengers/', germanPath: '/de/spiele-wie-dear-passengers/', arabicPath: '/ar/games-like-dear-passengers/', turkishPath: '/tr/dear-passengers-benzeri-oyunlar/',
    keyword: 'jogos parecidos com Dear Passengers', title: 'Jogos Parecidos com Dear Passengers: Coop, Física e Caos',
    description: 'Jogos parecidos com Dear Passengers por mecânica: R.E.P.O., Lethal Company, Overcooked! 2 e Sky Team, com semelhanças e diferenças claras.',
    eyebrow: 'COMPARAÇÃO POR MECÂNICA', h1: 'Quais jogos são parecidos com Dear Passengers?',
    intro: 'Quem procura jogos parecidos com Dear Passengers pode querer cooperação, física caótica, tarefas simultâneas ou tema de voo. A lista não chama qualquer jogo popular de alternativa: cada recomendação está ligada a um recurso confirmado e inclui a diferença que impede comparação enganosa.',
    answer: 'R.E.P.O. se aproxima pela física e coordenação; Lethal Company, por risco e comunicação; Overcooked! 2, pela divisão de serviço sob pressão; e Sky Team, pela cooperação no cockpit. Nenhum reproduz exatamente a combinação ainda não lançada de pilotagem, cabine, passageiros e carga de Dear Passengers.',
    note: 'Dear Passengers ainda não foi testado publicamente. A comparação usa apenas recursos oficiais e não afirma experiência prática, qualidade ou equivalência total.',
    heroImage: '/images/hero-bg.webp', heroAlt: 'Cabine oficial no guia brasileiro de jogos parecidos com Dear Passengers',
    confirmed: ['Coop on-line', 'Física de passageiros e objetos', 'Funções simultâneas', 'Risco por maior recompensa'], unknown: ['Ritmo final das partidas', 'Progressão e repetição', 'Salas para mais de quatro pessoas', 'Preço e avaliação pública'],
    sections: [
      { id: 'criterios', kicker: 'CRITÉRIOS', heading: 'O que torna um jogo parecido com Dear Passengers?', paragraphs: [
        'Usamos quatro eixos confirmados: coordenação on-line, objetos físicos, responsabilidades em áreas diferentes e escolha de risco por pagamento. Ter avião não basta; ser coop também não. Dear Passengers combina cockpit e cabine, então uma recomendação pode se aproximar de uma parte e divergir nas outras.',
        'Como Dear Passengers ainda não tem demo pública, não podemos comparar duração, dificuldade, progressão ou sensação dos controles. A lista descreve proximidade de conceito. Quando houver versão jogável, o método deverá registrar o que foi realmente testado e atualizar diferenças.'
      ]},
      { id: 'fisica-risco', kicker: 'FÍSICA E RISCO', heading: 'R.E.P.O. e Lethal Company lembram Dear Passengers?', paragraphs: [
        'R.E.P.O. é relevante por manipulação física e erros coletivos que mudam uma tarefa simples. Lethal Company se aproxima por metas de grupo, risco e necessidade de comunicação. Os dois têm atmosfera de horror e objetivos próprios; nenhum oferece serviço de passageiros e pilotagem de uma companhia aérea.',
        'A comparação com “friendslop” explica o apelo social, mas não deve apagar gênero e tom. Dear Passengers é apresentado como ação, aventura, indie e comédia cooperativa. Popularidade de outro jogo não prova que sistemas, quantidade de pessoas ou progressão serão iguais.'
      ]},
      { id: 'servico-voo', kicker: 'SERVIÇO E COCKPIT', heading: 'Overcooked! 2 e Sky Team são boas alternativas?', paragraphs: [
        'Overcooked! 2 aproxima a divisão de tarefas de serviço em espaço apertado, sob pressão e com consequências coletivas. Não tem voo ou física de passageiros. É uma referência útil para grupos interessados no ritmo de atendimento e coordenação da cabine.',
        'Sky Team é um jogo de tabuleiro para duas pessoas focado em comunicação no cockpit. Ele não é videogame em tempo real, mas ajuda a comparar decisões compartilhadas de voo. Para física espontânea, R.E.P.O. é mais próximo; para serviço, Overcooked! 2. Verifique preço, idioma e plataforma nas lojas oficiais de cada produto.'
      ]},
    ],
    localContext: [
      'No Brasil, “jogos parecidos”, “jogos tipo” e “alternativas” expressam descoberta. “Jogos parecidos com Dear Passengers” é a consulta mais clara; “alternativa” pode sugerir substituto completo que ainda não podemos provar.',
      'Preço brasileiro e suporte pt-BR são importantes, mas mudam. Em vez de copiar promoções, o guia direciona às lojas oficiais e mantém a comparação em mecânicas duráveis.',
      'Não usamos experiência em primeira pessoa com Dear Passengers porque não existe build pública. Essa transparência evita análise falsa de um produto não lançado.'
    ],
    faqs: [
      { question: 'Quais jogos são parecidos com Dear Passengers?', answer: 'R.E.P.O., Lethal Company, Overcooked! 2 e Sky Team se aproximam por aspectos diferentes.' },
      { question: 'Dear Passengers é como Lethal Company?', answer: 'Há coop, risco e comunicação, mas tema, tarefas e tom são diferentes.' },
      { question: 'Dear Passengers é jogo de terror?', answer: 'Não foi classificado oficialmente como terror; comédia e caos cooperativo dominam a apresentação.' },
      { question: 'Existe outro jogo coop de avião?', answer: 'Sky Team aproxima comunicação de cockpit, mas é jogo de tabuleiro e não replica a cabine física.' },
      { question: 'O que jogar enquanto Dear Passengers não lança?', answer: 'Escolha R.E.P.O. para física, Lethal Company para risco ou Overcooked! 2 para serviço cooperativo.' },
      { question: 'Esses jogos têm português?', answer: 'O suporte varia; confira a tabela de idioma na loja oficial de cada jogo.' },
    ], related: ['dear-passengers-como-jogar', 'dear-passengers-recursos-confirmados', 'dear-passengers-quantos-jogadores', 'dear-passengers-data-de-lancamento'],
  },
];

export const portugueseHomeGuide: PortugueseGuide = {
  modifiedDate: '2026-12-31', verifiedDate: '31 de dezembro de 2026', slug: '', englishPath: '/', germanPath: '/de/', arabicPath: '/ar/', turkishPath: '/tr/', chinesePath: '/zh-cn/',
  keyword: 'jogo Dear Passengers', title: 'Jogo Dear Passengers: Guia em Português do Brasil',
  description: 'O jogo Dear Passengers está previsto para o primeiro trimestre de 2027 no PC. Confira os requisitos, o modo solo, o coop de até quatro pessoas e a situação da demo.',
  eyebrow: 'GUIA BRASILEIRO · VERIFICADO EM 31/12/2026', h1: 'Jogo Dear Passengers: informações verificadas para o Brasil',
  intro: 'Em Dear Passengers você pilota e cuida da cabine da pior companhia aérea do mundo. Dá para encarar o voo sozinho ou dividir as tarefas com amigos. A Steam prevê a estreia para o primeiro trimestre de 2027.',
  answer: 'A previsão atual de Dear Passengers é de janeiro a março de 2027 no PC com Windows. O cooperativo aceita até quatro pessoas por sala. A loja ainda não mostra preço em reais, data exata, demo pública nem suporte a português brasileiro.',
  note: 'Este guia brasileiro prioriza Steam, vídeos oficiais da FLEXUS e entrevistas diretas. Matéria local ajuda a identificar vocabulário e dúvidas, mas não pode criar data, duração, número de jogadores ou suporte de idioma.',
  heroImage: '/images/hero-bg.webp', heroAlt: 'Imagem oficial da cabine no guia brasileiro do jogo Dear Passengers',
  confirmed: ['Primeiro trimestre de 2027 para Windows', 'Um jogador e coop on-line para até quatro pessoas', 'Cockpit, cabine, passageiros e cargas', 'Requisitos mínimos publicados', 'Interface pt-BR indisponível'],
  unknown: ['Data e preço no Brasil', 'Salas com mais de quatro pessoas', 'Consoles e crossplay', 'Data da demo pública', 'Requisitos recomendados'],
  sections: [
    { id: 'o-que-e', kicker: 'RESPOSTA RÁPIDA', heading: 'O que é o jogo Dear Passengers?', paragraphs: [
      'Dear Passengers é um jogo de ação, aventura e cooperação desenvolvido e distribuído pela FLEXUS. A equipe precisa levar passageiros e carga ao destino enquanto uma aeronave pouco confiável cria problemas. Uma pessoa pilota; outras podem servir, controlar a cabine e lidar com incidentes antes que se acumulem.',
      'Passageiros, bagagem e objetos soltos reagem às manobras e turbulências. A FLEXUS confirmou a progressão entre voos. Ainda faltam os detalhes das recompensas e da duração de cada missão.'
    ]},
    { id: 'buscas-brasil', kicker: 'PREÇO E COOPERATIVO', heading: 'O que conferir antes de jogar com amigos?', paragraphs: [
      'Se você quer comprar o jogo, confira a [[/pt-br/dear-passengers-data-de-lancamento/|previsão de lançamento]]. A Steam ainda não publicou o [[/pt-br/dear-passengers-preco/|preço em reais]] nem abriu a pré-venda. Para jogar no console, confira a situação de [[/pt-br/dear-passengers-ps5/|Dear Passengers no PS5]].',
      'Para jogar com amigos, veja [[/pt-br/dear-passengers-quantos-jogadores/|quantos jogadores cabem em uma sala]]. A FLEXUS confirmou convites e códigos de sala. Você também pode jogar em dupla.'
    ]},
    { id: 'estado', kicker: 'ESTADO DO PRODUTO', heading: 'Qual é a situação de lançamento, demo e idioma?', paragraphs: [
      `Segundo a [[${officialUrls.kyivWishlists}|Games Gathering Kyiv]], Dear Passengers entrou em mais de três milhões de listas de desejos. Em 27 de dezembro de 2026, o jogo estava em [[${officialUrls.steamTopWishlists}|2º lugar entre os mais desejados da Steam]]. A posição pode mudar.`,
      'A previsão passou para o primeiro trimestre de 2027. A FLEXUS recomenda acompanhar o Discord para saber sobre os testes fechados. A Steam ainda não oferece demo pública nem inscrição aberta.',
      'A loja pode ser navegada em português brasileiro, porém a tabela do jogo marca Português (Brasil) como indisponível. Isso significa que este site explica o produto em pt-BR, não que Dear Passengers tenha menus, voz ou legenda em português. O [[/pt-br/dear-passengers-data-de-lancamento/|guia de lançamento]] mantém essa diferença visível.'
    ]},
    { id: 'fontes-e-correcoes', kicker: 'FONTES E CORREÇÕES', heading: 'Como o guia brasileiro verifica Dear Passengers?', paragraphs: [
      'Steam é a fonte principal para plataforma, modos, idioma e hardware. Vídeos oficiais comprovam cenas, não especificações. Entrevistas diretas dão contexto para planos de demo. Informação sensível ao tempo recebe data; quando um fato não foi anunciado, a resposta é “desconhecido”.',
      'Para conferir a versão certa na loja, procure o número 4534960 no endereço da Steam e veja se a FLEXUS aparece como desenvolvedora e distribuidora. Outros jogos de aviação têm datas, demos e preços próprios.'
    ]},
  ],
  localContext: [
    'Se você recebeu um link, confira o nome do estúdio antes de combinar uma partida. Dear Passengers é da FLEXUS e tem o número 4534960 na Steam.',
    'A demo que já dá para baixar com o número 5734740 é de ALL PASSENGERS BUCKLE UP, da Bonkworks. O lançamento previsto para 12 de janeiro de 2027 é desse outro jogo.',
    'Para acompanhar Dear Passengers, use “Adicionar à lista de desejos”. A Steam ainda não oferece a compra nem a inscrição pública para testes.'
  ],
  faqs: [
    { question: 'Quando lança o jogo Dear Passengers?', answer: 'A Steam indica o primeiro trimestre de 2027 para Windows, sem dia definido.' },
    { question: 'Dear Passengers está disponível em português?', answer: 'Não. A Steam marca Português (Brasil) como indisponível no produto.' },
    { question: 'Quantos jogadores podem jogar Dear Passengers?', answer: 'Há modo solo e cooperativo on-line com limite atual de quatro pessoas.' },
    { question: 'Dá para baixar Dear Passengers?', answer: 'Ainda não. Hoje só é possível adicionar o jogo à lista de desejos.' },
    { question: 'Dear Passengers tem demo?', answer: 'Uma demo pública é planejada, mas não existe download ou data agora.' },
    { question: 'Quais são os requisitos mínimos?', answer: 'Windows 10 64 bits, i5 2,5 GHz, 8 GB RAM, GTX 1060 ou RX 6600 XT, DirectX 12 e 4 GB.' },
  ], related: ['jogo-dear-passengers', 'dear-passengers-como-jogar', 'dear-passengers-data-de-lancamento', 'dear-passengers-quantos-jogadores'],
};

export const portugueseGuideBySlug = new Map(portugueseGuides.map((guide) => [guide.slug, guide]));
export const portugueseGuideByEnglishPath = new Map(portugueseGuides.map((guide) => [guide.englishPath, guide]));
