"use client";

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

const chartConfig = {
	users: {
		label: "Usuários",
		color: "var(--chart-1)",
	},
} satisfies ChartConfig;

interface ChartData {
	city: string;
	users: number;
}

export function UsersByCity({ chartData }: { chartData: ChartData[] }) {
	return (
		<Card>
			<CardHeader>
				<CardTitle>Usuários por Cidade</CardTitle>
				<CardDescription>
					Distribuição de usuários em diferentes cidades
				</CardDescription>
			</CardHeader>
			<CardContent>
				<ChartContainer config={chartConfig} className="min-h-[200px] w-full">
					<BarChart accessibilityLayer data={chartData}>
						<CartesianGrid vertical={false} />
						<XAxis
							dataKey="city"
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
