import { Lecture, TimelineMilestone, FaqItem } from '../types';
import fotoMarceloVeras from '../assets/images/foto-marcelo-veras.jpg';
import fotoLeandroBorges from '../assets/images/foto-leandro-borges.jpg';
import fotoMarcusAndre from '../assets/images/foto-marcus-andre-vieira.jpg';
import fotoRosangela from '../assets/images/foto-rosangela-ribeiro.jpg';
import fotoSergioCampos from '../assets/images/foto-sergio-de-campos.jpg';
import fotoErnestoAnzalone from '../assets/images/foto-ernesto-anzalone.jpg';
import fotoCristianeBarreto from '../assets/images/foto-cristiane-barreto.jpg';
import fotoBartyraCastro from '../assets/images/foto-bartyra-ribeiro-de-castro.jpg';
import fotoMarceloWagner from '../assets/images/foto-marcelo-wagner-de-lima-e-souza.jpg';

export const CAMPAIGN_META = {
  courseTitle: 'Estruturas Clínicas — Fundamentos da Prática Clínica Lacaniana',
  courseSubtitle:
    'Mais do que oferecer respostas prontas, o curso propõe um percurso de estudo e discussão com psicanalistas de diferentes trajetórias e experiências clínicas, criando um espaço para acompanhar como os fundamentos da Psicanálise podem orientar a leitura singular de cada caso.',
  courseTagline: 'Seja parte desta causa de formação e solidariedade',
  campaignName: 'Todos pelo Joe',
  campaignGoal: 'R$ 570.000,00',
  goalAmount: 570000,
  currentRaisedAmount: 184500,
  coursePrice: 'R$ 697',
  installmentPrice: 'em até 12x',
  kiwifyUrl: 'https://kiwify.com.br/',
  vakinhaUrl: 'https://www.vakinha.com.br/',
  pixKey: 'todospelojoe@solidariedade.org.br',
  pixBeneficiary: 'Campanha Todos pelo Joe / Joel',
  startDate: '05 de outubro',
  endDate: '14 de dezembro',
  guaranteeText: 'Garantia de 7 dias contados a partir da primeira aula (05/10), conforme definido na reunião.',
  ctaFinalText:
    'Entender estrutura clínica não é sobre acumular rótulos — é sobre ganhar segurança para conduzir um tratamento. E, ao se inscrever, você também faz parte da campanha “Todos pelo Joe”. Garanta sua vaga no Curso Livre Estruturas Clínicas.',
};

export const WHY_STUDY_DATA = {
  title: 'Por que estudar estruturas clínicas?',
  paragraphs: [
    'Na clínica lacaniana, estrutura não é uma etiqueta diagnóstica. O que importa é escutar/ler como cada sujeito, em sua singularidade, lida com seu sofrimento psíquico.',
    'Estudar as estruturas clínicas é uma forma de localizar a posição do sujeito diante do Outro, da falta, da castração, do desejo e do gozo — e isso tem consequências diretas para a direção do tratamento.',
    'Estudar as estruturas hoje é importante porque a clínica contemporânea frequentemente se apresenta em formas que não cabem facilmente nas apresentações clássicas.',
  ],
  highlights: [
    {
      title: 'Além dos Rótulos Diagnósticos',
      description: 'Estrutura não é classificação estática, mas a chave para escutar o sujeito em sua singularidade.',
    },
    {
      title: 'Consequências Diretas na Direção do Tratamento',
      description: 'Localizar a posição do sujeito frente ao Outro, à falta, à castração, ao desejo e ao gozo orienta os atos clínicos.',
    },
    {
      title: 'Respostas para a Clínica Contemporânea',
      description: 'Compreender manifestações clínicas atuais que desafiam as apresentações clássicas da psicopatologia.',
    },
  ],
};

