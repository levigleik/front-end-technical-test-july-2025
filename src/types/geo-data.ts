export interface GeoDataProps {
	latitude: number;
	lookupSource: string;
	longitude: number;
	localityLanguageRequested: string;
	continent: string;
	continentCode: string;
	countryName: string;
	countryCode: string;
	principalSubdivision: string;
	principalSubdivisionCode: string;
	city: string;
	locality: string;
	postcode: string;
	plusCode: string;
	fips: Fips;
	localityInfo: LocalityInfo;
}

export interface Fips {
	state: string;
	county: string;
	countySubdivision: string;
	place: string;
}

export interface LocalityInfo {
	administrative: Administrative[];
	informative: Informative[];
}

export interface Administrative {
	name: string;
	description: string;
	isoName?: string;
	order: number;
	adminLevel: number;
	isoCode?: string;
	wikidataId: string;
	geonameId: number;
}

export interface Informative {
	name: string;
	description: string;
	isoName?: string;
	order: number;
	isoCode?: string;
	wikidataId?: string;
	geonameId?: number;
}
