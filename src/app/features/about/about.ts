import { Component } from '@angular/core';
@Component({
  standalone: true,
  template: `<section class="page">
    <span class="kicker">03 / SOBRE</span>
    <h1>Curioso por natureza.<br /><em>Dev por escolha.</em></h1>
    <p>
      Sou Kaio, desenvolvedor interessado em criar soluções digitais que
      conectam tecnologia, design e processos do dia a dia.
    </p>
    <p>
      Minha garagem reúne aplicações web, automações e trabalhos visuais. Cada
      projeto começa entendendo o problema e termina com algo útil na pista.
    </p>
    <h2>Ferramentas na bancada</h2>
    <div class="tools">
      <span>Angular</span><span>TypeScript</span><span>Node.js</span
      ><span>Python</span><span>n8n</span><span>Figma</span>
    </div>
  </section>`,
  styles: [
    `
      .page {
        max-width: 900px;
        margin: auto;
        padding: 8vh 8vw;
      }
      .kicker {
        color: #00e5ff;
        font: 600 0.7rem 'Barlow';
        letter-spacing: 0.15em;
      }
      h1 {
        font: 700 clamp(3rem, 6vw, 5rem)/0.95 'Rajdhani';
        margin: 1.5rem 0;
      }
      h1 em {
        color: #00e5ff;
        font-style: normal;
      }
      .page p {
        color: #adb2bf;
        max-width: 680px;
        line-height: 1.8;
      }
      h2 {
        font: 700 1.6rem 'Rajdhani';
        margin-top: 3rem;
      }
      .tools {
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
      }
      .tools span {
        border: 1px solid #303643;
        padding: 10px 14px;
        color: #00e5ff;
        font-size: 0.8rem;
      }
    `,
  ],
})
export class About {}