export const TARGET_AUDIENCE_DATA = {
  title: 'Para quem é o Curso Livre',
  lead: 'Estruturas Clínicas — Fundamentos da Prática Clínica Lacaniana é um curso voltado ao apoio financeiro ao tratamento do Joe, destinado a quem deseja conhecer, compreender e aprofundar a noção de estrutura clínica a partir da psicanálise lacaniana.',
  body: 'É indicado para estudantes e profissionais de Psicologia, da área da saúde, das humanidades e saúde mental; profissionais PSI que atuam na clínica; estudantes e pesquisadores de Psicanálise; e pessoas que já possuem contato com o saber psicanalítico e desejam aprofundar conceitos fundamentais, articulando teoria e clínica.',
  conclusion: 'Um curso para quem quer ir além das classificações que atualmente proliferam no senso comum.',
  audiences: [
    'Estudantes e profissionais de Psicologia, saúde mental e humanidades',
    'Profissionais PSI que atuam na prática clínica',
    'Estudantes, pesquisadores e praticantes da Psicanálise',
    'Quem busca articular teoria rigorosa e direção de tratamento na clínica lacaniana',
    'Pessoas comprometidas com a causa solidária Todos pelo Joe',
  ],
};

export const HOW_IT_WORKS_DATA = {
  title: 'Como funciona',
  items: [
    {
      number: '01',
      title: '9 aulas e encontros semanais',
      description: 'Um percurso consistente com psicanalistas de destaque nacional, articulando teoria e casos.',
    },
    {
      number: '02',
      title: 'Início: 5 de outubro | Término: 14 de dezembro',
      description: 'Encontros às segundas-feiras (com aula especial no sábado 21/11 com Ernesto Anzalone).',
    },
    {
      number: '03',
      title: 'Aulas ao vivo pelo Zoom',
      description: 'Ambiente interativo para tirar dúvidas e acompanhar debates com os professores.',
    },
    {
      number: '04',
      title: 'Gravações com acesso por 1 ano',
      description: 'Conteúdo gravado para você assistir ou rever quando e onde quiser durante 12 meses.',
    },
    {
      number: '05',
      title: 'Grupo exclusivo de avisos',
      description: 'Canal direto para receber links, lembretes de aula e materiais complementares.',
    },
    {
      number: '06',
      title: 'Plataforma oficial Kiwify',
      description: 'Inscrição segura com liberação imediata de acesso e parcelamento facilitado.',
    },
  ],
};

export const CAUSE_DATA = {
  title: "Causa 'Todos pelo Joe'",
  headline: 'Aprender também é uma forma de cuidar.',
  paragraphs: [
    'Este curso nasceu de uma causa real, urgente e muito próxima a nós.',
    'A campanha “Todos pelo Joe” foi criada para contribuir com o custeio financeiro do tratamento oncológico de um amigo psicanalista da nossa comunidade, o Joe. Por isso, toda a arrecadação deste curso será destinada à campanha, transformando cada inscrição em uma forma concreta de apoio.',
    'Aqui, formação e solidariedade caminham juntas.',
    'Você pode participar fazendo o curso e, ao mesmo tempo, contribuindo diretamente para essa causa. Ou, se preferir apoiar o Joe sem participar das aulas, também pode fazer uma doação diretamente para a campanha.',
    'E este curso é uma das formas que encontramos para fazer essa mobilização acontecer, em prol de uma pessoa amada que necessita de nosso apoio. Toda uma comunidade decidiu se mobilizar.',
    'Você tem a oportunidade de aprender com grandes nomes da Psicanálise brasileira e, ao mesmo tempo, ajudar a custear o tratamento oncológico de alguém que faz parte das nossas vidas; porque solidariedade também pode vir na forma oferta de conhecimento.',
  ],
};

export const INVESTMENT_DATA = {
  title: 'Investimento',
  price: 'R$ 697',
  installment: 'ou em até 12x no cartão',
  features: [
    'Nove aulas ao vivo pelo Zoom com grandes nomes da psicanálise lacaniana',
    'Acesso às gravações de todas as aulas',
    'Acesso a um grupo de avisos e informações, para que você não perca nenhum encontro',
    'Acesso de 1 ano às gravações das aulas e conteúdos',
    '100% da arrecadação líquida destinada ao tratamento do Joel',
  ],
  guaranteeNotice: 'Garantia incondicional de 7 dias contados a partir da primeira aula (05/10).',
};

