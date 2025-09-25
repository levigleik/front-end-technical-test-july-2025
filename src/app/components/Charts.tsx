"use client";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo } from "react";
import { UsersByCity } from "@/app/components/charts/UsersByCity";
import { UsersByCompany } from "@/app/components/charts/UsersByCompany";
import { UsersByCountry } from "@/app/components/charts/UsersByCountry";
import { UsersByWebsite } from "@/app/components/charts/UsersByWebsite";
import {
	convertUsersByCity,
	convertUsersByCompany,
	// convertUsersByCountry,
	convertUsersByWebsite,
	multiplyData,
} from "@/app/functions";
import { Skeleton } from "@/components/ui/skeleton";
import { getCountryByLatLng, getData } from "@/lib/functions.api";
import type { UserApiProps } from "@/types/users";

export default function Charts() {
	const { data: users } = useQuery({
		queryFn: async () => getData<UserApiProps[]>({ url: "/users" }),
		queryKey: ["get-user"],
		select: (data) => multiplyData(data, 1),
	});

	const usersByCompany = useMemo(() => convertUsersByCompany(users), [users]);
	const websiteDomains = useMemo(() => convertUsersByWebsite(users), [users]);
	const usersByCity = useMemo(() => convertUsersByCity(users), [users]);

	// const userIds = useMemo(() => {
	// 	return users?.map((user) => user.id).sort();
	// }, [users]);
	//
	// const { data: usesByCountry, isLoading: loadingUsersByCountry } = useQuery({
	// 	queryFn: async () => convertUsersByCountry(users),
	// 	queryKey: ["get-geo-data", userIds],
	// 	enabled: !!userIds && userIds.length > 0,
	// });

	// useEffect(() => {
	// 	console.log("usersByCountry", usesByCountry);
	// }, [usesByCountry]);

	return (
		<div className="grid grid-cols-2 gap-4">
			{usersByCompany && <UsersByCompany chartData={usersByCompany} />}
			{usersByCompany && <UsersByWebsite chartData={websiteDomains} />}
			{usersByCity && <UsersByCity chartData={usersByCity} />}

			{/*<UsersByCountry*/}
			{/*	chartData={usesByCountry}*/}
			{/*	loading={loadingUsersByCountry}*/}
			{/*/>*/}
		</div>
	);
}
