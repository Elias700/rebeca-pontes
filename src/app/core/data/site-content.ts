/**
 * Conteúdo do site, centralizado e tipado.
 *
 * REGRAS (AGENTS.md, seção 6): nunca invente telefone, horário, formação,
 * especialidades, anos de experiência, números, equipamentos, convênios ou equipe.
 * Campos sem dado real ficam `null` / `''` / `[]` com comentário TODO e não aparecem
 * no site nem no JSON-LD.
 */

export interface Treatment {
  /** Nome exibido. Nunca "Especialista em…" sem registro no CRO; sem marcas de aparelhos. */
  readonly name: string;
  readonly description: string;
}

export interface OpeningHours {
  /** Ex.: ['Monday', 'Tuesday'] (schema.org DayOfWeek em inglês). */
  readonly days: readonly string[];
  /** Rótulo em português, ex.: 'Segunda a sexta'. */
  readonly label: string;
  readonly opens: string; // '08:00'
  readonly closes: string; // '18:00'
}

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export interface NavItem {
  readonly id: string;
  readonly label: string;
}

const ADDRESS = {
  place: 'Helbor Cosmopolitan Home Stay & Offices',
  /** TODO: número da sala. */
  room: null as string | null,
  street: 'Av. Luís Vianna Filho, Qd CS1, Lote 6',
  neighborhood: 'Alphaville',
  city: 'Salvador',
  state: 'BA',
  /** TODO: CEP. */
  postalCode: null as string | null,
  country: 'BR',
} as const;

const ADDRESS_LINES: readonly string[] = [
  ADDRESS.room ? `${ADDRESS.place}, ${ADDRESS.room}` : ADDRESS.place,
  ADDRESS.street,
  `${ADDRESS.neighborhood}, ${ADDRESS.city} – ${ADDRESS.state}`,
  ...(ADDRESS.postalCode ? [`CEP ${ADDRESS.postalCode}`] : []),
];
const ADDRESS_QUERY = encodeURIComponent(
  `Helbor Cosmopolitan, Av. Luís Vianna Filho, ${ADDRESS.neighborhood}, ${ADDRESS.city} - ${ADDRESS.state}`,
);

const INSTAGRAM_HANDLE = 'dra.rebecapontes';

/** Mensagens e número do WhatsApp: único ponto de configuração do canal. */
export const WHATSAPP = {
  /** TODO: só dígitos, com DDI e DDD, ex.: '5571999999999'. Vazio = os botões abrem a DM do Instagram. */
  number: '',
  /** TODO: formato de exibição, ex.: '(71) 99999-9999'. */
  display: '',
  messages: {
    general: 'Olá, Drª. Rebeca! Vim pelo site e gostaria de agendar uma avaliação.',
    orthodontics: 'Olá, Drª. Rebeca! Tenho interesse em tratamento ortodôntico e gostaria de agendar uma avaliação.',
    children: 'Olá, Drª. Rebeca! Gostaria de agendar uma avaliação ortodôntica para meu filho(a).',
  },
} as const;

export type BookingTopic = keyof typeof WHATSAPP.messages;

export const SITE = {
  name: 'Drª. Rebeca Pontes',
  displayName: 'Drª. Rebeca Pontes — Dentista em Salvador',
  signature: 'Transformando autoestima através do sorriso!',

  /** Enquanto false, todas as páginas saem com noindex (ver também vercel.json). */
  launched: false as boolean,

  /** TODO: URL de produção. Sem ela, canonical e og:url ficam de fora. */
  url: null as string | null,

  professional: {
    name: 'Drª. Rebeca Pontes',
    shortName: 'Drª. Rebeca',
    jobTitle: 'Cirurgiã-Dentista',
    cro: '30.684',
    education: ['Cirurgiã-dentista pela UFBA', 'Ortodontia e Ortopedia Facial — UFBA'] as readonly string[],
    /** TODO: especialidade registrada no CRO, com número. Só então usar "Especialista em…". */
    specialties: [] as readonly string[],
  },

  contact: {
    /** TODO: e-mail. Vazio = não aparece. */
    email: null as string | null,
    instagram: {
      handle: `@${INSTAGRAM_HANDLE}`,
      url: `https://www.instagram.com/${INSTAGRAM_HANDLE}`,
      /** Abre a conversa direta (DM) no Instagram. */
      dm: `https://ig.me/m/${INSTAGRAM_HANDLE}`,
    },
  },

  address: {
    ...ADDRESS,
    lines: ADDRESS_LINES,
    oneLine: ADDRESS_LINES.join(', '),
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${ADDRESS_QUERY}`,
    wazeUrl: `https://waze.com/ul?q=${ADDRESS_QUERY}&navigate=yes`,
    embedUrl: `https://www.google.com/maps?q=${ADDRESS_QUERY}&output=embed`,
    /** TODO: coordenadas confirmadas (Google Business Profile) para o schema `geo`. */
    geo: null as { readonly lat: number; readonly lng: number } | null,
  },

  /** TODO: horários confirmados. Vazio = não exibe e não entra no schema. */
  openingHours: [] as readonly OpeningHours[],

  areaServed: ['Salvador'] as readonly string[],

  /** TODO: serviços confirmados pela Drª. Rebeca. */
  treatments: [] as readonly Treatment[],

  nav: [
    { id: 'sobre', label: 'Sobre' },
    { id: 'tratamentos', label: 'Tratamentos' },
    { id: 'como-funciona', label: 'Como funciona' },
    { id: 'localizacao', label: 'Localização' },
    { id: 'duvidas', label: 'Dúvidas' },
  ] as readonly NavItem[],
} as const;