export const LECTURES_DATA: Lecture[] = [
  {
    id: 'aula-01',
    date: '2026-10-05',
    displayDate: '05/10',
    time: '20h às 21h30 (Segunda-feira)',
    speakerName: 'Marcelo Veras',
    speakerTitle: 'Psiquiatra e Psicanalista (AMP / EBP)',
    topic: '“Porquê ainda nos servimos das estruturas?”',
    confirmed: true,
    isSpecialEvent: true,
    specialEventNote: 'Aula Inaugural • Lançamento especial do livro "Conversa de Louco" com sorteio de exemplares aos inscritos.',
    bio: 'Psicanalista, membro da Associação Mundial de Psicanálise (AMP) e da Escola Brasileira de Psicanálise (EBP). Psiquiatra pela Universidade Federal da Bahia (UFBA) e coordenador do PsiU — Programa de Saúde Mental e Psicanálise da UFBA. Autor dos livros "A loucura entre nós", "Selfie — logo existo", "Ruídos e silêncios da vida confinada" e "A morte de si", finalista do Prêmio Jabuti 2024.',
    credentials: ['Membro AMP e EBP', 'Psiquiatra pela UFBA', 'Coordenador do PsiU UFBA', 'Finalista Prêmio Jabuti 2024'],
    books: ['Conversa de Louco (Lançamento)', 'A morte de si', 'A loucura entre nós', 'Selfie — logo existo', 'Ruídos e silêncios da vida confinada'],
    instagramUrl: 'https://www.instagram.com/marcelofveras/',
    instagramHandle: '@marcelofveras',
    photoUrl: fotoMarceloVeras,
    avatarSeed: 'marcelo-veras',
    colorAccent: '#2E4D64',
  },
  {
    id: 'aula-02',
    date: '2026-10-19',
    displayDate: '19/10',
    time: '20h às 21h30 (Segunda-feira)',
    speakerName: 'Leandro Borges',
    speakerTitle: 'Psicólogo, Mestre em Psicologia e Psicanalista',
    topic: '“Entre a falta e o Outro: as estruturas clínicas em Lacan”',
    confirmed: true,
    bio: 'Psicólogo pela PUC Goiás, Mestre em Psicologia pela PUC Goiás e psicanalista de orientação lacaniana. Professor de pós-graduação em Psicanálise e participante da Escola Brasileira de Psicanálise (EBP). É um dos idealizadores e apresentadores do programa Divã na CBN, da CBN Goiânia.',
    credentials: ['Mestre em Psicologia pela PUC Goiás', 'Participante da EBP', 'Apresentador "Divã na CBN"', 'Professor de Pós-graduação'],
    instagramUrl: 'https://www.instagram.com/leandro_borges/',
    instagramHandle: '@leandro_borges',
    photoUrl: fotoLeandroBorges,
    avatarSeed: 'leandro-borges',
    colorAccent: '#5F7666',
  },
  {
    id: 'aula-03',
    date: '2026-10-26',
    displayDate: '26/10',
    time: '20h às 21h30 (Segunda-feira)',
    speakerName: 'Marcus André Vieira',
    speakerTitle: 'Psiquiatra, Doutor em Psicanálise e AME (EBP / AMP)',
    topic: '“Por onde anda a perversão?”',
    confirmed: true,
    bio: 'Psiquiatra, psicanalista, Doutor em Psicanálise pela Universidade de Paris VIII. Analista Membro de Escola (AME) da Escola Brasileira de Psicanálise (EBP) e da Associação Mundial de Psicanálise (AMP). Professor aposentado do Departamento de Psicologia da PUC-Rio. Foi Diretor da EBP e Presidente da EBP-Rio. Autor de diversos livros seminais sobre clínica lacaniana.',
    credentials: ['AME da EBP e AMP', 'Doutor por Paris VIII', 'Ex-Diretor Nacional da EBP', 'Professor Aposentado PUC-Rio'],
    books: ['A Paixão', 'Restos', 'A Ética da Paixão', 'A Escrita do Silêncio', 'Psicanálise na Favela'],
    instagramUrl: 'https://www.instagram.com/vieiramarcusandre/',
    instagramHandle: '@vieiramarcusandre',
    photoUrl: fotoMarcusAndre,
    avatarSeed: 'marcus-andre',
    colorAccent: '#F0A26A',
  },
  {
    id: 'aula-04',
    date: '2026-11-09',
    displayDate: '09/11',
    time: '20h às 21h30 (Segunda-feira)',
    speakerName: 'Rosângela Ribeiro',
    speakerTitle: 'Psicanalista, Membro da EBP / AMP',
    topic: '“A Psicose em Freud e Lacan: O Caso Schreber”',
    confirmed: true,
    bio: 'Psicanalista, membro da Escola Brasileira de Psicanálise (EBP) e da Associação Mundial de Psicanálise (AMP). Membro do Conselho da Seção Leste-Oeste (SLO) / EBP, com destacada trajetória na investigação clínica das psicoses e transmissão do ensino freudo-lacaniano.',
    credentials: ['Membro da EBP e AMP', 'Conselho da Seção Leste-Oeste EBP', 'Especialista no Caso Schreber e Psicoses'],
    photoUrl: fotoRosangela,
    avatarSeed: 'rosangela-ribeiro',
    colorAccent: '#2E4D64',
  },
  {
    id: 'aula-05',
    date: '2026-11-16',
    displayDate: '16/11',
    time: '20h às 21h30 (Segunda-feira)',
    speakerName: 'Sérgio de Campos',
    speakerTitle: 'Psicanalista, AME (EBP / AMP)',
    topic: '“As Psicoses Ordinárias”',
    confirmed: true,
    bio: 'Psicanalista, Analista Membro da Escola Brasileira de Psicanálise (AME da EBP e AMP). Coordenador do Núcleo de Investigação sobre Psicoses da Seção Leste-Oeste (EBP-SLO). Autor de obras fundamentais sobre a clínica lacaniana das psicoses ordinárias, o supereu e o sintoma contemporâneo.',
    credentials: ['AME da EBP e AMP', 'Coordenador Núcleo de Psicoses EBP-SLO', 'Autor de "Psicoses Ordinárias"'],
    books: ['Psicoses ordinárias (Vol. 1 e 2)', 'Passema', 'Supereu', 'A interpretação no ensino de Lacan'],
    instagramUrl: 'https://www.instagram.com/s_decampos/',
    instagramHandle: '@s_decampos',
    photoUrl: fotoSergioCampos,
    avatarSeed: 'sergio-de-campos',
    colorAccent: '#5F7666',
  },
  {
    id: 'aula-06',
    date: '2026-11-21',
    displayDate: '21/11',
    time: '10h30 às 12h00 (Sábado Especial)',
    speakerName: 'Ernesto Anzalone',
    speakerTitle: 'Doutor em Estudos Psicanalíticos (UFMG) e Membro EBP / AMP',
    topic: '“Os labirintos do neurótico obsessivo”',
    confirmed: true,
    isSpecialEvent: true,
    specialEventNote: 'Atenção ao horário especial: sábado, 21 de novembro, às 10h30.',
    bio: 'Psicanalista, membro da Escola Brasileira de Psicanálise (EBP) e da Associação Mundial de Psicanálise (AMP). Doutor em Estudos Psicanalíticos pela Universidade Federal de Minas Gerais (UFMG), com graduação em Psicologia pela UdelaR (Uruguai). Foi professor substituto e coordenador do Programa de Extensão "Transmissão Lacaniana" na UFMG.',
    credentials: ['Doutor em Estudos Psicanalíticos (UFMG)', 'UdelaR Uruguai', 'Ex-coordenador Transmissão Lacaniana UFMG', 'Membro EBP e AMP'],
    instagramUrl: 'https://www.instagram.com/ernesto.anzalone/',
    instagramHandle: '@ernesto.anzalone',
    photoUrl: fotoErnestoAnzalone,
    avatarSeed: 'ernesto-anzalone',
    colorAccent: '#F5BD67',
  },
  {
    id: 'aula-07',
    date: '2026-11-23',
    displayDate: '23/11',
    time: '20h às 21h30 (Segunda-feira)',
    speakerName: 'Cristiane Barreto',
    speakerTitle: 'Mestre em Psicanálise (UFMG) e Membro EBP / AMP',
    topic: '“A neurose histérica: por que a histérica ama o seu desejo insatisfeito?”',
    confirmed: true,
    bio: 'Psicanalista, membro da Escola Brasileira de Psicanálise (EBP) e da Associação Mundial de Psicanálise (AMP). Psicóloga, especialista em Saúde Mental (ESMIG), mestre em Psicanálise pela UFMG. Foi coordenadora do Programa Liberdade Assistida de Belo Horizonte; supervisora clínica da Rede de Saúde Mental de Belo Horizonte e de CAPS I e CAPS de adultos pelo Ministério da Saúde. Foi Diretora de Biblioteca da EBP-MG.',
    credentials: ['Mestre em Psicanálise (UFMG)', 'Membro EBP e AMP', 'Supervisora clínica de Saúde Mental', 'Ex-Diretora de Biblioteca EBP-MG'],
    instagramUrl: 'https://www.instagram.com/cristianesaudebarreto/',
    instagramHandle: '@cristianesaudebarreto',
    photoUrl: fotoCristianeBarreto,
    avatarSeed: 'cristiane-barreto',
    colorAccent: '#F0A26A',
  },
  {
    id: 'aula-08',
    date: '2026-12-07',
    displayDate: '07/12',
    time: '20h às 21h30 (Segunda-feira)',
    speakerName: 'Bartyra Ribeiro de Castro',
    speakerTitle: 'Psicanalista, Coordenadora PIPA e Membro EBP / AMP',
    topic: '“O autismo e a hipótese da quarta estrutura”',
    confirmed: true,
    bio: 'Psicanalista em Vitória (ES), graduada em Psicologia pela UFES. Membro da Escola Brasileira de Psicanálise (EBP) e Associação Mundial de Psicanálise (AMP). Sócia-fundadora e membro do Conselho Consultivo da Associação PIPA (e rabiola), onde coordena o Programa PIPA. Pesquisadora do autismo há 26 anos, autora de artigos e coorganizadora dos livros Diários de Bordo, Não Sem Eles e Quem é Meu Aluno?.',
    credentials: ['Membro EBP e AMP', 'Pesquisadora do autismo há 26 anos', 'Coordenadora Geral do Programa PIPA', 'Professora na Casa do Saber, ESPE e Buenos Aires'],
    books: ['Diários de Bordo', 'Não Sem Eles', 'Quem é Meu Aluno?'],
    instagramUrl: 'https://www.instagram.com/bartyraribeirodecastro/',
    instagramHandle: '@bartyraribeirodecastro',
    photoUrl: fotoBartyraCastro,
    avatarSeed: 'bartyra-castro',
    colorAccent: '#5F7666',
  },
  {
    id: 'aula-09',
    date: '2026-12-14',
    displayDate: '14/12',
    time: '20h às 21h30 (Segunda-feira)',
    speakerName: 'Marcelo Wagner de Lima e Souza',
    speakerTitle: 'Psicanalista, Membro da EBP / AMP',
    topic: '“Estruturas Clínicas — A língua que aparece no corpo”',
    confirmed: true,
    isSpecialEvent: true,
    specialEventNote: 'Encerramento do curso • Uma aula profunda articulando lalíngua, o corpo e o gozo nas estruturas clínicas.',
    bio: 'Psicanalista, membro da Escola Brasileira de Psicanálise (EBP) e da Associação Mundial de Psicanálise (AMP). Pesquisador com vasta contribuição sobre a clínica psicanalítica, os fenômenos psicossomáticos, a amarração dos nós e as manifestações de lalíngua inscritas no corpo do sujeito falante.',
    credentials: ['Membro da EBP e AMP', 'Especialista em Psicanálise Lacaniana', 'Pesquisador de Lalíngua e o Corpo', 'Conferencista e Clínico'],
    photoUrl: fotoMarceloWagner,
    avatarSeed: 'marcelo-wagner',
    colorAccent: '#2E4D64',
  },
];

