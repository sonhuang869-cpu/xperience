import Image from 'next/image';
import Link from 'next/link';
import { FireIcon, TrophyIcon, TargetIcon, SparklesIcon, ZapIcon, ChartIcon } from '@/components/icons/Icons';
import { currentUser, recommendations, activityHistory, challenges, stats, formatNumber } from '@/data/mockData';

export default function Dashboard() {
  const activeChallenges = challenges.filter(c => !c.completed).slice(0, 3);

  return (
    <div className="min-h-screen bg-dark p-4 md:p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          Welcome back, <span className="gradient-text">{currentUser.name.split(' ')[0]}</span>
        </h1>
        <p className="text-gray-400">Here is your personalized dashboard</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-dark-light rounded-2xl p-4 border border-white/10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <ZapIcon size={20} className="text-primary" />
            </div>
            <span className="text-gray-400 text-sm">Total XP</span>
          </div>
          <p className="text-2xl font-bold text-white">{formatNumber(stats.totalXpEarned)}</p>
        </div>
        <div className="bg-dark-light rounded-2xl p-4 border border-white/10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center">
              <TargetIcon size={20} className="text-secondary" />
            </div>
            <span className="text-gray-400 text-sm">Challenges</span>
          </div>
          <p className="text-2xl font-bold text-white">{stats.completedChallenges}/{stats.totalChallenges}</p>
        </div>
        <div className="bg-dark-light rounded-2xl p-4 border border-white/10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center">
              <FireIcon size={20} className="text-orange-500" />
            </div>
            <span className="text-gray-400 text-sm">Streak</span>
          </div>
          <p className="text-2xl font-bold text-white">{currentUser.streak} days</p>
        </div>
        <div className="bg-dark-light rounded-2xl p-4 border border-white/10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-yellow-500/20 flex items-center justify-center">
              <TrophyIcon size={20} className="text-yellow-500" />
            </div>
            <span className="text-gray-400 text-sm">Rank</span>
          </div>
          <p className="text-2xl font-bold text-white">#{currentUser.rank}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* AI Recommendations */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <SparklesIcon size={24} className="text-primary" />
              AI Recommendations
            </h2>
            <Link href="/recommendations" className="text-secondary text-sm hover:underline">View all</Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {recommendations.map((rec) => (
              <div key={rec.id} className="card-hover bg-dark-light rounded-2xl overflow-hidden border border-white/10">
                <div className="relative h-32">
                  <Image src={rec.image} alt={rec.title} fill className="object-cover" />
                  <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-primary text-white text-xs font-medium">
                    {rec.match}% match
                  </div>
                </div>
                <div className="p-4">
                  <span className="text-secondary text-xs font-medium">{rec.type}</span>
                  <h3 className="text-white font-semibold mt-1">{rec.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Challenges */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white">Active Challenges</h2>
            <Link href="/challenges" className="text-secondary text-sm hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {activeChallenges.map((challenge) => (
              <div key={challenge.id} className="bg-dark-light rounded-xl p-4 border border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-white font-medium text-sm">{challenge.title}</h3>
                  <span className="text-secondary text-xs">+{challenge.xp} XP</span>
                </div>
                <div className="w-full bg-dark rounded-full h-2 mb-2">
                  <div className="progress-bar h-2 rounded-full" style={{ width: `${(challenge.progress / challenge.target) * 100}%` }} />
                </div>
                <p className="text-gray-400 text-xs">{challenge.progress}/{challenge.target}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <ChartIcon size={24} className="text-secondary" />
            Recent Activity
          </h2>
        </div>
        <div className="bg-dark-light rounded-2xl border border-white/10 overflow-hidden">
          {activityHistory.map((activity, index) => (
            <div key={activity.id} className={`flex items-center justify-between p-4 ${index !== activityHistory.length - 1 ? 'border-b border-white/10' : ''}`}>
              <div>
                <p className="text-white font-medium">{activity.action}</p>
                <p className="text-gray-400 text-sm">{activity.detail}</p>
              </div>
              <div className="text-right">
                {activity.xp > 0 && <p className="text-secondary font-medium">+{activity.xp} XP</p>}
                <p className="text-gray-400 text-xs">{activity.time}</p>
              </div>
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
