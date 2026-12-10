import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GarageStatus } from './core/layout/garage-status/garage-status';
import { SiteFooter } from './core/layout/site-footer/site-footer';
import { SiteHeader } from './core/layout/site-header/site-header';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SiteHeader, GarageStatus, SiteFooter],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