export const TIMELINE_DATA: TimelineMilestone[] = [
  {
    period: 'Novembro de 2022',
    title: 'O Diagnóstico e a Primeira Cirurgia',
    description:
      'Joel descobriu o câncer. Submeteu-se a procedimento cirúrgico e vinha realizando acompanhamento médico. Seguia em remissão oncológica e fazendo apenas o acompanhamento necessário.',
    status: 'past',
    badge: 'Cirurgia & Remissão',
  },
  {
    period: 'Início deste ano',
    title: 'Evolução e Metástase',
    description:
      'Os exames mostraram uma evolução da doença, com o surgimento de metástase. Diante disso, Joel precisou iniciar imediatamente tratamento com quimioterapia.',
    status: 'past',
    badge: 'Diagnóstico de Metástase',
  },
  {
    period: 'Momento Atual',
    title: 'Progressão Precoce & Batalha Vital',
    description:
      'Houve progressão precoce da doença após a quimioterapia. A equipe médica indicou quimioterapia em altas doses, seguida de transplante autólogo de células-tronco e, posteriormente, uma cirurgia em centro de referência especializado.',
    status: 'present',
    badge: 'Etapa Decisiva & Urgente',
  },
  {
    period: 'Meta: R$ 570.000,00',
    title: 'O Custeio do Tratamento Completo',
    description:
      'Todo o valor arrecadado com as inscrições deste curso e as doações da campanha será destinado diretamente para cobrir esse tratamento de alta complexidade.',
    status: 'goal',
    badge: 'Mobilização Coletiva',
  },
];

