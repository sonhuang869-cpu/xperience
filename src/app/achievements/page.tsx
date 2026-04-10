import { AwardIcon, StarIcon, FireIcon, UsersIcon, BrainIcon, CompassIcon, ThumbsUpIcon, CheckIcon, MedalIcon, CrownIcon, TrophyIcon } from '@/components/icons/Icons';
import { badges } from '@/data/mockData';

const getIcon = (iconName: string, size: number = 28) => {
  const icons: Record<string, React.ReactNode> = {
    star: <StarIcon size={size} />,
    fire: <FireIcon size={size} />,
    users: <UsersIcon size={size} />,
    brain: <BrainIcon size={size} />,
    compass: <CompassIcon size={size} />,
    thumbsup: <ThumbsUpIcon size={size} />,
    check: <CheckIcon size={size} />,
    medal: <MedalIcon size={size} />,
    crown: <CrownIcon size={size} />,
    trophy: <TrophyIcon size={size} />,
  };
  return icons[iconName] || <AwardIcon size={size} />;
};

const getRarityColor = (rarity: string) => {
  switch (rarity) {
    case 'legendary': return 'from-yellow-500 to-orange-500 border-yellow-500/50';
    case 'epic': return 'from-purple-500 to-pink-500 border-purple-500/50';
    case 'rare': return 'from-blue-500 to-cyan-500 border-blue-500/50';
    default: return 'from-gray-500 to-gray-600 border-gray-500/50';
  }
};

const getRarityBg = (rarity: string) => {
  switch (rarity) {
    case 'legendary': return 'bg-yellow-500/20 text-yellow-500';
    case 'epic': return 'bg-purple-500/20 text-purple-500';
    case 'rare': return 'bg-blue-500/20 text-blue-500';
    default: return 'bg-gray-500/20 text-gray-400';
  }
};

export default function AchievementsPage() {
  const earnedBadges = badges.filter(b => b.earned);
  const lockedBadges = badges.filter(b => !b.earned);

  return (
    <div className="min-h-screen bg-dark p-4 md:p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold gradient-text mb-2">Achievements</h1>
        <p className="text-gray-400">Collect badges and showcase your accomplishments</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-dark-light rounded-xl p-4 border border-white/10 text-center">
          <p className="text-3xl font-bold text-white">{earnedBadges.length}</p>
          <p className="text-gray-400 text-sm">Earned</p>
        </div>
        <div className="bg-dark-light rounded-xl p-4 border border-white/10 text-center">
          <p className="text-3xl font-bold text-yellow-500">{earnedBadges.filter(b => b.rarity === 'legendary').length}</p>
          <p className="text-gray-400 text-sm">Legendary</p>
        </div>
        <div className="bg-dark-light rounded-xl p-4 border border-white/10 text-center">
          <p className="text-3xl font-bold text-purple-500">{earnedBadges.filter(b => b.rarity === 'epic').length}</p>
          <p className="text-gray-400 text-sm">Epic</p>
        </div>
        <div className="bg-dark-light rounded-xl p-4 border border-white/10 text-center">
          <p className="text-3xl font-bold text-gray-400">{lockedBadges.length}</p>
          <p className="text-gray-400 text-sm">Locked</p>
        </div>
      </div>

      {/* Earned Badges */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <AwardIcon size={24} className="text-secondary" />
          Earned Badges
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {earnedBadges.map((badge) => (
            <div key={badge.id} className={`card-hover bg-dark-light rounded-2xl p-5 border ${getRarityColor(badge.rarity).split(' ')[2]}`}>
              <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-3 bg-gradient-to-br ${getRarityColor(badge.rarity).split(' ').slice(0, 2).join(' ')}`}>
                {getIcon(badge.icon)}
              </div>
              <h3 className="text-white font-semibold text-center mb-1">{badge.name}</h3>
              <p className="text-gray-400 text-xs text-center mb-2">{badge.description}</p>
              <div className="flex items-center justify-center gap-2">
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize ${getRarityBg(badge.rarity)}`}>
                  {badge.rarity}
                </span>
              </div>
              <p className="text-gray-500 text-xs text-center mt-2">Earned {badge.earnedDate}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Locked Badges */}
      <div>
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <span className="text-gray-400">Locked Badges</span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {lockedBadges.map((badge) => (
            <div key={badge.id} className="bg-dark-light rounded-2xl p-5 border border-white/10 opacity-60">
              <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-3 bg-dark-lighter text-gray-500">
                {getIcon(badge.icon)}
              </div>
              <h3 className="text-gray-400 font-semibold text-center mb-1">{badge.name}</h3>
              <p className="text-gray-500 text-xs text-center mb-2">{badge.description}</p>
              <div className="w-full bg-dark rounded-full h-2 mb-2">
                <div className="bg-gray-600 h-2 rounded-full" style={{ width: `${badge.progress}%` }} />
              </div>
              <p className="text-gray-500 text-xs text-center">{badge.progress}% complete</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-12 pt-8 border-t border-white/10 text-center">
        <p className="text-gray-400 text-sm">&copy; 2026 Xperience. All rights reserved.</p>
      </footer>
    </div>
  );
}
