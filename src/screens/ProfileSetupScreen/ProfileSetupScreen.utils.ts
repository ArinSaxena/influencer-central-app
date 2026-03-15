export interface ProfileStepData {
  title: string;
  contentType: 'linkInput' | 'categorySelection';
}

export const categories = [
  [
    { name: 'Singer', icon: '🎤' },
    { name: 'Parties', icon: '🎉' },
    { name: 'Massage', icon: '💆' },
  ],
  [
    { name: 'Books', icon: '📚' },
    { name: 'Self Care', icon: '🧖' },
  ],
  [
    { name: 'Hot yoga', icon: '🧘' },
    { name: 'Gymnastics', icon: '🤸' },
  ],
  [
    { name: 'Hockey', icon: '🏒' },
    { name: 'Football', icon: '🏈' },
  ],
  [
    { name: 'Meditation', icon: '🧘‍♂️' },
    { name: 'Food', icon: '🍔' },
  ],
  [
    { name: 'Painting', icon: '🎨' },
    { name: 'Sports', icon: '🏀' },
    { name: 'Theater', icon: '🎭' },
  ],
  [
    { name: 'Musical instrument', icon: '🎸' },
    { name: 'Fitness', icon: '🏋️' },
  ],
  [
    { name: 'Travel', icon: '🧳' },
    { name: 'Social', icon: '📱' },
    { name: 'Training', icon: '🏃' },
  ],
];