export const FAQS_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'curso',
    question: 'Para quem é o curso?',
    answer:
      'É indicado para estudantes e profissionais de Psicologia, da área da saúde, das humanidades e saúde mental; profissionais PSI que atuam na clínica; estudantes e pesquisadores de Psicanálise; e pessoas que já possuem contato com o saber psicanalítico e desejam aprofundar conceitos fundamentais, articulando teoria e clínica.',
  },
  {
    id: 'faq-2',
    category: 'curso',
    question: 'É necessário ser estudante de Psicologia?',
    answer:
      'Não, o curso é destinado a quem deseja conhecer, compreender e aprofundar a noção de estrutura clínica a partir da psicanálise lacaniana.',
  },
  {
    id: 'faq-3',
    category: 'curso',
    question: 'O curso é uma formação profissional?',
    answer:
      'É um curso livre e, por isso, não possui certificações formais de graduação ou pós-graduação.',
  },
  {
    id: 'faq-4',
    category: 'curso',
    question: 'As aulas ficam gravadas?',
    answer:
      'Sim, todos os encontros serão gravados.',
  },
  {
    id: 'faq-5',
    category: 'curso',
    question: 'Como funciona o acesso?',
    answer:
      'O acesso às aulas gravadas e aos conteúdos será de 1 ano.',
  },
  {
    id: 'faq-6',
    category: 'campanha',
    question: 'Como funciona a causa?',
    answer:
      'Toda a arrecadação deste curso será destinada à campanha em prol do tratamento do Joel, transformando cada inscrição em uma forma concreta de apoio.',
  },
  {
    id: 'faq-7',
    category: 'curso',
    question: 'Quais são as formas de pagamento?',
    answer:
      'Você pode parcelar o curso usando um cartão de crédito (em até 12x) ou pagar à vista usando o PIX ou boleto bancário.',
  },
  {
    id: 'faq-8',
    category: 'curso',
    question: 'Como funciona a garantia?',
    answer:
      'Após o primeiro encontro no dia 05/10, existe um prazo de 7 dias de garantia, conforme definido na reunião.',
  },
];
