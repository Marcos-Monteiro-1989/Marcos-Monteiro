export type ModuleGroup = "desenvolvimento" | "protecao";
export type ModuleFilter = "all" | ModuleGroup;

export const SITE_CONFIG = {
  brandName: "Infância Blindada",
  specialistName: "Marcos Monteiro",
  specialistRole: "Educação em sexualidade",
  copyright: "© 2026 Infância Blindada • Todos os direitos reservados.",
  checkoutUrl: process.env.NEXT_PUBLIC_CHECKOUT_URL?.trim() || "",
};

export const NAV_LINKS = [
  { label: "O Desafio", href: "#desafio" },
  { label: "Os 7 Módulos", href: "#modulos" },
  { label: "Entregáveis", href: "#entregaveis" },
  { label: "Dúvidas", href: "#duvidas" },
];

export const FOOTER_LINKS = [
  { label: "O Desafio", href: "#desafio" },
  { label: "Os 7 Módulos", href: "#modulos" },
  { label: "Inscrição", href: "#oferta" },
  { label: "Termos de Uso", href: "#topo" },
  { label: "Política de Privacidade", href: "#topo" },
  { label: "Contato", href: "#topo" },
];

export const EDUCATOR_BLOCKS = [
  "Pais e mães que já sofreram abuso e ainda não encontram coragem para abordar o tema.",
  "O peso do tabu cultural que ainda cerca a educação sexual no Brasil.",
  "Famílias religiosas que desejam proteger os filhos sem ferir seus valores e princípios.",
  "Preconceito internalizado que trava conversas essenciais dentro de casa.",
  "Insegurança ao lidar com questões de orientação sexual, própria ou do filho.",
];

export const FILTER_TABS: { value: ModuleFilter; label: string }[] = [
  { value: "all", label: "Todos os Módulos" },
  { value: "desenvolvimento", label: "Desenvolvimento & Corpo" },
  { value: "protecao", label: "Ambiente & Proteção" },
];

export interface ModuleItem {
  number: string;
  tag: string;
  title: string;
  objective: string;
  items: string[];
  group: ModuleGroup;
  featured?: boolean;
}

export const MODULES: ModuleItem[] = [
  { number: "01", tag: "Desenvolvimento", title: "O Desenvolvimento e a Mente da Criança", objective: "Compreender como a criança se desenvolve emocionalmente e sexualmente dos 0 aos 12 anos.", items: ["Desenvolvimento sexual e emocional dos 0 aos 12 anos.", "Como funciona o cérebro infantil.", "Comportamentos típicos e atípicos.", "Como acolher emoções sem repressão."], group: "desenvolvimento" },
  { number: "02", tag: "Diálogo", title: "Linguagem Adequada para Cada Idade", objective: "Conversar sobre corpo e sexualidade de forma natural e adaptada.", items: ["Respostas às perguntas difíceis.", "Uso dos nomes anatômicos corretos.", "Como falar sobre corpo em cada faixa etária.", "Nudez familiar, privacidade e respeito."], group: "desenvolvimento" },
  { number: "03", tag: "Corpo & Saúde", title: "Masturbação e Menstruação", objective: "Lidar com situações corporais delicadas sem culpa ou trauma.", items: ["Orientação sobre privacidade e limites.", "Preparação para menstruação e polução noturna.", "Higiene íntima masculina.", "Acompanhamento do desenvolvimento corporal."], group: "desenvolvimento" },
  { number: "04", tag: "Ambiente Seguro", title: "Educação Respeitosa e Autocontrole", objective: "Construir um ambiente familiar seguro.", items: ["Educação autoritária versus educação respeitosa.", "Impacto das dinâmicas familiares.", "Limites com afeto.", "Paciência diante de comportamentos desafiadores."], group: "protecao" },
  { number: "05", tag: "Mundo Digital", title: "Erotização e Pornografia", objective: "Blindar os filhos contra a cultura digital hipersexualizada.", items: ["Como identificar erotização e adultização.", "Riscos da pornografia na infância.", "Estratégias de controle parental.", "Conversas sobre redes sociais e estímulos digitais."], group: "protecao" },
  { number: "06", tag: "Prevenção Ativa", title: "Limites Corporais e Prevenção", objective: "Ensinar defesas ativas e identificar riscos reais.", items: ["Tipos de abuso e fatores de risco.", "Sinais físicos e comportamentais.", "Prevenção em casa, escola e internet.", "A autonomia do não."], group: "protecao" },
  { number: "07", tag: "Ação Imediata", title: "O Escudo de Proteção", objective: "Agir de forma correta diante de uma revelação de abuso.", items: ["O que fazer e nunca fazer após o relato.", "Passos de proteção imediata.", "Rede de apoio e caminhos legais.", "ECA e ECA Digital."], group: "protecao", featured: true },
];

