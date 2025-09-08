"use client";

import * as React from "react";
import {
  PolarAngleAxis,
  PolarGrid,
  RadialBar,
  RadialBarChart as RechartsRadialBarChart,
} from "recharts";

import {
  ChartConfig,
  ChartContainer,
  type ChartContainerProps,
} from "@/components/ui/chart";
import { cn } from "@/lib/utils";

const RadialChart = React.forwardRef<
  HTMLDivElement,
  {
    percentage: number;
    className?: string;
    chartConfig: ChartConfig;
  } & Omit<ChartContainerProps, "config">
>(({ percentage, chartConfig, className, ...props }, ref) => {
  const chartData = [{ name: "value", value: percentage, fill: "var(--color-value)" }];

  return (
    <ChartContainer
      ref={ref}
      config={chartConfig}
      className={cn("w-full h-full flex items-center justify-center", className)}
      {...props}
    >
      <RechartsRadialBarChart
        data={chartData}
        startAngle={90}
        endAngle={-270}
        innerRadius="70%"
        outerRadius="100%"
        barSize={20}
        cy="50%"
      >
        <PolarGrid
          gridType="circle"
          radialLines={false}
          stroke="none"
          className="fill-muted"
        />
        <RadialBar dataKey="value" background cornerRadius={10} />
        <PolarAngleAxis type="number" domain={[0, 100]} dataKey="name" tick={false} />
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="middle"
          className="fill-foreground text-3xl font-bold"
        >
          {percentage.toFixed(0)}%
        </text>
      </RechartsRadialBarChart>
    </ChartContainer>
  );
});
RadialChart.displayName = "RadialChart";

export { RadialChart };
