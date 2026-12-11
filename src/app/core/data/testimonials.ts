/**
 * Depoimentos REAIS apenas (ex.: avaliações do Google), fornecidos pelo usuário.
 * Regras (AGENTS.md, seção 6): texto fiel (só grafia corrigida), trechos com preço
 * substituídos por "(…)", nome como primeiro nome + inicial, selo da origem.
 * Nunca invente depoimentos. Nunca use Review/AggregateRating no JSON-LD.
 */
export interface Testimonial {
  readonly text: string;
  /** Ex.: 'Maria S.' */
  readonly author: string;
  readonly source: 'Google' | 'Instagram';
}

export const TESTIMONIALS = {
  /** Mantenha false até existirem depoimentos reais e autorizados. */
  enabled: false,
  items: [] as readonly Testimonial[],
} as const;