export const TIMELINE_STEPS = [
  ["01. Coragem e cura", "Enfrente seus bloqueios e saiba lidar com o próprio passado."],
  ["02. Decisão consciente", "Não deixe o tabu cultural influenciar suas decisões de proteção."],
  ["03. Respeito aos valores", "Aborde educação sexual respeitando seus princípios e crenças."],
  ["04. Leveza no diálogo", "Supere preconceitos internalizados sem falar demais ou travar."],
  ["05. Orientação com serenidade", "Converse sobre orientação sexual com clareza e acolhimento."],
  ["06. Vínculo fortalecido", "Construa uma relação em que seu filho possa se abrir."],
  ["07. Respostas na medida certa", "Saiba o que falar em cada momento, sem confundir ou assustar."],
].map(([step, description]) => ({ step, description }));

export const SPECIALIST_CREDENTIALS = [
  { icon: "award" as const, text: "[Inserir formação/especialização]" },
  { icon: "users" as const, text: "[Inserir tempo de atuação / famílias orientadas]" },
  { icon: "shield" as const, text: "[Inserir registro ou atuação institucional]" },
];

export const DELIVERABLES = [
  { icon: "whatsapp" as const, title: "Grupo de WhatsApp Exclusivo", text: "Comunidade com pais e mães comprometidos em educar e proteger seus filhos.", featured: true },
  { icon: "video" as const, title: "Mentoria em Grupo Quinzenal", text: "Encontros ao vivo via Google Meet a cada 15 dias para tirar dúvidas reais.", featured: true },
  { icon: "book" as const, title: "Mais de 10 Módulos", text: "Mais de 10 horas de aulas reunidas em uma plataforma completa.", featured: false },
  { icon: "refresh" as const, title: "Atualizações Contínuas", text: "Novos conteúdos sempre que surgirem temas ou desafios relevantes.", featured: false },
  { icon: "help" as const, title: "Dúvidas na Plataforma", text: "Espaço direto na área de membros para orientação personalizada.", featured: false },
];

export const TESTIMONIALS = [
  { quote: "[Inserir relato real de mãe/pai sobre como perdeu o medo de iniciar a primeira conversa em casa.]", meta: "Depoimento real • Espaço reservado" },
  { quote: "[Inserir relato real de mãe/pai de família religiosa sobre respeito aos princípios e leveza.]", meta: "Depoimento real • Espaço reservado" },
  { quote: "[Inserir relato real de mãe/pai sobre segurança conquistada nas mentorias.]", meta: "Depoimento real • Espaço reservado" },
];

export const OFFER_ITEMS = [
  "Guia Prático de Proteção e Educação Sexual (7 módulos)",
  "Biblioteca completa com mais de 10 módulos e 10 horas de aulas",
  "Grupo de WhatsApp com pais que educam e protegem",
  "Mentoria em grupo ao vivo a cada 15 dias",
  "Atualizações contínuas",
  "Dúvidas respondidas pela plataforma",
];

export const PRICING = {
  label: "Condição Especial de Inscrição",
  installments: "12x de R$ [xx,xx]",
  cash: "ou R$ [xxx,xx] à vista",
  note: "Valor para edição final no checkout",
  guaranteeTitle: "Garantia Incondicional de 7 dias",
  guaranteeCopy: "Se dentro de 7 dias sentir que o programa não é para a sua família, solicite reembolso integral.",
};

export const FAQ_ITEMS = [
  { question: "Sou de família religiosa. Este conteúdo respeita meus valores?", answer: "Sim. O programa foi desenhado para famílias religiosas que desejam proteger seus filhos com respeito aos princípios, crenças e ritmo de cada casa." },
  { question: "Já sofri abuso e travo ao tocar nesse assunto. Vou conseguir aplicar o método?", answer: "Começamos ajudando você a reconhecer seus bloqueios e conversar com acolhimento, passo a passo claro e sem reviver a dor." },
  { question: "Qual é a idade recomendada dos filhos?", answer: "O conteúdo abrange o desenvolvimento dos 0 aos 12 anos, preparando pais para a primeira infância e as mudanças da puberdade." },
  { question: "Em quanto tempo consigo concluir o Guia Prático?", answer: "Os 7 módulos foram estruturados para conclusão em uma semana. Você também terá acesso à biblioteca completa." },
  { question: "Como funcionam a mentoria e o grupo no WhatsApp?", answer: "Após a inscrição, você recebe acesso ao grupo exclusivo e ao calendário das mentorias quinzenais via Google Meet." },
  { question: "O curso aborda internet, redes sociais e pornografia?", answer: "Sim. O Módulo 05 aborda erotização, adultização precoce e pornografia com estratégias práticas de prevenção." },
  { question: "E se eu receber uma revelação de abuso?", answer: "O Módulo 07 ensina o que fazer e nunca fazer diante do relato, além dos primeiros passos legais e a rede de apoio." },
];
