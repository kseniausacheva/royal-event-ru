export interface CompanyOffice {
  id: 'cairo' | 'sharm';
  name: { ru: string; en: string };
  streetAddress: string;
  addressLocality: string;
  postalCode: string;
  addressRegion?: string;
  addressCountry: 'EG';
  countryName: 'Egypt';
  displayLines: string[];
}

/** Confirmed company offices. Keep the supplied English postal addresses intact. */
export const companyOffices: CompanyOffice[] = [
  {
    id: 'sharm',
    name: { ru: 'Шарм-эль-Шейх', en: 'Sharm El Sheikh' },
    streetAddress: 'Genena City Mall, office 3090',
    addressLocality: 'Sharm El Sheikh',
    postalCode: '19090',
    addressCountry: 'EG',
    countryName: 'Egypt',
    displayLines: ['Genena City Mall, office 3090', 'Sharm El Sheikh, 19090', 'Egypt'],
  },
  {
    id: 'cairo',
    name: { ru: 'Каир', en: 'Cairo' },
    streetAddress: 'Apartment 24, Building 11, Group 74, Phase 7, New Madinaty',
    addressLocality: 'New Cairo',
    postalCode: '0000',
    addressCountry: 'EG',
    countryName: 'Egypt',
    displayLines: [
      'Apartment 24, Building 11, Group 74, Phase 7, New Madinaty',
      'New Cairo, 0000',
      'Egypt',
    ],
  },
];
