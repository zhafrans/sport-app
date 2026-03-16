'use client';

import { useState } from 'react';

export default function Navbar() {
    const [activeLink, setActiveLink] = useState('Matches');

    const navItems = [
        { name: 'Matches', href: '#' },
        { name: 'Upcoming', href: '#' },
        { name: 'Results', href: '#' },
        { name: 'Standings', href: '#' }
    ];

    return (
        <nav aria-label="Global" className="hidden md:block">
            <ul className="flex items-center gap-6 text-sm">
                {navItems.map((item) => (
                    <li key={item.name}>
                        <a
                            className={`pb-5 text-sm font-medium transition ${
                                activeLink === item.name
                                    ? 'border-b-2 border-lime-500 text-gray-900 dark:border-lime-400 dark:text-white'
                                    : 'text-gray-500 hover:text-gray-500/75 dark:text-white dark:hover:text-white/75'
                            }`}
                            href={item.href}
                            onClick={() => setActiveLink(item.name)}
                        >
                            {item.name}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}


