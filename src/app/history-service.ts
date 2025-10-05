import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HistoryService {
  history: {number: number; result: string}[] = [];

  addToHistory(number: number, result: string){
    this.history.push({number, result});
  }

  getHistory(){
    return this.history;
  }

  clearHistory(){
    this.history = [];
  }
}
