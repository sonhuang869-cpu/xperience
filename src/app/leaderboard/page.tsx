import Image from 'next/image';
import { TrophyIcon, CrownIcon, MedalIcon, ZapIcon } from '@/components/icons/Icons';
import { leaderboard, formatNumber } from '@/data/mockData';

export default function LeaderboardPage() {
  const topThree = leaderboard.slice(0, 3);
  const rest = leaderboard.slice(3);

  return (
    <div className="min-h-screen bg-dark p-4 md:p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold gradient-text mb-2">Leaderboard</h1>
        <p className="text-gray-400">Compete with others and climb to the top</p>
      </div>

      {/* Top 3 Podium */}
      <div className="flex items-end justify-center gap-4 mb-8">
        {/* 2nd Place */}
        <div className="flex flex-col items-center">
          <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-4 border-gray-400 mb-2">
            <Image src={topThree[1].avatar} alt={topThree[1].name} fill className="object-cover" />
          </div>
          <div className="bg-dark-light rounded-t-2xl p-4 w-24 md:w-32 text-center border border-white/10 border-b-0 h-24">
            <MedalIcon size={24} className="text-gray-400 mx-auto mb-1" />
            <p className="text-white font-semibold text-sm truncate">{topThree[1].name}</p>
            <p className="text-secondary text-xs">{formatNumber(topThree[1].points)}</p>
          </div>
        </div>

        {/* 1st Place */}
        <div className="flex flex-col items-center -mt-8">
          <CrownIcon size={32} className="text-yellow-500 mb-2" />
          <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-4 border-yellow-500 mb-2">
            <Image src={topThree[0].avatar} alt={topThree[0].name} fill className="object-cover" />
          </div>
          <div className="bg-dark-light rounded-t-2xl p-4 w-28 md:w-36 text-center border border-yellow-500/50 border-b-0 h-32">
            <TrophyIcon size={28} className="text-yellow-500 mx-auto mb-1" />
            <p className="text-white font-bold truncate">{topThree[0].name}</p>
            <p className="text-secondary font-medium">{formatNumber(topThree[0].points)}</p>
          </div>
        </div>

        {/* 3rd Place */}
        <div className="flex flex-col items-center">
          <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-4 border-amber-600 mb-2">
            <Image src={topThree[2].avatar} alt={topThree[2].name} fill className="object-cover" />
          </div>
          <div className="bg-dark-light rounded-t-2xl p-4 w-24 md:w-32 text-center border border-white/10 border-b-0 h-20">
            <MedalIcon size={24} className="text-amber-600 mx-auto mb-1" />
            <p className="text-white font-semibold text-sm truncate">{topThree[2].name}</p>
            <p className="text-secondary text-xs">{formatNumber(topThree[2].points)}</p>
          </div>
        </div>
      </div>

      {/* Rest of Leaderboard */}
      <div className="bg-dark-light rounded-2xl border border-white/10 overflow-hidden">
        {rest.map((user, index) => (
          <div
            key={user.id}
            className={`flex items-center gap-4 p-4 ${index !== rest.length - 1 ? 'border-b border-white/10' : ''} ${user.isCurrentUser ? 'bg-primary/10' : ''}`}
          >
            <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
              user.isCurrentUser ? 'bg-primary text-white' : 'bg-dark text-gray-400'
            }`}>
              {index + 4}
            </span>
            <div className="relative w-12 h-12 rounded-full overflow-hidden">
              <Image src={user.avatar} alt={user.name} fill className="object-cover" />
            </div>
            <div className="flex-1">
              <p className={`font-semibold ${user.isCurrentUser ? 'text-primary' : 'text-white'}`}>
                {user.name} {user.isCurrentUser && '(You)'}
              </p>
              <div className="flex items-center gap-2">
                <span className="text-secondary text-sm flex items-center gap-1">
                  <ZapIcon size={12} /> Level {user.level}
                </span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-white font-bold">{formatNumber(user.points)}</p>
              <p className="text-gray-400 text-xs">points</p>
            </div>
          </div>
        ))}
      </div>

      {/* Your Position Highlight */}
      <div className="mt-6 bg-primary/20 rounded-2xl p-4 border border-primary/50">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white font-semibold">Your Position</p>
            <p className="text-gray-400 text-sm">Keep going! You are close to the top 20!</p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-primary">#24</p>
            <p className="text-gray-400 text-xs">of 1,234 users</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-12 pt-8 border-t border-white/10 text-center">
        <p className="text-gray-400 text-sm">&copy; 2026 Xperience. All rights reserved.</p>
      </footer>
    </div>
  );
}
