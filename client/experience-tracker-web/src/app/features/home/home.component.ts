import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ChallengeOverviewComponent } from '../challenge-overview/challenge-overview.component';
import { ActivityTimelineComponent } from '../activity-timeline/activity-timeline.component';

@Component({
  selector: 'app-home',
  imports: [ChallengeOverviewComponent, ActivityTimelineComponent, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {}