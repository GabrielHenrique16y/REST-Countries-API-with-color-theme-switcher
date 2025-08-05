import { BackButton } from '@/components/BackButton';
import { NavBar } from '@/components/NavBar';
import { countriesRepository } from '@/repositories/countries';
import Image from 'next/image';
import { notFound } from 'next/navigation';

type CountryPageProps = {
    params: Promise<{ code: string }>;
};

export default async function CountryPage({ params }: CountryPageProps) {
    const { code } = await params;
    const country = countriesRepository.findByNumericCode(code);

    if (!country) notFound();
    return (
        <>
            <NavBar />
            <main className='px-6 py-12 dark:bg-blue-950 dark:text-white min-h-screen'>
                <BackButton />
                <div className='mt-15 grid grid-cols-1 md:grid-cols-2 md:gap-12'>
                    <Image
                        src={country?.flag}
                        alt={country.name}
                        width={150}
                        height={150}
                        className='w-full h-full'
                    />

                    <div>
                        <h1 className='font-extrabold text-xl mt-8 md:text-3xl'>
                            {country.name}
                        </h1>
                        <div className='grid grid-cols-1 md:grid-cols-2'>
                            <div>
                                <div className='flex flex-col mt-5 gap-2'>
                                    <p className='font-semibold text-gray-800 dark:text-white'>
                                        Native Name:{' '}
                                        <span className='text-gray-400'>
                                            {country.nativeName}
                                        </span>
                                    </p>
                                    <p className='font-semibold text-gray-800  dark:text-white'>
                                        Population:{' '}
                                        <span className='text-gray-400'>
                                            {country.population.toLocaleString(
                                                'en',
                                            )}
                                        </span>
                                    </p>
                                    <p className='font-semibold text-gray-800  dark:text-white'>
                                        Region:{' '}
                                        <span className='text-gray-400'>
                                            {country.region}
                                        </span>
                                    </p>
                                    <p className='font-semibold text-gray-800  dark:text-white'>
                                        Sub Region:{' '}
                                        <span className='text-gray-400'>
                                            {country.subregion}
                                        </span>
                                    </p>
                                    <p className='font-semibold text-gray-800  dark:text-white'>
                                        Capital:{' '}
                                        <span className='text-gray-400'>
                                            {country.capital}
                                        </span>
                                    </p>
                                </div>
                            </div>
                            <div className='mt-14 flex flex-col gap-2'>
                                <p className='font-semibold text-gray-800  dark:text-white'>
                                    Top Level Domain:{' '}
                                    <span className='text-gray-400'>
                                        {country.topLevelDomain}
                                    </span>
                                </p>
                                <p className='font-semibold text-gray-800  dark:text-white'>
                                    Currencies:{' '}
                                    {country.currencies.map(Currency => (
                                        <span
                                            key={Currency.code}
                                            className='text-gray-400'
                                        >
                                            {Currency.name}
                                            {country.currencies.length > 1 &&
                                                `, ${' '}`}
                                        </span>
                                    ))}
                                </p>
                                <p className='font-semibold text-gray-800  dark:text-white'>
                                    Language:{' '}
                                    {country?.languages?.map(language => (
                                        <span
                                            key={language.iso639_1}
                                            className='text-gray-400'
                                        >
                                            {language.name}
                                            {country.languages.length > 1 &&
                                                `, ${' '}`}
                                        </span>
                                    ))}
                                </p>
                            </div>
                        </div>
                        <div className='flex flex-col mb-15 mt-2 md:mt-18 md:flex-row md:items-start md:justify-start'>
                            <p className='font-semibold text-gray-800 dark:text-white h-min'>
                                Border Countries:{' '}
                            </p>
                            <div className='grid grid-cols-3 gap-6 mt-3 md:flex md:flex-row md:flex-wrap'>
                                {country?.borders?.map(border => {
                                    const country =
                                        countriesRepository.findByAlphaCode3(
                                            border,
                                        );
                                    return (
                                        <div
                                            className='bg-white dark:bg-blue-900 shadow-lg px-4 py-1 flex items-center justify-center h-min md:w-max'
                                            key={country?.numericCode}
                                        >
                                            {country?.name}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}
