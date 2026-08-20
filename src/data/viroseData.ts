import { CauseItem, Symptom } from '../types';

export const POPULAR_SYMPTOMS: Symptom[] = [
  {
    id: 'pe-descalco',
    label: 'Andou descalço no piso frio',
    category: 'mae',
    description: 'O piso cerâmico roubou sua energia vital instantaneamente.',
    severityScore: 12,
  },
  {
    id: 'vento-costas',
    label: 'Tomou vento nas costas',
    category: 'mae',
    description: 'Aquele golpe de ar traiçoeiro ao sair do banho quente.',
    severityScore: 15,
  },
  {
    id: 'corpo-moido',
    label: 'Sensação de ter sido atropelado por um caminhão',
    category: 'classico',
    description: 'Dores musculares difusas que desafiam as leis da anatomia.',
    severityScore: 20,
  },
  {
    id: 'febre-baixa',
    label: 'Febre de 37.3ºC (sensação térmica de 42ºC)',
    category: 'classico',
    description: 'Calafrios, drama e necessidade urgente de coberta no verão.',
    severityScore: 18,
  },
  {
    id: 'dor-cabeca-boleto',
    label: 'Dor de cabeça pulsante pós-fatura',
    category: 'trabalho',
    description: 'Pressão craniana causada por excesso de responsabilidades.',
    severityScore: 14,
  },
  {
    id: 'garganta-arranhando',
    label: 'Garganta raspando como lixa 80',
    category: 'classico',
    description: 'Parece que engoliu um ouriço-do-mar ao acordar.',
    severityScore: 16,
  },
  {
    id: 'sono-almoco',
    label: 'Coma induzido pós-prandial (sono de almoço)',
    category: 'meme',
    description: 'Pálpebras pesando 50kg às 14h15 de uma terça-feira.',
    severityScore: 10,
  },
  {
    id: 'ar-condicionado',
    label: 'Guerra do Ar-condicionado a 17ºC na firma',
    category: 'trabalho',
    description: 'Trabalhou com casaco polar enquanto o colega usava regata.',
    severityScore: 17,
  },
  {
    id: 'enjoo-misterioso',
    label: 'Enjoo misterioso pós-rodízio',
    category: 'meme',
    description: 'Misturou pizza doce com sushi e culpa o vírus.',
    severityScore: 19,
  },
  {
    id: 'vontade-canja',
    label: 'Desejo incontrolável de Canja de Galinha',
    category: 'mae',
    description: 'Sinal inequívoco de que seu corpo clama por carinho materno.',
    severityScore: 13,
  },
  {
    id: 'reuniao-sem-fim',
    label: 'Sobreviveu a 4 reuniões que poderiam ser e-mails',
    category: 'trabalho',
    description: 'Esgotamento neuro-espiritual e olhar vidrado.',
    severityScore: 15,
  },
  {
    id: 'gelado-no-calor',
    label: 'Tomou água trincando de gelada suando',
    category: 'mae',
    description: 'O clássico choque térmico que todas as mães previram.',
    severityScore: 16,
  },
];

export const CAUSES_WHEEL: CauseItem[] = [
  {
    id: '1',
    title: 'Pé descalço no chão',
    description: 'Ignorou o chinelo havaianas que sua mãe mandou calçar.',
    grandmaAdvice: 'Bota uma meia grossa e toma um chá de boldo imediatamente!',
    color: '#0284c7', // Sky blue
  },
  {
    id: '2',
    title: 'Vento encanado',
    description: 'Ficou entre duas janelas abertas criando o túnel de vento letal.',
    grandmaAdvice: 'Fecha essa cortina antes que entorte a boca, menino!',
    color: '#059669', // Emerald
  },
  {
    id: '3',
    title: 'Manga com leite',
    description: 'A combinação lendária proibida desde o século XVIII.',
    grandmaAdvice: 'Reza três ave-marias e bebe um copo d’água morna com limão.',
    color: '#d97706', // Amber
  },
  {
    id: '4',
    title: 'Ar condicionado da firma',
    description: 'O filtro não é trocado desde a posse de Juscelino Kubitschek.',
    grandmaAdvice: 'Leva um cachecol e senta longe do duto de ventilação!',
    color: '#7c3aed', // Purple
  },
  {
    id: '5',
    title: 'Choque térmico',
    description: 'Saiu do banho pelando e abriu a geladeira pra ver o que tem.',
    grandmaAdvice: 'Toma um banho de assento com camomila e repousa.',
    color: '#dc2626', // Red
  },
  {
    id: '6',
    title: 'Olho gordo / Inveja',
    description: 'Contou seus planos antes da hora e o sistema imune sucumbiu.',
    grandmaAdvice: 'Bota um galho de arruda atrás da orelha e toma água de alho.',
    color: '#0d9488', // Teal
  },
  {
    id: '7',
    title: 'Sereno da madrugada',
    description: 'Ficou na calçada conversando sem agasalho depois da meia-noite.',
    grandmaAdvice: 'Canja de galinha com bastante alho e três dias na cama.',
    color: '#4f46e5', // Indigo
  },
  {
    id: '8',
    title: 'Abriu a geladeira descalço',
    description: 'O contato do pé quente com o gás refrigerante selou seu destino.',
    grandmaAdvice: 'Esquenta os pés no secador e toma dipirona 500mg.',
    color: '#ea580c', // Orange
  },
];

export const SOUNDBOARD_TRACKS = [
  {
    id: 'virose',
    title: 'É Virose!',
    phrase: 'Diagnóstico confirmado: É virose!',
    tag: 'Clássico',
    icon: 'Stethoscope',
  },
  {
    id: 'agua',
    title: 'Beber bastante água',
    phrase: 'Tome no mínimo 3 litros de água por dia.',
    tag: 'Prescrição',
    icon: 'Droplets',
  },
  {
    id: 'paracetamol',
    title: 'Dipirona e Repouso',
    phrase: 'Dipirona de 6 em 6 horas e repouso absoluto.',
    tag: 'Remédio',
    icon: 'Pill',
  },
  {
    id: 'atestado',
    title: 'Vou te dar 3 dias',
    phrase: 'Assinado e carimbado: 3 dias de atestado para descansar.',
    tag: 'Atestado',
    icon: 'FileText',
  },
  {
    id: 'vento',
    title: 'Culpa do vento',
    phrase: 'Foi aquele vento nas costas quando você saiu do banho.',
    tag: 'Mãe/Vó',
    icon: 'Wind',
  },
  {
    id: 'canja',
    title: 'Canja Milagrosa',
    phrase: 'Canja de galinha cura até virose não especificada.',
    tag: 'Vovó',
    icon: 'Soup',
  },
];
