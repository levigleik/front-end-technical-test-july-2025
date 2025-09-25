"use client";

import * as React from "react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import { getUsersByCountryChartConfig } from "@/app/functions";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
} from "@/components/ui/chart";
import { Skeleton } from "@/components/ui/skeleton";

interface ChartData {
	country: string;
	users: number;
	fill: string;
}

export function UsersByCountry({
	chartData,
	loading,
}: {
	chartData?: ChartData[];
	loading: boolean;
}) {
	const chartConfig = getUsersByCountryChartConfig(chartData);

	return (
		<Card>
			<CardHeader>
				<CardTitle>Usuários por País</CardTitle>
				<CardDescription>
					Distribuição de usuários em diferentes países
				</CardDescription>
			</CardHeader>
			<CardContent>
				{loading && (
					<div className="grid grid-cols-10 gap-4">
						<Skeleton className="h-[310px] w-16 rounded-sm" />
						<Skeleton className="h-[310px] w-16 rounded-sm" />
						<Skeleton className="h-[310px] w-16 rounded-sm" />
						<Skeleton className="h-[310px] w-16 rounded-sm" />
						<Skeleton className="h-[310px] w-16 rounded-sm" />
						<Skeleton className="h-[310px] w-16 rounded-sm" />
						<Skeleton className="h-[310px] w-16 rounded-sm" />
						<Skeleton className="h-[310px] w-16 rounded-sm" />
						<Skeleton className="h-[310px] w-16 rounded-sm" />
						<Skeleton className="h-[310px] w-16 rounded-sm" />
					</div>
				)}
				{!loading && (
					<ChartContainer config={chartConfig} className="min-h-[200px] w-full">
						<BarChart accessibilityLayer data={chartData}>
							<CartesianGrid vertical={false} />
							<XAxis
								dataKey="country"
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
				)}
			</CardContent>
		</Card>
	);
}
