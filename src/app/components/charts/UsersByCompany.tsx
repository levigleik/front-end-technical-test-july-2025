"use client";

import { useQuery } from "@tanstack/react-query";
import * as React from "react";
import {
	Bar,
	BarChart,
	CartesianGrid,
	Label,
	PolarGrid,
	PolarRadiusAxis,
	RadialBar,
	RadialBarChart,
	XAxis,
} from "recharts";
import { convertUsersByCountry } from "@/app/functions";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
} from "@/components/ui/chart";
import { Skeleton } from "@/components/ui/skeleton";
import { getData } from "@/lib/functions.api";
import type { UserApiProps } from "@/types/users";

const chartConfig = {
	users: {
		label: "Usuários",
		color: "var(--chart-1)",
	},
} satisfies ChartConfig;

interface ChartData {
	company: string;
	users: number;
}

export function UsersByCompany({ chartData }: { chartData: ChartData[] }) {
	return (
		<Card>
			<CardHeader className="items-center pb-0">
				<CardTitle>Usuários por Empresa</CardTitle>
				<CardDescription>
					Distribuição de usuários em cada empresa
				</CardDescription>
			</CardHeader>
			<CardContent className="flex-1 pb-0">
				<ChartContainer config={chartConfig} className="min-h-[200px] w-full">
					<BarChart accessibilityLayer data={chartData}>
						<CartesianGrid vertical={false} />
						<XAxis
							dataKey="company"
							tickLine={false}
							tickMargin={10}
							axisLine={false}
							angle={-45}
							textAnchor="end"
							height={80}
						/>
						<ChartTooltip
							cursor={false}
							content={<ChartTooltipContent hideLabel />}
						/>
						<Bar dataKey="users" fill="var(--color-users)" radius={8} />
					</BarChart>
				</ChartContainer>
			</CardContent>
		</Card>
	);
}
