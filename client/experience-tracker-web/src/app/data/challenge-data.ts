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


export const activities: Activity[] = [
  {
    id: 'activity-001',
    title: 'Published a technical article',
    description:
      'Wrote and published an article explaining a software design pattern and its practical applications.',
    categoryId: 'craft',
    activityDate: '2027-01-15',
    outcome:
      'Published technical content and strengthened my ability to communicate software engineering concepts.',
    visibility: 'public',
    evidenceUrl: null,
    createdAt: '2027-01-15T14:30:00Z',
    updatedAt: '2027-01-15T14:30:00Z',
  },
  {
    id: 'activity-002',
    title: 'Applied for a developer position',
    description:
      'Submitted an application for a software development opportunity.',
    categoryId: 'grind',
    activityDate: '2027-01-17',
    outcome:
      'Completed and submitted an application, creating another opportunity for career progression.',
    visibility: 'private',
    evidenceUrl: null,
    createdAt: '2027-01-17T10:00:00Z',
    updatedAt: '2027-01-17T10:00:00Z',
  },
  {
    id: 'activity-003',
    title: 'Completed a fitness session',
    description:
      'Completed a structured strength-training session as part of a consistent fitness routine.',
    categoryId: 'vitality',
    activityDate: '2027-01-19',
    outcome:
      'Maintained consistency and invested time in physical development.',
    visibility: 'public',
    evidenceUrl: null,
    createdAt: '2027-01-19T16:00:00Z',
    updatedAt: '2027-01-19T16:00:00Z',
  },
  {
    id: 'activity-004',
    title: 'Explored a new destination',
    description:
      'Visited a new destination and took time to experience a different environment.',
    categoryId: 'exploration',
    activityDate: '2027-01-23',
    outcome:
      'Stepped outside my usual routine and created an opportunity for new experiences.',
    visibility: 'public',
    evidenceUrl: null,
    createdAt: '2027-01-23T12:00:00Z',
    updatedAt: '2027-01-23T12:00:00Z',
  },
  {
    id: 'activity-005',
    title: 'Attended a developer networking event',
    description:
      'Participated in a technology community event and engaged with other developers.',
    categoryId: 'connection',
    activityDate: '2027-01-27',
    outcome:
      'Expanded professional connections and gained exposure to different perspectives within the technology community.',
    visibility: 'public',
    evidenceUrl: null,
    createdAt: '2027-01-27T18:00:00Z',
    updatedAt: '2027-01-27T18:00:00Z',
  },
  {
    id: 'activity-006',
    title: 'Reached a portfolio development milestone',
    description:
      'Completed an important stage of a personal software development project.',
    categoryId: 'craft',
    activityDate: '2027-01-30',
    outcome:
      'Made measurable progress towards building a production-quality portfolio application.',
    visibility: 'private',
    evidenceUrl: null,
    createdAt: '2027-01-30T15:00:00Z',
    updatedAt: '2027-01-30T15:00:00Z',
  },
];


export const milestones: Milestone[] = [];
