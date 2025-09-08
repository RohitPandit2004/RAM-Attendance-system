"use client"

import * as React from "react"
import {
  Bar,
  BarChart as RechartsBarChart,
  CartesianGrid,
  Label,
  LabelList,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart as RechartsRadialBarChart,
  Rectangle,
  XAxis,
  YAxis,
} from "recharts"

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartContainerProps,
} from "@/components/ui/chart"
import { cn } from "@/lib/utils"

const BarChart = React.forwardRef<
  HTMLDivElement,
  {
    data: any[]
    layout?: "horizontal" | "vertical"
    stacked?: boolean
    stackOffset?: "none" | "expand" | "wiggle" | "silhouette"
    className?: string
    chartConfig: ChartConfig
  } & Omit<ChartContainerProps, "config"> &
    Omit<
      React.ComponentProps<typeof RechartsBarChart>,
      "data" | "layout" | "className"
    >
>(
  (
    {
      data,
      layout = "horizontal",
      stacked = false,
      stackOffset,
      chartConfig,
      className,
      ...props
    },
    ref
  ) => {
    const { ...containerProps } = props
    const dataKeys = Object.keys(data[0] || {}).filter(
      (key) => key !== "name"
    )

    return (
      <ChartContainer
        ref={ref}
        config={chartConfig}
        className={cn("min-h-[200px] w-full", className)}
        {...containerProps}
      >
        <RechartsBarChart
          accessibilityLayer
          data={data}
          layout={layout}
          {...props}
        >
          <CartesianGrid
            vertical={layout === "horizontal"}
            horizontal={layout === "vertical"}
          />
          {layout === "horizontal" ? (
            <>
              <YAxis
                dataKey="name"
                type="category"
                tickLine={false}
                axisLine={false}
              />
              <XAxis type="number" hide />
            </>
          ) : (
            <>
              <XAxis dataKey="name" type="category" />
              <YAxis type="number" />
            </>
          )}

          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent indicator="dot" />}
          />
          {dataKeys.map((key) => (
            <Bar
              key={key}
              dataKey={key}
              fill={`var(--color-${key})`}
              stackId={stacked ? "a" : undefined}
            >
              {stacked && (
                <LabelList
                  position={layout === "horizontal" ? "insideRight" : "top"}
                  offset={8}
                  className="fill-foreground"
                  fontSize={12}
                />
              )}
            </Bar>
          ))}
        </RechartsBarChart>
      </ChartContainer>
    )
  }
)
BarChart.displayName = "BarChart"

export { BarChart }
