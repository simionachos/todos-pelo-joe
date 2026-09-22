import { Lecture, TimelineMilestone, FaqItem } from '../types';
import fotoMarceloVeras from '../assets/images/foto-marcelo-veras.jpg';
import fotoLeandroBorges from '../assets/images/foto-leandro-borges.jpg';
import fotoMarcusAndre from '../assets/images/foto-marcus-andre-vieira.jpg';
import fotoRosangela from '../assets/images/foto-rosangela-ribeiro.jpg';
import fotoSergioCampos from '../assets/images/foto-sergio-de-campos.jpg';
import fotoErnestoAnzalone from '../assets/images/foto-ernesto-anzalone.jpg';
import fotoCristianeBarreto from '../assets/images/foto-cristiane-barreto.jpg';
import fotoBartyraCastro from '../assets/images/foto-bartyra-ribeiro-de-castro.jpg';

export const CAMPAIGN_META = {
  title: 'Todos pelo Joe',
  subtitle: 'Juntos por mais dias de vida',
  tagline: 'Um curso livre de psicanálise que transforma conhecimento em solidariedade.',
  goalAmount: 570000,
  currentRaisedAmount: 184500, // representational current progress
  supportersCount: 428,
  coursePrice: 'R$ 290,00',
  installmentPrice: '12x de R$ 29,90',
  kiwifyUrl: 'https://kiwify.com.br/',
  vakinhaUrl: 'https://www.vakinha.com.br/',
  pixKey: 'todospelojoe@solidariedade.org.br',
  pixBeneficiary: 'Campanha Todos pelo Joe / Joel',
  instagramCampaignUrl: 'https://www.instagram.com/',
  courseStartDate: '05 de Outubro de 2026',
  courseEndDate: '14 de Dezembro de 2026',
  scheduleInfo: 'Segundas-feiras, das 20h às 21h30 (1h de exposição + 30min de debate e perguntas)',
};

