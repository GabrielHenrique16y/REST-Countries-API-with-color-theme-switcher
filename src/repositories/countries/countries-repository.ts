import { CountriesModel } from '@/models/countriesModel';
import { CountriesRepositoryType } from './types';
import data from '@/assets/data.json';

export class CountriesRepository implements CountriesRepositoryType {
    findAllCountries(region: string, search: string): CountriesModel[] {
        return (data as CountriesModel[]).filter(country => {
            const matchesRegion = region === '' || country.region === region;
            const matchesSearch =
                search === '' ||
                country.name.toLowerCase().includes(search.toLowerCase());
            return matchesRegion && matchesSearch;
        });
    }

    findByNumericCode(numericCode: string): CountriesModel | undefined {
        return (data as CountriesModel[]).find(
            country => country.numericCode === numericCode,
        );
    }

    findByAlphaCode3(alphaCode: string): CountriesModel | undefined {
        return (data as CountriesModel[]).find(
            country => country.alpha3Code === alphaCode,
        );
    }
}
