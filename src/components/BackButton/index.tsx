'use client';

import { ArrowLeftIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function BackButton() {
    const router = useRouter();
    return (
        <div
            className='bg-white dark:bg-blue-900 flex shadow-lg py-2 px-4 gap-4 w-min cursor-pointer'
            onClick={() => router.push('/')}
        >
            <ArrowLeftIcon />
            <p>Back</p>
        </div>
    );
}
