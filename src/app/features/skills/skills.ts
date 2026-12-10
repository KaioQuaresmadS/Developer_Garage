import { Component } from '@angular/core';
import { SKILLS } from '../../data/skills';
@Component({
  standalone: true,
  template: `<section class="page">
    <span class="kicker">04 / PERFORMANCE</span>
    <h1>Setup de <em>performance.</em></h1>
    <p>As ferramentas que uso para levar cada ideia até a linha de chegada.</p>
    <div class="grid">
      @for (skill of skills; track skill.name) {
        <article>
          <header>
            <h2>{{ skill.name }}</h2>
            <b>{{ skill.value }}<small> / 100</small></b>
          </header>
          <div class="track"><i [style.width.%]="skill.value"></i></div>
          <div class="items">
            @for (item of skill.items; track item) {
              <span>{{ item }}</span>
            }
          </div>
        </article>
      }
    </div>
  </section>`,
  styles: [
    `
      .page {
        max-width: 1100px;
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
        margin: 1.3rem 0;
      }
      h1 em {
        font-style: normal;
        color: #00e5ff;
      }
      .page > p {
        color: #adb2bf;
      }
      .grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 18px;
        margin-top: 3rem;
      }
      article {
        background: #11141c;
        border: 1px solid #282d38;
        padding: 24px;
      }
      header {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      h2 {
        font: 700 1.4rem 'Rajdhani';
        margin: 0;
      }
      header b {
        color: #00e5ff;
        font: 700 1.1rem 'Rajdhani';
      }
      header small {
        color: #727988;
        font-size: 0.7rem;
      }
      .track {
        height: 5px;
        background: #292e39;
        margin: 19px 0;
      }
      .track i {
        display: block;
        height: 100%;
        background: linear-gradient(90deg, #00e5ff, #ff2e93);
        box-shadow: 0 0 12px #00e5ff66;
      }
      .items {
        display: flex;
        gap: 9px;
        flex-wrap: wrap;
      }
      .items span {
        font-size: 0.73rem;
        color: #a7adba;
      }
      /* Reorganiza as habilidades em uma coluna em telas estreitas. */
      @media (max-width: 650px) {
        .grid {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class Skills {
  readonly skills = SKILLS;
}
