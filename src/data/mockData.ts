// Current User
export const currentUser = {
  id: '1',
  name: 'Alex Johnson',
  email: 'alex@example.com',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
  level: 12,
  xp: 2450,
  xpToNext: 3000,
  points: 15680,
  rank: 24,
  badges: 8,
  streak: 7,
  joinedDate: '2025-06-15',
  preferences: ['Technology', 'Fitness', 'Learning', 'Gaming'],
};

// Leaderboard Users
export const leaderboard = [
  { id: '2', name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop', points: 28500, level: 18, badge: 'gold' },
  { id: '3', name: 'Mike Wilson', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop', points: 25200, level: 17, badge: 'gold' },
  { id: '4', name: 'Emma Davis', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop', points: 22100, level: 16, badge: 'silver' },
  { id: '5', name: 'James Lee', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop', points: 19800, level: 15, badge: 'silver' },
  { id: '6', name: 'Lisa Park', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop', points: 18200, level: 14, badge: 'silver' },
  { id: '1', name: 'Alex Johnson', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop', points: 15680, level: 12, badge: 'bronze', isCurrentUser: true },
];

// Challenges
export const challenges = [
  { id: '1', title: 'Daily Login Streak', description: 'Log in for 7 consecutive days', progress: 7, target: 7, xp: 500, completed: true, category: 'Daily' },
  { id: '2', title: 'Content Explorer', description: 'View 20 recommended articles', progress: 14, target: 20, xp: 300, completed: false, category: 'Exploration' },
  { id: '3', title: 'Social Butterfly', description: 'Connect with 10 users', progress: 6, target: 10, xp: 400, completed: false, category: 'Social' },
  { id: '4', title: 'Quiz Master', description: 'Complete 5 skill quizzes', progress: 3, target: 5, xp: 600, completed: false, category: 'Learning' },
  { id: '5', title: 'Feedback Champion', description: 'Rate 15 recommendations', progress: 15, target: 15, xp: 250, completed: true, category: 'Engagement' },
  { id: '6', title: 'Profile Perfectionist', description: 'Complete your profile 100%', progress: 85, target: 100, xp: 200, completed: false, category: 'Profile' },
];

// Badges/Achievements
export const badges = [
  { id: '1', name: 'Early Adopter', description: 'Joined in the first month', icon: 'star', earned: true, earnedDate: '2025-06-15', rarity: 'legendary' },
  { id: '2', name: 'Streak Master', description: '30-day login streak', icon: 'fire', earned: true, earnedDate: '2025-07-15', rarity: 'epic' },
  { id: '3', name: 'Social Star', description: 'Connected with 50 users', icon: 'users', earned: true, earnedDate: '2025-08-01', rarity: 'rare' },
  { id: '4', name: 'Quiz Whiz', description: 'Score 100% on 10 quizzes', icon: 'brain', earned: true, earnedDate: '2025-08-20', rarity: 'epic' },
  { id: '5', name: 'Explorer', description: 'Visited all platform sections', icon: 'compass', earned: true, earnedDate: '2025-07-01', rarity: 'common' },
  { id: '6', name: 'Feedback Hero', description: 'Provided 100 ratings', icon: 'thumbsup', earned: true, earnedDate: '2025-09-10', rarity: 'rare' },
  { id: '7', name: 'Level 10', description: 'Reached level 10', icon: 'trophy', earned: true, earnedDate: '2025-10-01', rarity: 'rare' },
  { id: '8', name: 'Completionist', description: 'Finished 50 challenges', icon: 'check', earned: true, earnedDate: '2025-11-15', rarity: 'epic' },
  { id: '9', name: 'Veteran', description: '1 year on platform', icon: 'medal', earned: false, progress: 75, rarity: 'legendary' },
  { id: '10', name: 'Top 10', description: 'Reach top 10 leaderboard', icon: 'crown', earned: false, progress: 40, rarity: 'legendary' },
];

// AI Recommendations
export const recommendations = [
  { id: '1', title: 'Advanced Machine Learning Course', type: 'Learning', match: 95, image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=250&fit=crop' },
  { id: '2', title: 'Morning Yoga Routine', type: 'Fitness', match: 88, image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=250&fit=crop' },
  { id: '3', title: 'Strategy Gaming Tournament', type: 'Gaming', match: 92, image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=250&fit=crop' },
  { id: '4', title: 'Tech Innovation Podcast', type: 'Technology', match: 90, image: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400&h=250&fit=crop' },
];

// Activity History
export const activityHistory = [
  { id: '1', action: 'Completed challenge', detail: 'Daily Login Streak', xp: 500, time: '2 hours ago' },
  { id: '2', action: 'Earned badge', detail: 'Completionist', xp: 0, time: '1 day ago' },
  { id: '3', action: 'Level up', detail: 'Reached Level 12', xp: 0, time: '2 days ago' },
  { id: '4', action: 'Completed challenge', detail: 'Feedback Champion', xp: 250, time: '3 days ago' },
];

// Stats
export const stats = {
  totalChallenges: 50,
  completedChallenges: 42,
  totalXpEarned: 24500,
  hoursActive: 156,
  recommendations: 234,
  connections: 67,
};

export const formatNumber = (num: number): string => {
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
};
