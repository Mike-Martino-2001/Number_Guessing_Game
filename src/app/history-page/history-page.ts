import {Component, inject} from '@angular/core';
import {RouterLink} from '@angular/router';
import {HistoryService} from '../history-service';

@Component({
  selector: 'app-history-page',
  imports: [
    RouterLink
  ],
  templateUrl: './history-page.html',
  styleUrl: './history-page.css'
})
export class HistoryPage {
  historyService = inject(HistoryService);
  history = this.historyService.getHistory();

  clearHistory(){
    this.historyService.clearHistory();
    this.history =[];
  }
}
