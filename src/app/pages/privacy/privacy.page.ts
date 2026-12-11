import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE, professionalId } from '../../core/data/site-content';
import { SeoService } from '../../core/seo/seo.service';

/** TODO: revisar este texto com a Drª. Rebeca (e, se possível, com assessoria jurídica). */
@Component({
  selector: 'app-privacy-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="privacy section theme-light" aria-labelledby="privacy-title">
      <div class="container privacy__inner">
        <p class="label">LGPD</p>
        <h1 id="privacy-title" class="h2">Política de privacidade</h1>

        <p>
          Esta política explica como o site da {{ site.name }} trata os dados pessoais de quem o visita, de acordo
          com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).
        </p>

        <h2 class="h3">Quais dados coletamos</h2>
        <p>
          O formulário de contato pede apenas nome, telefone, tratamento de interesse (opcional) e melhor horário. Não
          pedimos informações sobre a sua saúde: dados de saúde são sensíveis e só devem ser tratados durante o
          atendimento no consultório.
        </p>

        <h2 class="h3">Como os dados são usados</h2>
        <p>
          Ao enviar o formulário, o site apenas monta uma mensagem, no seu próprio aparelho, para você enviar pelo aplicativo de conversa.
          Nada é gravado neste site. Os dados enviados são usados somente para responder ao seu contato e agendar a
          sua avaliação, e não são compartilhados com terceiros para fins de marketing.
        </p>

        <h2 class="h3">Cookies e armazenamento</h2>
        <p>
          Este site não usa cookies de rastreamento nem de publicidade. Ele guarda, apenas durante a sua visita, uma
          marcação técnica no navegador (sessionStorage) para não repetir a animação de abertura. O mapa da seção
          Localização é fornecido pelo Google Maps, que segue a própria política de privacidade.
        </p>

        <h2 class="h3">Seus direitos</h2>
        <p>
          Você pode pedir a qualquer momento a confirmação, o acesso, a correção ou a exclusão dos seus dados por
          @if (site.contact.email) {
            e-mail, em <a [href]="'mailto:' + site.contact.email">{{ site.contact.email }}</a>, ou por
          }
          mensagem no Instagram
          <a [href]="site.contact.instagram.url" target="_blank" rel="noopener">{{ site.contact.instagram.handle }}</a>.
        </p>

        <h2 class="h3">Responsável</h2>
        <p>{{ id }}. {{ site.address.oneLine }}.</p>

        <p><a class="btn btn--ghost" routerLink="/">Voltar ao início</a></p>
      </div>
    </section>
  `,
  styles: `
    .privacy {
      padding-top: calc(var(--header-h) + var(--space-xl));
    }
    .privacy__inner {
      display: grid;
      gap: var(--space-m);
      max-width: 46rem;
    }
    h2 {
      margin-top: var(--space-m);
      color: var(--color-brand);
    }
    a:not(.btn) {
      color: var(--color-brand);
    }
  `,
})
export class PrivacyPage {
  protected readonly site = SITE;
  protected readonly id = professionalId();

  constructor() {
    inject(SeoService).apply({
      path: '/politica-de-privacidade',
      title: 'Política de privacidade | Drª. Rebeca Pontes',
      description:
        'Saiba como o site da Drª. Rebeca Pontes, cirurgiã-dentista em Salvador – BA, trata os dados informados no formulário de contato, de acordo com a LGPD.',
      robots: 'noindex, follow',
    });
  }
}
