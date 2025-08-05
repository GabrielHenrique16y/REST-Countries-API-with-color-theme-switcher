'use client';

type SelectRegionType = {
    regions: string[];
    selectedRegion: string;
    setSelectedRegion: React.Dispatch<React.SetStateAction<string>>;
};

export function SelectRegion({
    regions,
    selectedRegion,
    setSelectedRegion,
}: SelectRegionType) {
    return (
        <select
            name='region'
            id='region'
            value={selectedRegion}
            onChange={e => setSelectedRegion(e.target.value)}
            className='bg-white text-grey-400 dark:bg-blue-900 dark:text-white px-5 py-2 shadow-lg text-sm w-1/2 md:w-64 h-12'
        >
            <option value=''>All</option>
            {regions.map(region => (
                <option key={region} value={region}>
                    {region}
                </option>
            ))}
        </select>
    );
}
