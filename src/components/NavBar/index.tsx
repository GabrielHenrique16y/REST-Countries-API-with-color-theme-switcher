'use client'

import { MoonIcon, SunIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

export function NavBar() {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const root = document.documentElement;
        const savedTheme = localStorage.getItem('theme');

        if (
            savedTheme === 'dark' ||
            (!savedTheme &&
                window.matchMedia('(prefers-color-scheme: dark)').matches)
        ) {
            root.classList.add('dark');
            setIsDark(true);
        } else {
            root.classList.remove('dark');
            setIsDark(false);
        }
    }, []);

    const toggleTheme = () => {
        const root = document.documentElement;
        if (isDark) {
            root.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        } else {
            root.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        }
        setIsDark(!isDark);
    };
    return (
        <nav className='bg-grey-white dark:bg-blue-900 shadow-lg h-16 w-full flex items-center justify-between p-2 md:px-12'>
            <h1 className='font-extrabold md:text-xl dark:text-white'>
                Where in the world?
            </h1>

            {!!isDark ? (
                <p
                    className='flex gap-3 cursor-pointer dark:text-white'
                    onClick={() => toggleTheme()}
                >
                    <MoonIcon />
                    Dark Mode
                </p>
            ) : (
                <p
                    className='flex gap-3 cursor-pointer dark:text-white'
                    onClick={() => toggleTheme()}
                >
                    <SunIcon />
                    Light Mode
                </p>
            )}
        </nav>
    );
}
