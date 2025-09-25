"use client";

import { useEffect } from "react";
import { LabelList, Pie, PieChart, Tooltip } from "recharts";
import { getUsersByWebsiteChartConfig } from "@/app/functions";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";

interface ChartProps {
	chartData: {
		domain: string;
		users: number;
		fill: string;
	}[];
}

export function UsersByWebsite({ chartData }: ChartProps) {
	const chartConfig = getUsersByWebsiteChartConfig(chartData);

	useEffect(() => {
		console.log("chartConfig", chartConfig);
	}, [chartConfig]);

	return (
		<Card className="flex flex-col">
			<CardHeader className="items-center pb-0">
				<CardTitle>Domínios de Website dos Usuários</CardTitle>
				<CardDescription>Proporção de usuários por domínio</CardDescription>
			</CardHeader>
			<CardContent className="flex-1 pb-0">
				<ChartContainer
					config={chartConfig}
					className="mx-auto aspect-square h-[300px]"
				>
					<PieChart>
						<Tooltip content={<ChartTooltipContent />} />
						<Pie data={chartData} dataKey="users" strokeWidth={5}>
							<LabelList
								dataKey="domain"
								className="fill-background"
								stroke="none"
								fontSize={12}
								formatter={(value: keyof typeof chartConfig) =>
									chartConfig?.[value]?.label
								}
							/>
						</Pie>
					</PieChart>
				</ChartContainer>
			</CardContent>
		</Card>
	);
}
