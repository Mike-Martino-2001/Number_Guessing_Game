import {Component, inject} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {RouterLink} from '@angular/router';
import {HistoryService} from '../history-service';

@Component({
  selector: 'app-game-page',
  imports: [
    FormsModule,
    RouterLink
  ],
  templateUrl: './game-page.html',
  styleUrl: './game-page.css'
})
export class GamePage {
  private historyService = inject(HistoryService);
  randomNumber: number = this.getRandomNumber();
  gameOver: boolean = false;
  userGuess: number | null = null;
  message: string = '';
  result: string ='';

  getRandomNumber(): number{
    return Math.floor(Math.random() * 10) + 1;
  }

  showNumber() {
    this.message = `The number was ${this.randomNumber}`;
    this.gameOver = true;
    this.result = 'Not guessed';
    if (this.userGuess != null) {
      this.historyService.addToHistory(this.userGuess, this.result);
    }
  }

  checkGuess() {
    if(this.userGuess === null) return;

    if(this.userGuess === this.randomNumber){
      this.message = 'Congratulations! You guessed the number!';
      this.gameOver = true;
      this.result = 'Guessed';
      this.historyService.addToHistory(this.userGuess, this.result);
    }
    else if(this.userGuess < this.randomNumber){
      this.message = 'The number is bigger';
    }
    else{
      this.message = 'The number is smaller';
    }
  }



  playAgain(){
    this.randomNumber = this.getRandomNumber();
    this.userGuess = null;
    this.message = '';
    this.gameOver = false;
  }
}

