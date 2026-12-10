import { Component } from '@angular/core';
import { EXPERIENCE } from '../../data/experience';
@Component({
  standalone: true,
  template: `<section class="page">
    <span class="kicker">05 / NA ESTRADA</span>
    <h1>Trajetória em <em>movimento.</em></h1>
    <div class="timeline">
      @for (item of experience; track item.role) {
        <article>
          <span>{{ item.period }}</span>
          <div>
            <h2>{{ item.role }}</h2>
            <b>{{ item.place }}</b>
            <p>{{ item.detail }}</p>
          </div>
        </article>
      }
    </div>
  </section>`,
  styles: [
    `
      .page {
        max-width: 1000px;
        margin: auto;
        padding: 8vh 7vw;
      }
      .kicker {
        color: #00e5ff;
        font: 600 0.7rem 'Barlow';
        letter-spacing: 0.15em;
      }
      h1 {
        font: 700 clamp(3rem, 6vw, 5rem) 'Rajdhani';
        margin: 1.3rem 0 3rem;
      }
      h1 em {
        font-style: normal;
        color: #00e5ff;
      }
      .timeline {
        border-left: 1px solid #00e5ff55;
        margin-left: 8px;
      }
      article {
        position: relative;
        display: grid;
        grid-template-columns: 140px 1fr;
        padding: 0 0 2.5rem 28px;
      }
      article:before {
        content: '';
        position: absolute;
        width: 9px;
        height: 9px;
        background: #00e5ff;
        border-radius: 50%;
        left: -5px;
        top: 5px;
        box-shadow: 0 0 12px #00e5ff;
      }
      article > span {
        font: 600 0.7rem 'Barlow';
        color: #00e5ff;
        letter-spacing: 0.1em;
      }
      h2 {
        font: 700 1.5rem 'Rajdhani';
        margin: 0;
      }
      article b {
        font-size: 0.8rem;
        color: #9ba2b0;
      }
      p {
        color: #adb2bf;
        line-height: 1.6;
      }
      /* Ajusta os itens da experiência para a largura de celulares. */
      @media (max-width: 550px) {
        article {
          grid-template-columns: 1fr;
          gap: 10px;
        }
      }
    `,
  ],
})
export class Experience {
  readonly experience = EXPERIENCE;
}