export const LECTURES_DATA: Lecture[] = [
  {
    id: 'aula-01',
    date: '2026-10-05',
    displayDate: '05/10/2026',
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
    displayDate: '19/10/2026',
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
    displayDate: '26/10/2026',
    time: '20h às 21h30 (Segunda-feira)',
    speakerName: 'Marcus André Vieira',
    speakerTitle: 'Psiquiatra, Doutor em Psicanálise e AME (EBP / AMP)',
    topic: '“Por onde anda a perversão?”',
    confirmed: true,
    bio: 'Psicanalista, Analista Membro da Escola (AME) da Escola Brasileira de Psicanálise (EBP) e da Associação Mundial de Psicanálise (AMP). Médico psiquiatra, Doutor em Psicanálise pela Université Paris VIII e professor do Departamento de Psicologia da PUC-Rio. Autor dos livros A Paixão, Restos, A Ética da Paixão e A Escrita do Silêncio. Coautor de Mães, A Arte da Escrita Cega, Ódio, Segregação e Gozo, Caminhos de Estabilização na Psicose, A Clínica Analítica Hoje e Psicanálise na Favela.',
    credentials: ['AME da EBP e AMP', 'Doutor pela Université Paris VIII', 'Professor PUC-Rio', 'Autor de mais de 10 obras fundamentais'],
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
    displayDate: '09/11/2026',
    time: '20h às 21h30 (Segunda-feira)',
    speakerName: 'Rosângela Ribeiro',
    speakerTitle: 'Psicanalista, Conselho Seção Leste-Oeste (EBP / AMP)',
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
    displayDate: '16/11/2026',
    time: '20h às 21h30 (Segunda-feira)',
    speakerName: 'Sérgio de Campos',
    speakerTitle: 'AME da EBP / AMP e Autor',
    topic: '“As Psicoses Ordinárias”',
    confirmed: true,
    bio: 'Analista Membro da Escola (AME) da EBP e da AMP (Analista da Escola - AE: 2009 a 2012). Autor de obras essenciais como Passema, Supereu, Obesidade em jovens, A formação do psiquiatra (org.), Tributo a Célio Garcia (org.), Psicoses extraordinárias — vol. 1, Psicoses ordinárias — vol. 2, e A interpretação no ensino de Lacan, em parceria com Elisa Alvarenga.',
    credentials: ['AME da EBP e AMP (AE: 2009–2012)', 'Autor de Psicoses Ordinárias Vol 1 e 2', 'Referência nacional no tema'],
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
    displayDate: '21/11/2026 (Sábado)',
    time: '10h30 às 12h00 (Horário Especial de Sábado)',
    speakerName: 'Ernesto Anzalone',
    speakerTitle: 'Doutor em Psicanálise pela UFMG e Membro EBP / AMP',
    topic: '“Os labirintos do neurótico obsessivo”',
    confirmed: true,
    specialEventNote: 'Atenção ao horário especial: realizado no sábado às 10h30 em razão de agenda.',
    bio: 'Psicanalista. Membro da Escola Brasileira de Psicanálise (EBP) e da Associação Mundial de Psicanálise (AMP). Doutor em Psicologia — Estudos Psicanalíticos pela UFMG. Graduação em Psicologia pela Universidad de la República Oriental del Uruguay (UdelaR — 2002), mestrado (2012) e doutorado (2015) pela UFMG. Foi coordenador do Programa Transmissão Lacaniana do PSILACS-UFMG (2015–2025). Ministrou disciplinas no Curso de Psicanálise do IPSM-MG e especializações na PUC-Minas, UNA, Unifemm e Arnaldo.',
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
    displayDate: '23/11/2026',
    time: '20h às 21h30 (Segunda-feira)',
    speakerName: 'Cristiane Barreto',
    speakerTitle: 'Mestre em Psicanálise (UFMG) e Membro EBP / AMP',
    topic: '“A neurose histérica: por que a histérica ama o seu desejo insatisfeito?”',
    confirmed: true,
    bio: 'Psicanalista, membro da Escola Brasileira de Psicanálise (EBP) e da Associação Mundial de Psicanálise (AMP). Psicóloga, especialista em Saúde Mental (ESMIG), mestre em Psicanálise pela UFMG. Foi coordenadora do Programa Liberdade Assistida de Belo Horizonte; supervisora clínica da Rede de Saúde Mental de Belo Horizonte e de CAPS I e CAPS de adultos em algumas cidades pelo Ministério da Saúde. Professora em cursos de pós-graduação da PUC Minas. Foi Diretora de Biblioteca da EBP-MG e coordenou o Núcleo de Pesquisa em Psicanálise com Crianças do IPSM-MG.',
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
    displayDate: '07/12/2026',
    time: '20h às 21h30 (Segunda-feira)',
    speakerName: 'Bartyra Ribeiro de Castro',
    speakerTitle: 'Psicanalista, Coordenadora PIPA e Pesquisadora EBP / AMP',
    topic: '“O autismo e a hipótese da quarta estrutura”',
    confirmed: true,
    bio: 'Psicanalista em Vitória (ES), graduada em Psicologia pela UFES. Membro da Escola Brasileira de Psicanálise (EBP) e Associação Mundial de Psicanálise (AMP). Sócia-fundadora e membro do Conselho Consultivo e Técnico da Associação PIPA (e rabiola), onde coordena o Programa PIPA e é responsável pela coleção PIPA Traduz. Pesquisadora do autismo há 26 anos, autora de artigos e coorganizadora de livros como Diários de Bordo, Não Sem Eles e Quem é Meu Aluno?. Professora no IPLO, Casa do Saber, Instituto ESPE, Buriti Leitura Viva, Escola Mineira de Humanidades e Instituto Clínico de Buenos Aires.',
    credentials: ['Membro EBP e AMP', 'Pesquisadora do autismo há 26 anos', 'Coordenadora Geral do Programa PIPA', 'Professora na Casa do Saber, ESPE e Buenos Aires'],
    books: ['Diários de Bordo', 'Não Sem Eles', 'Quem é Meu Aluno?'],
    instagramUrl: 'https://www.instagram.com/bartyraribeirodecastro/',
    instagramHandle: '@bartyraribeirodecastro',
    photoUrl: fotoBartyraCastro,
    avatarSeed: 'bartyra-castro',
    colorAccent: '#5F7666',
  },
];

