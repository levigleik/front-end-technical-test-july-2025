import type { ChartConfig } from "@/components/ui/chart";
import { getCountryByLatLng } from "@/lib/functions.api";
import type { UserApiProps } from "@/types/users";

interface UsersByCompanyProps {
	company: string;
	users: number;
}

/**
 * Converte o array de usuários em dados para o gráfico de barras por empresa.
 * @param users - O array de objetos de usuário.
 * @returns Um array com { company, users }
 */
export function convertUsersByCompany(
	users?: UserApiProps[],
): UsersByCompanyProps[] {
	if (!users) return [];
	const companyCounts: Record<string, number> = {};

	users?.forEach((user) => {
		const companyName = user.company?.name;
		if (!companyName) return;
		if (companyCounts[companyName]) {
			companyCounts[companyName] += 1;
		} else {
			companyCounts[companyName] = 1;
		}
	});

	return Object.keys(companyCounts).map((company) => ({
		company,
		users: companyCounts[company],
	}));
}

/**
 * Converte o array de usuários em dados para o gráfico de pizza por domínio de site.
 * @param {Array<Object>} users - O array de objetos de usuário.
 * @returns {Array<Object>} Um array com { domain, users, fill }
 */
export function convertUsersByWebsite(users?: UserApiProps[]) {
	if (!users) return [];
	const domainCounts: Record<string, number> = {};
	const fillNamesByDomain: Record<string, string> = {};

	users?.forEach((user) => {
		const website = user.website;
		if (!website) return;
		const domain = `${website?.split(".").pop()}`;
		fillNamesByDomain[domain] = `var(--color-${domain})`;

		if (domainCounts[domain]) {
			domainCounts[domain] += 1;
		} else {
			domainCounts[domain] = 1;
		}
	});
	return Object.keys(domainCounts).map((domain) => ({
		domain,
		users: domainCounts[domain],
		fill: fillNamesByDomain[domain],
	}));
}

/**
 * Converte o array de usuários em dados para o gráfico de área por cidade.
 * @param {Array<Object>} users - O array de objetos de usuário.
 * @returns {Array<Object>} Um array com { city, users }
 */
export function convertUsersByCity(users?: UserApiProps[]) {
	if (!users) return [];
	const cityCounts: Record<string, number> = {};

	users.forEach((user) => {
		const cityName = user.address?.city;
		if (!cityName) return;
		if (cityCounts[cityName]) {
			cityCounts[cityName] += 1;
		} else {
			cityCounts[cityName] = 1;
		}
	});

	return Object.keys(cityCounts).map((city) => ({
		city,
		users: cityCounts[city],
	}));
}

// export async function convertUsersByCountry(users?: UserApiProps[]) {
// 	if (!users) return [];
// 	const countryCounts: Record<string, number> = {};
// 	const fillNamesByCountry: Record<string, string> = {};
// 	const usersWithCountry = await Promise.all(
// 		users.map(async (user) => {
// 			if (!user.address) return;
// 			const {
// 				geo: { lat, lng },
// 			} = user.address;
// 			let countryName = "";
// 			let countryCode = "";
// 			if (lat && lng) {
// 				const data = await getCountryByLatLng(lat, lng);
// 				countryName = data.countryName;
// 				countryCode = data.countryCode;
// 			}
// 			return {
// 				...user,
// 				address: { ...user.address, countryName, countryCode },
// 			};
// 		}),
// 	);
// 	usersWithCountry.forEach((user) => {
// 		const countryName = user?.address?.countryName;
// 		const countryCode = user?.address?.countryCode;
// 		if (!countryName) return;
// 		if (!countryCode) return;
// 		fillNamesByCountry[countryCode] = `var(--color-${countryCode})`;
// 		if (countryCounts[countryCode]) {
// 			countryCounts[countryCode] += 1;
// 		} else {
// 			countryCounts[countryCode] = 1;
// 		}
// 	});
// 	return Object.keys(countryCounts).map((country) => ({
// 		country,
// 		users: countryCounts[country],
// 		fill: fillNamesByCountry[country],
// 	}));
// }

export function getUsersByWebsiteChartConfig(
	chartData?: { domain: string; users: number; fill: string }[],
) {
	if (!chartData) return {};
	const chartConfig: ChartConfig = {};
	chartData?.forEach((item, index) => {
		chartConfig[item.domain] = {
			label: `.${item.domain}`,
			color: `var(--chart-${(index % 10) + 1})`,
		};
	});
	return chartConfig;
}

export function getUsersByCountryChartConfig(
	chartData?: { country: string; users: number; fill: string }[],
) {
	if (!chartData) return {};
	const chartConfig: ChartConfig = {};
	chartData?.forEach((item, index) => {
		chartConfig[item.country] = {
			label: `.${item.country}`,
			color: `var(--chart-${(index % 10) + 1})`,
		};
	});
	return chartConfig;
}

export function multiplyData(data: UserApiProps[], quantity: number) {
	const newData: UserApiProps[] = data;
	const maxId = data.map((item) => item.id).reduce((a, b) => Math.max(a, b));
	for (let i = 0; i < quantity; i++) {
		newData.push({
			...data[Math.floor(Math.random() * data.length)],
			id: maxId + 1 + i,
		});
	}
	return newData;
}
