'use client';

import { useState } from 'react';
import { TargetIcon, CheckIcon, ZapIcon } from '@/components/icons/Icons';
import { challenges } from '@/data/mockData';

const categories = ['All', 'Daily', 'Exploration', 'Social', 'Learning', 'Engagement', 'Profile'];

export default function ChallengesPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredChallenges = activeCategory === 'All'
    ? challenges
    : challenges.filter(c => c.category === activeCategory);

  const completedCount = challenges.filter(c => c.completed).length;

  return (
    <div className="min-h-screen bg-dark p-4 md:p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold gradient-text mb-2">Challenges</h1>
        <p className="text-gray-400">Complete challenges to earn XP and level up</p>
      </div>

      {/* Progress Summary */}
      <div className="bg-dark-light rounded-2xl p-6 border border-white/10 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
              <TargetIcon size={24} className="text-primary" />
            </div>
            <div>
              <p className="text-white font-semibold">Overall Progress</p>
              <p className="text-gray-400 text-sm">{completedCount} of {challenges.length} completed</p>
            </div>
          </div>
          <p className="text-3xl font-bold gradient-text">{Math.round((completedCount / challenges.length) * 100)}%</p>
        </div>
        <div className="w-full bg-dark rounded-full h-3">
          <div className="progress-bar h-3 rounded-full" style={{ width: `${(completedCount / challenges.length) * 100}%` }} />
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              activeCategory === category
                ? 'bg-gradient-primary text-white'
                : 'bg-dark-light text-gray-400 hover:text-white'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Challenges List */}
      <div className="space-y-4">
        {filteredChallenges.map((challenge) => (
          <div key={challenge.id} className={`bg-dark-light rounded-2xl p-5 border ${challenge.completed ? 'border-green-500/50' : 'border-white/10'}`}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-white font-semibold">{challenge.title}</h3>
                  {challenge.completed && (
                    <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-500/20 text-green-500 text-xs">
                      <CheckIcon size={12} /> Completed
                    </span>
                  )}
                </div>
                <p className="text-gray-400 text-sm">{challenge.description}</p>
              </div>
              <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-secondary/20 text-secondary font-medium text-sm">
                <ZapIcon size={14} />
                +{challenge.xp} XP
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="w-full bg-dark rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${challenge.completed ? 'bg-green-500' : 'progress-bar'}`}
                    style={{ width: `${(challenge.progress / challenge.target) * 100}%` }}
                  />
                </div>
              </div>
              <span className="text-gray-400 text-sm whitespace-nowrap">
                {challenge.progress}/{challenge.target}
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs px-2 py-1 rounded-full bg-dark text-gray-400">{challenge.category}</span>
              {!challenge.completed && (
                <button className="text-secondary text-sm font-medium hover:underline">View Details</button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer className="mt-12 pt-8 border-t border-white/10 text-center">
        <p className="text-gray-400 text-sm">&copy; 2026 Xperience. All rights reserved.</p>
      </footer>
    </div>
  );
}
