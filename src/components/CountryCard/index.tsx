'use client';

import { CountriesModel } from '@/models/countriesModel';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

type CountryCardProps = {
    Country: CountriesModel;
};

export function CountryCard({ Country }: CountryCardProps) {
    const router = useRouter();
    return (
        <div
            key={Country.alpha2Code}
            className='bg-white dark:bg-blue-900 dark:text-white w-full shadow-lg flex flex-col gap-4 cursor-pointer hover:scale-110 transition-transform duration-500'
            onClick={() => router.push(`/${Country.numericCode}`)}
        >
            <Image
                src={Country.flag}
                alt={Country.name}
                width={150}
                height={150}
                className='w-full shadow-lg'
            />
            <div className='p-4 flex flex-col'>
                <span className='font-extrabold text-xl mb-4'>
                    {Country.name}
                </span>
                <p className='text-md'>
                    Population:{' '}
                    <span className='text-gray-400'>
                        {Country.population.toLocaleString('en')}
                    </span>
                </p>
                <p className='text-md'>
                    Region:{' '}
                    <span className='text-gray-400'>{Country.region}</span>
                </p>
                <p className='text-md'>
                    Capital:{' '}
                    <span className='text-gray-400'>{Country.capital}</span>
                </p>
            </div>
        </div>
    );
}
