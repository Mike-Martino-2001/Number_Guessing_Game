import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Header} from './header/header';
import {Footer} from './footer/footer';
import {GamePage} from './game-page/game-page';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, GamePage],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Assignment2');
}
