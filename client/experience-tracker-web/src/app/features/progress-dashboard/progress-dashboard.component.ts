import { Component, computed, signal } from '@angular/core';

import {
  activities,
  activityCategories,
  challengeConfiguration,
  milestones,
} from '../../data/challenge-data';

function getLocalDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

@Component({
  selector: 'app-progress-dashboard',
  imports: [],
  templateUrl: './progress-dashboard.component.html',
  styleUrl: './progress-dashboard.component.scss',
})
export class ProgressDashboardComponent {
  readonly challenge = challengeConfiguration;

  readonly today = getLocalDateString(new Date());

  readonly challengeStatus: 'upcoming' | 'active' | 'completed' =
    this.today < this.challenge.startDate
      ? 'upcoming'
      : this.today > this.challenge.endDate
        ? 'completed'
        : 'active';

  readonly activities = signal(activities);
  readonly categories = activityCategories;
  readonly milestones = signal(milestones);

  readonly challengeActivities = computed(() =>
    this.activities().filter(
      (activity) =>
        activity.activityDate >= this.challenge.startDate &&
        activity.activityDate <= this.challenge.endDate,
    ),
  );

  readonly totalActivities = computed(
    () => this.challengeActivities().length,
  );

  readonly targetProgress = computed(
  () =>
    this.challenge.annualTarget > 0
      ? (this.totalActivities() / this.challenge.annualTarget) * 100
      : 0,
);

  readonly displayedProgress = computed(
    () => Math.min(this.targetProgress(), 100),
  );

  readonly remainingActivities = computed(
    () =>
      Math.max(
        this.challenge.annualTarget - this.totalActivities(),
        0,
      ),
  );

  readonly categoryProgress = computed(() => {
    const currentActivities = this.challengeActivities();
    const total = this.totalActivities();

    return this.categories.map((category) => {
      const count = currentActivities.filter(
        (activity) => activity.categoryId === category.id,
      ).length;

      return {
        ...category,
        count,
        percentage: total === 0 ? 0 : (count / total) * 100,
      };
    });
  });

  readonly monthlyProgress = computed(() => {
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  const challengeYear = Number(
    this.challenge.startDate.split('-')[0],
  );

  const currentActivities = this.challengeActivities();

  return months.map((month, index) => {
    const count = currentActivities.filter((activity) => {
      const [year, activityMonth] = activity.activityDate
        .split('-')
        .map(Number);

      return year === challengeYear && activityMonth === index + 1;
    }).length;

    return {
      month,
      shortName: month.substring(0, 3),
      count,
    };
  });
});
}
    
