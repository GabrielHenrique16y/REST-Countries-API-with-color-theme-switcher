import { CountriesModel } from '@/models/countriesModel';

export type CountriesRepositoryType = {
    findAllCountries(region: string, search: string): CountriesModel[];
};
