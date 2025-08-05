import { CountriesModel } from '@/models/countriesModel';
import { RegionRepositoryType } from './types';
import data from '@/assets/data.json';

export class RegionRepository implements RegionRepositoryType {
    findAllRegion(): string[] {
        const regions = (data as CountriesModel[])
            .map(country => country.region)
            .filter(region => region);

        return [...new Set(regions)];
    }
}
