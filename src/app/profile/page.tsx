import Image from 'next/image';
import { UserIcon, ZapIcon, TrophyIcon, TargetIcon, FireIcon, AwardIcon } from '@/components/icons/Icons';
import { currentUser, badges, stats, formatNumber } from '@/data/mockData';

export default function ProfilePage() {
  const earnedBadges = badges.filter(b => b.earned).slice(0, 6);

  return (
    <div className="min-h-screen bg-dark p-4 md:p-6">
      {/* Profile Header */}
      <div className="bg-dark-light rounded-2xl p-6 border border-white/10 mb-6">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-primary">
            <Image src={currentUser.avatar} alt={currentUser.name} fill className="object-cover" />
          </div>
          <div className="text-center md:text-left flex-1">
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">{currentUser.name}</h1>
            <p className="text-gray-400 mb-4">{currentUser.email}</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <div className="flex items-center gap-2 bg-dark rounded-lg px-3 py-2">
                <ZapIcon size={18} className="text-primary" />
                <span className="text-white font-medium">Level {currentUser.level}</span>
              </div>
              <div className="flex items-center gap-2 bg-dark rounded-lg px-3 py-2">
                <TrophyIcon size={18} className="text-yellow-500" />
                <span className="text-white font-medium">Rank #{currentUser.rank}</span>
              </div>
              <div className="flex items-center gap-2 bg-dark rounded-lg px-3 py-2">
                <FireIcon size={18} className="text-orange-500" />
                <span className="text-white font-medium">{currentUser.streak} day streak</span>
              </div>
            </div>
          </div>
          <button className="btn-gradient px-6 py-3 rounded-xl font-semibold">Edit Profile</button>
        </div>

        {/* XP Progress */}
        <div className="mt-6 pt-6 border-t border-white/10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400">Progress to Level {currentUser.level + 1}</span>
            <span className="text-secondary font-medium">{currentUser.xp} / {currentUser.xpToNext} XP</span>
          </div>
          <div className="w-full bg-dark rounded-full h-3">
            <div className="progress-bar h-3 rounded-full" style={{ width: `${(currentUser.xp / currentUser.xpToNext) * 100}%` }} />
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Preferences */}
        <div className="bg-dark-light rounded-2xl p-6 border border-white/10">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <UserIcon size={24} className="text-primary" />
            Preferences
          </h2>
          <div className="flex flex-wrap gap-2">
            {currentUser.preferences.map((pref) => (
              <span key={pref} className="px-4 py-2 rounded-full bg-primary/20 text-primary font-medium text-sm">
                {pref}
              </span>
            ))}
          </div>
          <button className="mt-4 text-secondary text-sm hover:underline">+ Add more interests</button>
        </div>

        {/* Stats */}
        <div className="bg-dark-light rounded-2xl p-6 border border-white/10">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <TargetIcon size={24} className="text-secondary" />
            Statistics
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-dark rounded-xl p-4">
              <p className="text-gray-400 text-sm">Total Points</p>
              <p className="text-2xl font-bold text-white">{formatNumber(currentUser.points)}</p>
            </div>
            <div className="bg-dark rounded-xl p-4">
              <p className="text-gray-400 text-sm">Challenges Done</p>
              <p className="text-2xl font-bold text-white">{stats.completedChallenges}</p>
            </div>
            <div className="bg-dark rounded-xl p-4">
              <p className="text-gray-400 text-sm">Hours Active</p>
              <p className="text-2xl font-bold text-white">{stats.hoursActive}</p>
            </div>
            <div className="bg-dark rounded-xl p-4">
              <p className="text-gray-400 text-sm">Connections</p>
              <p className="text-2xl font-bold text-white">{stats.connections}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Badges */}
      <div className="mt-6 bg-dark-light rounded-2xl p-6 border border-white/10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <AwardIcon size={24} className="text-yellow-500" />
            Badges ({currentUser.badges})
          </h2>
          <a href="/achievements" className="text-secondary text-sm hover:underline">View all</a>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {earnedBadges.map((badge) => (
            <div key={badge.id} className="bg-dark rounded-xl p-4 text-center card-hover border border-white/10">
              <div className={`w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-2 ${
                badge.rarity === 'legendary' ? 'bg-yellow-500/20 text-yellow-500' :
                badge.rarity === 'epic' ? 'bg-purple-500/20 text-purple-500' :
                badge.rarity === 'rare' ? 'bg-blue-500/20 text-blue-500' :
                'bg-gray-500/20 text-gray-400'
              }`}>
                <AwardIcon size={24} />
              </div>
              <p className="text-white text-xs font-medium truncate">{badge.name}</p>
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
