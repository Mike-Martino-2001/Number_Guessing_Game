import { Routes } from '@angular/router';
import {GamePage} from './game-page/game-page';
import {HistoryPage} from './history-page/history-page';

export const routes: Routes = [
  {path: '', component: GamePage},
  {path: 'history', component: HistoryPage}
];