/** Link de agendamento: WhatsApp quando houver número, senão a DM do Instagram. */
export function bookingLink(
  topic: BookingTopic = 'general',
  message: string = WHATSAPP.messages[topic],
): { readonly href: string; readonly channel: 'whatsapp' | 'instagram' } {
  const number: string = WHATSAPP.number;
  return number
    ? { href: `https://wa.me/${number}?text=${encodeURIComponent(message)}`, channel: 'whatsapp' }
    : { href: SITE.contact.instagram.dm, channel: 'instagram' };
}

/** Linha de identificação profissional exigida pelo CFO. */
export function professionalId(): string {
  const p = SITE.professional;
  return `${p.name} — ${p.jobTitle} — CRO-BA ${p.cro}`;
}

const CHANNELS = [
  WHATSAPP.number ? 'pelo WhatsApp' : null,
  `pelo Instagram ${SITE.contact.instagram.handle}`,
].filter(Boolean);

export const FAQ: readonly FaqItem[] = [
  {
    question: 'Como faço para agendar uma avaliação?',
    answer: `Você pode agendar ${CHANNELS.join(' ou ')}. Também é possível preparar sua mensagem no formulário de contato desta página.`,
  },
  {
    question: 'Onde fica o consultório?',
    answer: `No ${SITE.address.oneLine}. Na seção Localização você encontra o mapa e os atalhos para o Google Maps e o Waze.`,
  },
  {
    question: 'Qual a idade ideal para a primeira avaliação ortodôntica?',
    answer:
      'A primeira avaliação costuma ser indicada por volta dos 7 anos, quando já é possível observar o crescimento dos ossos da face e a chegada dos dentes permanentes. Isso não significa que a criança vá usar aparelho: muitas vezes a consulta serve apenas para acompanhar o desenvolvimento. Adultos também podem fazer avaliação e tratamento ortodôntico em qualquer idade.',
  },
  {
    question: 'Alinhador transparente ou aparelho fixo: qual é melhor?',
    answer:
      'Não existe uma opção melhor para todos. Os dois movimentam os dentes, e a indicação depende do tipo de correção, da rotina e da disciplina de uso de cada paciente: o alinhador precisa ser usado a maior parte do dia, e o aparelho fixo exige cuidado redobrado com a higiene. A escolha é feita junto com você, depois da avaliação.',
  },
  {
    question: 'Quanto tempo dura o tratamento ortodôntico?',
    answer:
      'Depende de cada caso. A duração varia com o tipo de correção, a idade, a resposta do organismo e a colaboração do paciente. Na consulta de planejamento você recebe uma estimativa, que é revista ao longo dos retornos.',
  },
  {
    question: 'Como funciona a contenção?',
    answer:
      'Depois que os dentes chegam à posição planejada, eles tendem a voltar aos poucos para o lugar de antes. A contenção, fixa ou removível, ajuda a manter o resultado do tratamento. O tipo e o tempo de uso são definidos para cada paciente, e os retornos periódicos continuam nessa fase.',
  },
  {
    question: 'O que é ortopedia facial?',
    answer:
      'É a área que acompanha e orienta o crescimento dos ossos da face e da arcada, principalmente em crianças. Quando indicada, pode usar aparelhos que atuam enquanto a criança ainda está em fase de crescimento.',
  },
  {
    question: 'Usar aparelho dói?',
    answer:
      'É comum sentir um desconforto leve e passageiro nos primeiros dias e depois de cada ajuste, porque os dentes estão sendo movimentados. Na consulta você recebe orientações sobre alimentação e cuidados para esses dias.',
  },
  {
    question: 'Como fica a higiene com aparelho fixo?',
    answer:
      'A escovação precisa ser mais cuidadosa, porque o aparelho acumula restos de alimentos com mais facilidade. Escovas específicas e o fio dental com passador ajudam bastante. Você recebe orientações sobre a técnica de higiene logo no início do tratamento.',
  },
  {
    question: 'O que acontece na primeira consulta?',
    answer:
      'É uma conversa sobre o que você percebe no seu sorriso, seguida de um exame clínico. Quando necessário, são solicitados exames complementares, como radiografias e fotografias, para planejar o tratamento. Você sai da consulta sabendo quais são os próximos passos.',
  },
];
