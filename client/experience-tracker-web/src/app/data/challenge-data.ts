export type ActivityCategoryId =
  | 'craft'
  | 'grind'
  | 'vitality'
  | 'exploration'
  | 'connection';

export interface ActivityCategory {
  id: ActivityCategoryId;
  name: string;
  description: string;
}

export type ActivityVisibility = 'private' | 'public';

export interface Activity {
  id: string;
  title: string;
  description: string;
  categoryId: ActivityCategoryId;
  activityDate: string;
  outcome: string;
  visibility: ActivityVisibility;
  evidenceUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  achievedDate: string | null;
}

export interface ChallengeConfiguration {
  title: string;
  annualTarget: number;
  startDate: string;
  endDate: string;
  activeWeeks: number;
  plannedRestWeeks: number;
}

export const challengeConfiguration: ChallengeConfiguration = {
  title: '2027 Opportunities & Experiences Challenge',
  annualTarget: 240,
  startDate: '2027-01-11',
  endDate: '2027-12-05',
  activeWeeks: 39,
  plannedRestWeeks: 8,
};

export const activityCategories: ActivityCategory[] = [
  {
    id: 'craft',
    name: 'Craft',
    description:
      'Creating, building and expressing ideas through content and projects.',
  },
  {
    id: 'grind',
    name: 'Grind',
    description:
      'Developing professionally and academically through education, skills and career opportunities.',
  },
  {
    id: 'vitality',
    name: 'Vitality',
    description:
      'Improving physical health through fitness, exercise and sport.',
  },
  {
    id: 'exploration',
    name: 'Exploration',
    description:
      'Discovering new places, experiences, adventures and food.',
  },
  {
    id: 'connection',
    name: 'Connection',
    description:
      'Building friendships, professional networks and meaningful social connections.',
  },
];

export const activities: Activity[] = [];

export const milestones: Milestone[] = [];
