import axios from "axios";
import api from "@/services/api";
import type { GetData } from "@/types/api";
import type { GeoDataProps } from "@/types/geo-data";

export const getData = async <TReturn>(val: GetData) => {
	const { url } = val;
	const { data } = await api.get<TReturn>(url);
	return data;
};

export async function getCountryByLatLng(
	lat: string,
	lng: string,
): Promise<{ countryCode: string; countryName: string }> {
	const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=pt`;

	const res = await axios.get<GeoDataProps>(url);
	return res.data;
}
