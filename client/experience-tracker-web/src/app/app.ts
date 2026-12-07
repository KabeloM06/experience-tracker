
import { Component } from '@angular/core';
import { ChallengeOverviewComponent } from './features/challenge-overview/challenge-overview.component';

@Component({
  imports: [ChallengeOverviewComponent],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
