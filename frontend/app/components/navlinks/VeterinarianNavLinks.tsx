import Link from 'next/link';
import React from 'react';

interface NavLinksProps {
  activePath: string;
}

export const VeterinarianNavLinks: React.FC<NavLinksProps> = ({ activePath }) => {
  const links = [
    { href: '/veterinarian/dashboard/profile', label: 'Profile' },
    { href: '/veterinarian/dashboard/reports', label: 'Reports' },
    { href: '/veterinarian/dashboard/find-work', label: 'Find Work' },
    { href: '/veterinarian/dashboard/saved-jobs', label: 'Saved Jobs' },
    { href: '/veterinarian/dashboard/notifications', label: 'Notifications' },
    { href: '/veterinarian/dashboard/calendar', label: 'Calendar' },
  ];

  return (
    <>
      {links.map(link => (
        <Link
          key={link.href}
          href={link.href}
          className={`${
            activePath.startsWith(link.href)
              ? 'text-green-300 font-bold'
              : 'text-white'
          } hover:text-green-200 px-3 py-2 rounded-md text-sm font-medium`}
        >
          {link.label}
        </Link>
      ))}
    </>
  );
};
