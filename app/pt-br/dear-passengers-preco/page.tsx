import PlatformGuide, { guideMetadata, type Guide } from '@/components/PlatformGuide';

const steam = 'https://store.steampowered.com/app/4534960/Dear_Passengers/?l=brazilian';

const guide: Guide = {
  lang: 'pt-BR',
  kind: 'price',
  path: '/pt-br/dear-passengers-preco/',
  title: 'Dear Passengers: preço em reais e onde conferir na Steam',
  description: 'Dear Passengers: preço em reais ainda não divulgado pela FLEXUS. Entenda o marcador de jogo grátis e confira o app 4534960 na Steam antes de comprar.',
  heading: 'Dear Passengers: preço no Brasil e pré-venda',
  eyebrow: 'Guia de compra para PC',
  intro: 'Ainda não há um valor oficial para o Brasil. Em 31 de dezembro de 2026, conferimos a página de Dear Passengers. Preço em reais e pré-venda seguem sem anúncio. Você já pode adicionar o jogo à lista de desejos da Steam de graça. Isso não reserva uma cópia nem garante que o jogo será gratuito.',
  imageAlt: 'Avião com malas voando pela cabine na capa do guia “Dear Passengers: preço no Brasil”',
  stats: [
    ['Valor em R$', 'A divulgar'],
    ['Pré-venda', 'Sem oferta'],
    ['Jogo da FLEXUS', 'App 4534960'],
  ],
  primary: ['Conferir na Steam', steam],
  secondary: ['Ver previsão de lançamento', '/pt-br/dear-passengers-data-de-lancamento/'],
  table: {
    title: 'Dear Passengers: preço, acesso e o que já dá para fazer',
    headers: ['O que aparece', 'O que significa', 'Como decidir'],
    rows: [
      ['Lista de desejos', 'Você pode acompanhar o jogo sem pagar.', 'Salve a página da FLEXUS para voltar à mesma ficha.'],
      ['Marcador “Gratuito para jogar”', 'A comunidade pode sugerir esse marcador.', 'Espere a oferta da loja para saber se haverá uma versão gratuita.'],
      ['Valor em dólar em uma matéria', 'Pode ser uma estimativa com base em outros jogos.', 'Espere o valor em R$ na sua conta brasileira.'],
      ['Anúncio de Airline Chaos', 'O anúncio se refere a outro jogo, da FLYFISH.', 'Confira o nome do estúdio e o número do aplicativo.'],
      ['Previsão para 2027', 'O lançamento está previsto para janeiro a março.', 'Ainda não há dia marcado para comprar ou jogar.'],
    ],
  },
  sections: [
    {
      id: 'valor-em-reais',
      title: 'Quanto separar para comprar o jogo no Brasil?',
      paragraphs: [
        'Vai reunir os amigos para trabalhar na cabine de Dear Passengers? Preço por pessoa costuma ser a primeira dúvida da turma. Um moderador da comunidade do jogo na Steam disse que a ideia é cobrar um valor compatível com o de outros títulos do gênero. A resposta não cita quais jogos servem de referência nem dá uma faixa de valores.',
        'Lembre o último cooperativo que vocês compraram juntos. Todo mundo achou que valeu a pena pelo que pagou? Combinem um limite que caiba no bolso de todos. Assim fica mais fácil decidir se vão jogar no lançamento ou esperar uma promoção.',
      ],
      caption: 'Os passageiros aparecem com marcações coloridas no editor Unity. A imagem mostra a cabine durante o desenvolvimento do jogo.',
    },
    {
      id: 'qual-jogo',
      title: 'É o jogo da FLEXUS ou Dear Passengers: Airline Chaos?',
      paragraphs: [
        'Antes de levar uma oferta ao grupo, abra o link e procure o nome do estúdio. No jogo de tripulação que acompanhamos aqui, a FLEXUS aparece como desenvolvedora e distribuidora. Na barra de endereços, o número logo depois de /app/ é 4534960. Esse trecho continua igual mesmo quando você troca o idioma da loja.',
        'O número 5303060 identifica Dear Passengers: Airline Chaos, da FLYFISH. Encontramos o registro na Comunidade Steam, mas a página da loja não abriu na consulta de dezembro. Uma oferta antiga vale só para aquele jogo. Se alguém mandar uma captura de tela cortada com o título Dear Passengers, peça o link completo antes de comparar valores. A imagem de um avião e as duas primeiras palavras do título podem coincidir.',
      ],
      link: ['Comparar as fichas dos dois jogos na Steam (em inglês)', '/dear-passengers-steam/#compare-games'],
      caption: 'Dear Passengers: preço da versão da FLEXUS deve ser conferido no app 4534960.',
    },
    {
      id: 'quando-sai-o-preco',
      title: 'Dear Passengers: preço e data saem juntos?',
      paragraphs: [
        'A Steam mudou a previsão de 2026 para o primeiro trimestre de 2027. Esse período vai de janeiro a março. A indicação cobre o lançamento do jogo para PC com Windows e deixa em aberto quando a equipe pretende divulgar o valor. Não há motivo para contar com a abertura de vendas no primeiro dia de janeiro.',
        'Ao acompanhar os anúncios de Dear Passengers, preço de lançamento e desconto merecem uma leitura separada. Se a equipe divulgar o valor do jogo, veja em que moeda ele foi anunciado. Se mencionar uma promoção, procure o período de validade e a edição incluída. Uma faixa de festival na página da loja, sozinha, não garante desconto.',
      ],
      link: ['Acompanhar a nova previsão de lançamento', '/pt-br/dear-passengers-data-de-lancamento/'],
      caption: 'De janeiro a março de 2027 é a janela prevista para Dear Passengers. Preço de pré-venda ainda não foi anunciado.',
    },
    {
      id: 'conta-da-turma',
      title: 'Uma cópia serve para jogar com mais três amigos?',
      paragraphs: [
        'A FLEXUS explicou em 2 de outubro que dá para jogar sozinho, em dupla ou com até quatro pessoas no total. É possível chamar amigos por convite ou código de sala. O código ajuda a entrar na mesma partida. Ele não comprova que alguém sem o jogo terá acesso.',
        'Para fazer a conta de Dear Passengers, preço unitário e número de licenças precisam estar claros. Se a loja exigir uma cópia por participante, uma dupla pagará duas vezes o valor individual e um grupo completo pagará quatro vezes esse valor. Quem já tiver uma licença válida pode ficar fora da conta.',
        'Também vale perguntar quem realmente vai jogar no primeiro fim de semana. Se só duas pessoas puderem, a dupla já consegue começar. A equipe ainda não anunciou pacote para quatro nem passe de amigo.',
      ],
      link: ['Ver como funciona a partida em dupla ou em grupo', '/pt-br/dear-passengers-quantos-jogadores/'],
      caption: 'De uma a quatro pessoas na partida. A capacidade da sala não informa quantas cópias uma oferta inclui.',
    },
    {
      id: 'acesso-gratis',
      title: 'O que fazer se aparecer um link para jogar de graça?',
      paragraphs: [
        'Abra a Steam pelo aplicativo ou pelo endereço que você salvou e procure uma opção para instalar, testar ou solicitar acesso. Na consulta de 31 de dezembro, não havia demo pública nem inscrição aberta no Steam Playtest. A FLEXUS comentou planos de testes fechados e indicou o Discord para acompanhar novidades.',
        'Em anúncios de Dear Passengers, preço zero pode se referir a outra experiência. Um exemplo é Cabin Crisis, minijogo gratuito deste site que roda no navegador. Ele foi criado de forma independente e não dá acesso ao jogo da FLEXUS.',
        'Se uma página oferecer uma chave em troca de um pagamento para entrar no teste, volte aos canais do estúdio e confira as condições. Evite baixar instaladores de terceiros ou informar a senha da Steam no formulário.',
      ],
      link: ['Checar a disponibilidade da demo', '/pt-br/dear-passengers-demo/'],
      caption: 'Antes de baixar, confira se a página da Steam indica a FLEXUS como desenvolvedora e o Windows como sistema compatível.',
    },
    {
      id: 'loja-brasileira',
      title: 'Dear Passengers: preço em dólar vale para o Brasil?',
      paragraphs: [
        'Abra a loja com a conta que você usa para comprar no Brasil. Na página de Dear Passengers, procure a opção de compra perto das informações de lançamento. Quando houver uma oferta, confira a moeda, a edição e o que vem incluído. Se houver mais de uma opção, procure primeiro o jogo base.',
        'Imagine que um amigo no exterior envie uma captura da loja com o preço em dólar. Mesmo que o valor seja oficial naquele país, multiplicar pela cotação do dia só dá uma conversão. A oferta brasileira pode ter um valor próprio. A tradução da página para português também não muda, por si só, a região da sua conta.',
        'Na hora de fechar a compra de Dear Passengers, preço anunciado e total do carrinho podem divergir. Confira se entrou outro produto por engano ou se o prazo de um desconto já terminou.',
      ],
    },
    {
      id: 'vale-a-pena',
      title: 'O que conferir antes de decidir pela compra',
      paragraphs: [
        'Para quem vai assumir os pedidos dos passageiros em Dear Passengers, preço baixo talvez não resolva a maior dúvida da turma. Todos conseguem acompanhar as instruções? A página da Steam está disponível em português, mas a tabela de idiomas do jogo ainda não inclui português do Brasil. Se alguém depende de menus em português, reveja essa tabela antes de fechar a compra.',
        'Confira também em que aparelho cada pessoa pretende jogar. A ficha da FLEXUS cobre PC com Windows. Quem só tem PS5 ainda não tem uma versão confirmada para comprar. E, se a ideia for jogar em duas pessoas no mesmo PC, espere a confirmação de tela dividida. O anúncio de cooperativo online não garante essa opção.',
      ],
      link: ['Consultar a situação do jogo no PS5', '/pt-br/dear-passengers-ps5/'],
    },
  ],
  faq: [
    {
      question: 'Dear Passengers: preço em reais já foi confirmado?',
      answer: 'Ainda não. A referência a jogos do mesmo gênero não traz valor em R$. O primeiro lugar para conferir a oferta brasileira é a ficha 4534960 da Steam.',
    },
    {
      question: 'O marcador “Gratuito para jogar” confirma que o jogo será grátis?',
      answer: 'Não. Se aparecer na Steam, o marcador pode ter sido sugerido pelos jogadores. Para contar com acesso gratuito, espere o anúncio da FLEXUS ou uma opção da própria loja que permita obter o jogo completo sem pagar.',
    },
    {
      question: 'A lista de desejos garante o valor de lançamento?',
      answer: 'Não. Ao adicionar Dear Passengers, você salva o link do jogo. Nenhuma cópia fica reservada, não há cobrança e você não ganha um desconto automático.',
    },
    {
      question: 'Posso comprar o jogo de presente para um amigo?',
      answer: 'A ficha ainda não tem uma oferta de compra. Quando as vendas abrirem, confira se a Steam permite enviar aquela edição de presente para a conta do seu amigo.',
    },
    {
      question: 'Quanto custa jogar em dupla?',
      answer: 'Ainda faltam o valor individual e as regras de acesso. Se cada um precisar da própria cópia, somem os dois valores finais exibidos nas respectivas contas.',
    },
    {
      question: 'Como avisar o grupo quando aparecer uma oferta?',
      answer: 'Para compartilhar a oferta de Dear Passengers, preço por pessoa em R$, edição e link da FLEXUS são os dados mais úteis. Se houver desconto com prazo definido, inclua o último dia da promoção.',
    },
  ],
  sources: [
    ['Dear Passengers: preço e disponibilidade na Steam brasileira', steam],
    ['Discussão sobre Dear Passengers: preço comentado pela moderação (em inglês)', 'https://steamcommunity.com/app/4534960/discussions/0/579425364008468733/'],
    ['Respostas da FLEXUS de 2 de outubro', 'https://store.steampowered.com/news/app/4534960/view/675133527946167235'],
    ['Dear Passengers: Airline Chaos na Comunidade Steam', 'https://steamcommunity.com/app/5303060/'],
    ['Site da FLEXUS para Dear Passengers', 'https://dearpassengers.game/'],
  ],
  related: [
    ['Como baixar Dear Passengers com segurança', '/pt-br/dear-passengers-baixar/'],
    ['Novidades da FLEXUS', '/pt-br/dear-passengers-noticias/'],
    ['Guia de Dear Passengers em português', '/pt-br/jogo-dear-passengers/'],
  ],
};

export const metadata = guideMetadata(guide);

export default function Page() {
  return <PlatformGuide guide={guide} />;
}
