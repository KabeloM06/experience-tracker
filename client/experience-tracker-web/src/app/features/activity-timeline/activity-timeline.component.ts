import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';

import {
  activities,
  activityCategories,
} from '../../data/challenge-data';

@Component({
  selector: 'app-activity-timeline',
  imports: [DatePipe],
  templateUrl: './activity-timeline.component.html',
  styleUrl: './activity-timeline.component.scss',
})
export class ActivityTimelineComponent {
  readonly activities = activities
    .filter((activity) => activity.visibility === 'public')
    .sort(
      (first, second) =>
        new Date(second.activityDate).getTime() -
        new Date(first.activityDate).getTime(),
    );

  readonly categories = activityCategories;

  getCategoryName(categoryId: string): string {
    return (
      this.categories.find((category) => category.id === categoryId)
        ?.name ?? 'Uncategorised'
    );
  }
}
