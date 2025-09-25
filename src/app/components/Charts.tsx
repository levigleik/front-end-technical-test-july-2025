"use client";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { UsersByCity } from "@/app/components/charts/UsersByCity";
import { UsersByCompany } from "@/app/components/charts/UsersByCompany";
import { UsersByWebsite } from "@/app/components/charts/UsersByWebsite";
import {
	convertUsersByCity,
	convertUsersByCompany,
	convertUsersByWebsite,
	multiplyData,
} from "@/app/functions";
import { getData } from "@/lib/functions.api";
import type { UserApiProps } from "@/types/users";

export default function Charts() {
	const { data: users } = useQuery({
		queryFn: async () => getData<UserApiProps[]>({ url: "/users" }),
		queryKey: ["get-user"],
		select: (data) => multiplyData(data, 10),
	});

	const usersByCompany = useMemo(() => convertUsersByCompany(users), [users]);
	const websiteDomains = useMemo(() => convertUsersByWebsite(users), [users]);
	const usersByCity = useMemo(() => convertUsersByCity(users), [users]);

	return (
		<div className="grid grid-cols-2 gap-4">
			{usersByCompany && <UsersByCompany chartData={usersByCompany} />}
			{usersByCompany && <UsersByWebsite chartData={websiteDomains} />}
			{usersByCity && <UsersByCity chartData={usersByCity} />}
		</div>
	);
}
