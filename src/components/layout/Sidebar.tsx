'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { HomeIcon, UserIcon, TargetIcon, TrophyIcon, AwardIcon, SettingsIcon } from '../icons/Icons';
import { currentUser } from '@/data/mockData';

const navItems = [
  { href: '/', icon: HomeIcon, label: 'Dashboard' },
  { href: '/profile', icon: UserIcon, label: 'Profile' },
  { href: '/challenges', icon: TargetIcon, label: 'Challenges' },
  { href: '/leaderboard', icon: TrophyIcon, label: 'Leaderboard' },
  { href: '/achievements', icon: AwardIcon, label: 'Achievements' },
];

const Sidebar: React.FC = () => {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex fixed left-0 top-0 h-full w-64 bg-dark-light border-r border-white/10 flex-col z-40">
      {/* Logo */}
      <div className="p-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-mixed rounded-xl flex items-center justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
              <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
            </svg>
          </div>
          <span className="text-2xl font-bold gradient-text">Xperience</span>
        </Link>
      </div>

      {/* User Quick Info */}
      <div className="px-4 mb-6">
        <div className="bg-dark rounded-xl p-4 border border-white/10">
          <div className="flex items-center gap-3 mb-3">
            <div className="relative w-10 h-10 rounded-full overflow-hidden">
              <Image src={currentUser.avatar} alt={currentUser.name} fill className="object-cover" />
            </div>
            <div>
              <p className="text-white font-medium text-sm">{currentUser.name}</p>
              <p className="text-secondary text-xs">Level {currentUser.level}</p>
            </div>
          </div>
          <div className="w-full bg-dark-lighter rounded-full h-2">
            <div className="progress-bar h-2 rounded-full" style={{ width: `${(currentUser.xp / currentUser.xpToNext) * 100}%` }} />
          </div>
          <p className="text-gray-400 text-xs mt-1">{currentUser.xp} / {currentUser.xpToNext} XP</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                    isActive ? 'bg-gradient-primary text-white' : 'text-gray-400 hover:bg-dark hover:text-white'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Settings */}
      <div className="p-4 border-t border-white/10">
        <Link href="/settings" className="flex items-center gap-4 px-4 py-3 rounded-xl text-gray-400 hover:bg-dark hover:text-white transition-all">
          <SettingsIcon size={20} />
          <span className="font-medium">Settings</span>
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
