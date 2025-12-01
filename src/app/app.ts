import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Lab9 } from './lab9/lab9';
import { Lab10 } from './lab10/lab10';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, Header, Lab9, Lab10],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected title = signal('lab9-10');
  currentLab: string = '';
}
