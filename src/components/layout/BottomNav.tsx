'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HomeIcon, UserIcon, TargetIcon, TrophyIcon, AwardIcon } from '../icons/Icons';

const navItems = [
  { href: '/', icon: HomeIcon, label: 'Home' },
  { href: '/challenges', icon: TargetIcon, label: 'Challenges' },
  { href: '/leaderboard', icon: TrophyIcon, label: 'Rank' },
  { href: '/achievements', icon: AwardIcon, label: 'Badges' },
  { href: '/profile', icon: UserIcon, label: 'Profile' },
];

const BottomNav: React.FC = () => {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass border-t border-white/10 md:hidden">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center py-2 px-3 transition-colors ${
                isActive ? 'text-primary' : 'text-gray-400'
              }`}
            >
              <Icon size={22} />
              <span className="text-xs mt-1">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
