'use client';

import { CountryCard } from '@/components/CountryCard';
import { NavBar } from '@/components/NavBar';
import { SelectRegion } from '@/components/SelectRegion';
import { countriesRepository } from '@/repositories/countries';
import { regionsRepository } from '@/repositories/regions';
import { Search } from 'lucide-react';
import { useState } from 'react';

export default function Home() {
    const [selectedRegion, setSelectedRegion] = useState('');
    const [searchCountry, setsearchCountry] = useState('');
    const countries = countriesRepository.findAllCountries(
        selectedRegion,
        searchCountry,
    );
    const regions = regionsRepository.findAllRegion();

    return (
        <>
            <NavBar />
            <main className='p-6 gap-6 flex flex-col dark:bg-blue-950 bg-grey-50 min-h-screen'>
                <div className='flex flex-col md:flex-row md:justify-between gap-8 md:gap-0'>
                    <div className='bg-white dark:bg-blue-900 dark:text-white flex items-center gap-4 px-5 shadow-lg py-2 md:w-1/3'>
                        <Search className='text-grey-400 dark:text-white' />
                        <input
                            type='text'
                            name='country'
                            placeholder='Search for a country...'
                            className='outline-0 h-12 p-3 w-full text-grey-400 dark:text-white'
                            value={searchCountry}
                            onChange={e => setsearchCountry(e.target.value)}
                        />
                    </div>
                    <SelectRegion
                        regions={regions}
                        selectedRegion={selectedRegion}
                        setSelectedRegion={setSelectedRegion}
                    />
                </div>
                <div className='grid grid-cols-1 gap-6 md:grid-cols-4 md:gap-12'>
                    {countries.map(country => (
                        <CountryCard
                            key={country.alpha2Code}
                            Country={country}
                        />
                    ))}
                </div>
            </main>
        </>
    );
}