export const TIMELINE_DATA: TimelineMilestone[] = [
  {
    period: 'Novembro de 2022',
    title: 'O Diagnóstico e a Primeira Vitória',
    description:
      'Joel descobriu o câncer. Submeteu-se prontamente a procedimento cirúrgico e iniciou o rigoroso acompanhamento médico. Entrou em remissão oncológica completa, mantendo sua rotina de escuta clínica e cuidados preventivos regulares.',
    status: 'past',
    badge: 'Cirurgia & Remissão',
  },
  {
    period: 'Início de 2026',
    title: 'A Evolução e Início da Quimioterapia',
    description:
      'Em novos exames de controle, a equipe médica constatou a progressão da doença com o aparecimento de metástase. Diante da severidade do quadro, Joel iniciou imediatamente os ciclos de quimioterapia para conter a multiplicação celular.',
    status: 'past',
    badge: 'Diagnóstico de Metástase',
  },
  {
    period: 'Momento Atual',
    title: 'Progressão Precoce & A Batalha Decisiva',
    description:
      'Infelizmente, houve progressão precoce da doença após os ciclos de quimioterapia. A junta médica indicou que o caminho com chances reais de sobrevida exige avançar com urgência para um protocolo intensivo de alta complexidade em centro de referência especializado.',
    status: 'present',
    badge: 'Etapa Urgente & Vital',
  },
  {
    period: 'Próximos Passos (Meta: R$ 570.000,00)',
    title: 'O Protocolo em Centro Especializado',
    description:
      'O tratamento estabelecido compreende três fases inseparáveis: 1) Quimioterapia em altas doses preparatórias; 2) Transplante autólogo de células-tronco com suporte hematológico de UTI especializada; e 3) Cirurgia curativa de ressecção tumoral.',
    status: 'goal',
    badge: 'Protocolo de Alta Complexidade',
  },
];

export const FAQS_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'curso',
    question: 'As aulas serão ao vivo? E se eu não puder assistir no horário?',
    answer:
      'Sim! Todas as 8 aulas serão transmitidas ao vivo nas datas e horários estipulados via sala fechada (Google Meet / Zoom), permitindo participação em tempo real com perguntas aos professores. Além disso, todas as aulas serão gravadas com alta qualidade e ficarão disponíveis em área de membros exclusiva por 1 ano para você assistir ou rever quando e quantas vezes quiser.',
  },
  {
    id: 'faq-2',
    category: 'curso',
    question: 'O curso oferece certificado de participação?',
    answer:
      'Sim. Todos os alunos inscritos que acompanharem o curso receberão ao final um Certificado de Extensão Universitária/Livre de Formação Continuada em Estruturas Clínicas na Psicanálise Lacaniana com carga horária total de 20 horas.',
  },
  {
    id: 'faq-3',
    category: 'curso',
    question: 'Quem pode participar? Preciso ser psicanalista formado?',
    answer:
      'O curso é aberto a todos os profissionais e estudantes: psicólogos, psiquiatras, psicanalistas em formação ou praticantes, estudantes de graduação e pós-graduação, pesquisadores das ciências humanas e qualquer pessoa que deseje aprofundar sua compreensão sobre as estruturas clínicas lacanianas e apoiar esta causa nobre.',
  },
  {
    id: 'faq-4',
    category: 'campanha',
    question: 'Para onde vai o valor pago pela minha inscrição no curso?',
    answer:
      '100% da receita líquida arrecadada com a venda do curso pelo Kiwify e com as doações da Vakinha é destinada diretamente para cobrir os custos médicos do tratamento de Joel: quimioterapia de alta dosagem, transplante autólogo de medula/células-tronco, equipe onco-hematológica e cirurgia em centro hospitalar de referência.',
  },
  {
    id: 'faq-5',
    category: 'campanha',
    question: 'Posso ajudar mesmo se não puder fazer o curso?',
    answer:
      'Com certeza! Você pode contribuir com qualquer valor diretamente na campanha da Vakinha oficial ou através do PIX solidário. Além disso, compartilhar o link nas suas redes sociais, grupos de psicanálise e no WhatsApp é uma das formas mais valiosas de expandir o alcance da campanha.',
  },
  {
    id: 'faq-6',
    category: 'transmissao',
    question: 'Como receberei o acesso às aulas após a compra no Kiwify?',
    answer:
      'Assim que a inscrição for confirmada pelo Kiwify (por cartão, Pix ou boleto), você receberá um e-mail com seus dados de login e link de acesso à plataforma do curso, onde estarão os links ao vivo e todas as gravações e materiais complementares.',
  },
  {
    id: 'faq-7',
    category: 'curso',
    question: 'Haverá material de apoio ou indicação bibliográfica?',
    answer:
      'Sim. Os professores disponibilizarão sugestões de leitura e referências bibliográficas dos textos de Freud e seminários e escritos de Lacan relacionados a cada um dos temas ministrados.',
  },
];
