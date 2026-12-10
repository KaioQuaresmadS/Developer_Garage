import { Component } from '@angular/core';
@Component({
  standalone: true,
  template: `<section class="page">
    <span class="kicker">06 / CONTATO</span>
    <h1>Tem uma ideia?<br /><em>Vamos acelerar.</em></h1>
    <p>
      Me chama para conversar sobre projetos, oportunidades ou uma boa
      colaboração.
    </p>
    <div class="links">
      <a href="mailto:kaio@example.com">E-mail <span>↗</span></a
      ><a href="https://github.com" target="_blank" rel="noreferrer"
        >GitHub <span>↗</span></a
      ><a href="https://linkedin.com" target="_blank" rel="noreferrer"
        >LinkedIn <span>↗</span></a
      ><a href="https://wa.me/5500000000000" target="_blank" rel="noreferrer"
        >WhatsApp <span>↗</span></a
      >
    </div>
    <small
      >Atualize os links de contato em
      <code>src/app/features/contact/contact.ts</code>.</small
    >
  </section>`,
  styles: [
    `
      .page {
        max-width: 950px;
        margin: auto;
        padding: 10vh 8vw;
      }
      .kicker {
        color: #00e5ff;
        font: 600 0.7rem 'Barlow';
        letter-spacing: 0.15em;
      }
      h1 {
        font: 700 clamp(3.5rem, 7vw, 6rem)/0.9 'Rajdhani';
        margin: 1.4rem 0;
      }
      h1 em {
        font-style: normal;
        color: #00e5ff;
      }
      .page > p {
        color: #adb2bf;
        max-width: 440px;
        line-height: 1.7;
      }
      .links {
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
        margin: 2.5rem 0;
      }
      .links a {
        min-width: 155px;
        padding: 17px;
        border: 1px solid #303541;
        color: #e8eaf0;
        text-decoration: none;
        display: flex;
        justify-content: space-between;
      }
      .links a:hover {
        border-color: #00e5ff;
        color: #00e5ff;
      }
      .links span {
        color: #00e5ff;
      }
      .page > small {
        color: #777f8e;
      }
    `,
  ],
})
export class Contact {}
