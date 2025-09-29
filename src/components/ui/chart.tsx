"use client"

import * as React from "react"
import * as RechartsPrimitive from "recharts"

// Define Recharts-related types locally to bypass import issues
type ValueType = number | string | Array<number | string>;
type NameType = number | string;
type DataKey<T extends object = any> = keyof T | ((item: T) => any);

interface Payload<V extends ValueType, N extends NameType> {
  value?: V;
  name?: N;
  unit?: string;
  color?: string;
  dataKey?: DataKey;
  payload?: any; // Original data object
  [key: string]: any;
}

import { cn } from "@/lib/utils"

// Format: { THEME_NAME: { color: COLORS } }
const CHART_COLORS = {
  light: {
    chart1: "hsl(var(--chart-1))",
    chart2: "hsl(var(--chart-2))",
    chart3: "hsl(var(--chart-3))",
    chart4: "hsl(var(--chart-4))",
    chart5: "hsl(var(--chart-5))",
  },
  dark: {
    chart1: "hsl(var(--chart-1))",
    chart2: "hsl(var(--chart-2))",
    chart3: "hsl(var(--chart-3))",
    chart4: "hsl(var(--chart-4))",
    chart5: "hsl(var(--chart-5))",
  },
}

type ChartConfig = {
  [k: string]: {
    label?: string
    color?: string
    icon?: React.ComponentType<{ className?: string }>
    active?: boolean
  }
}

type ChartContextProps = {
  config: ChartConfig
  chartConfig: ChartConfig // Keep for backward compatibility if needed, or remove if not
  setChartConfig: React.Dispatch<React.SetStateAction<ChartConfig>>
  active: boolean | undefined
  setActive: React.Dispatch<React.SetStateAction<boolean | undefined>>
  payload: Payload<ValueType, NameType>[] | undefined
  setPayload: React.Dispatch<React.SetStateAction<Payload<ValueType, NameType>[] | undefined>>
}

const ChartContext = React.createContext<ChartContextProps | undefined>(undefined)

function useChart() {
  const context = React.useContext(ChartContext)
  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />")
  }
  return context
}

const ChartContainer = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<typeof RechartsPrimitive.ResponsiveContainer> & {
    config: ChartConfig
    className?: string
  }
>(({ config, className, children, ...props }, ref) => {
  const [chartConfig, setChartConfig] = React.useState(config)
  const [active, setActive] = React.useState<boolean | undefined>(undefined)
  const [payload, setPayload] = React.useState<Payload<ValueType, NameType>[] | undefined>(undefined)

  const chart = React.useMemo(
    () => (
      <RechartsPrimitive.ResponsiveContainer {...props}>
        {children}
      </RechartsPrimitive.ResponsiveContainer>
    ),
    [children, props]
  )

  return (
    <ChartContext.Provider
      value={{
        config,
        chartConfig,
        setChartConfig,
        active,
        setActive,
        payload,
        setPayload,
      }}
    >
      <div
        ref={ref}
        className={cn("h-[400px] w-full", className)}
      >
        {chart}
      </div>
    </ChartContext.Provider>
  )
})
ChartContainer.displayName = "ChartContainer"

const ChartTooltip = React.forwardRef<
  HTMLDivElement,
  RechartsPrimitive.TooltipProps<ValueType, NameType> &
    React.ComponentPropsWithoutRef<"div"> & {
      hideIndicator?: boolean
      hideContent?: boolean
      valueFormatter?: (
        value: ValueType,
        name: NameType,
        item: Payload<ValueType, NameType>,
        index: number
      ) => React.ReactNode
      nameFormatter?: (name: NameType, item: Payload<ValueType, NameType>, index: number) => React.ReactNode
    }
>(
  (
    {
      className,
      content,
      hideIndicator = false,
      hideContent = false,
      valueFormatter,
      nameFormatter,
      ...props
    },
    ref
  ) => {
    const { active, payload, chartConfig } = useChart()

    if (!active || !payload?.length || hideContent) return null

    const contentElement = React.createElement(
      ChartTooltipContent,
      {
        payload: payload.filter((item: Payload<ValueType, NameType>) => item.dataKey && item.color),
        valueFormatter,
        nameFormatter,
        chartConfig,
      } as ChartTooltipContentProps,
      content
    )

    return (
      <div
        ref={ref}
        className={cn(
          "chart-tooltip pointer-events-none relative z-50 flex min-w-[120px] flex-col items-center justify-center rounded-md border border-border bg-popover px-2.5 py-1.5 text-sm text-popover-foreground shadow-md",
          className
        )}
        {...props}
      >
        {!hideIndicator && (
          <div className="absolute left-x top-1/2 -translate-y-1/2 -translate-x-9 h-2 w-2 rotate-45 bg-background" />
        )}
        {contentElement}
      </div>
    )
  }
)
ChartTooltip.displayName = "ChartTooltip"

type ChartTooltipContentProps = {
  payload: Payload<ValueType, NameType>[]
  nameKey?: DataKey<any>
  valueFormatter?: (
    value: ValueType,
    name: NameType,
    item: Payload<ValueType, NameType>,
    index: number
  ) => React.ReactNode
  nameFormatter?: (name: NameType, item: Payload<ValueType, NameType>, index: number) => React.ReactNode
  chartConfig: ChartConfig
}

const ChartTooltipContent = React.forwardRef<
  HTMLDivElement,
  ChartTooltipContentProps
>(({ payload, nameKey, valueFormatter, nameFormatter, chartConfig }, ref) => {
  return (
    <div ref={ref} className="grid gap-1.5">
      {payload.map((item: Payload<ValueType, NameType>, index: number) => {
        const resolvedNameKey = nameKey ? String(nameKey) : '';
        const resolvedItemName = item.name !== undefined && item.name !== null ? String(item.name) : '';
        const resolvedItemDataKey = item.dataKey ? String(item.dataKey) : '';

        const key = `${resolvedNameKey || resolvedItemName || resolvedItemDataKey || "value"}`;
        
        const name = nameFormatter && item.name !== undefined ? nameFormatter(item.name, item, index) : item.name;
        const value = valueFormatter && item.value !== undefined
          ? valueFormatter(item.value, item.name as NameType, item, index)
          : item.value;

        if (item.dataKey && item.color) {
          return (
            <div
              key={key}
              className={cn(
                "flex items-center gap-2 [&>svg]:h-3 [&>svg]:w-3 [&>svg]:text-muted-foreground"
              )}
            >
              <span
                className="h-3 w-3 shrink-0 rounded-full"
                style={{
                  backgroundColor: item.color,
                }}
              />
              {chartConfig?.[item.dataKey as keyof typeof chartConfig]?.label || name}:{" "}
              <span className="font-semibold">{value}</span>
            </div>
          )
        }
      })}
    </div>
  )
})
ChartTooltipContent.displayName = "ChartTooltipContent"

const ChartLegend = React.forwardRef<
  HTMLDivElement,
  RechartsPrimitive.LegendProps & {
    nameKey?: DataKey<any>
  }
>(({ className, nameKey, payload, wrapperStyle, ...props }, ref) => {
  const { config: chartConfig, setChartConfig } = useChart()

  const customPayload = React.useMemo(() => {
    if (payload) {
      return payload.map((item) => {
        if (item.dataKey && chartConfig[item.dataKey as keyof typeof chartConfig]?.icon) {
          return {
            ...item,
            icon: chartConfig[item.dataKey as keyof typeof chartConfig].icon,
          }
        }
        return item
      })
    }
    return []
  }, [payload, chartConfig])

  // Destructure `ref` from props to ensure it's not passed to RechartsPrimitive.Legend
  const { ref: _, ...restProps } = props;

  return (
    <div ref={ref} className={cn("flex flex-wrap items-center justify-center gap-2", className)}>
      <RechartsPrimitive.Legend
        {...restProps} // Use restProps here
        wrapperStyle={{ ...wrapperStyle, outline: "none" }}
        content={({ payload: currentPayload }) => {
          if (!currentPayload || currentPayload.length === 0) return null

          return (
            <ul
              className={cn(
                "flex flex-wrap items-center justify-center gap-2",
                className
              )}
            >
              {currentPayload.map((item: Payload<ValueType, NameType>, index: number) => {
                const resolvedNameKey = nameKey ? String(nameKey) : '';
                const resolvedItemName = item.name !== undefined && item.name !== null ? String(item.name) : '';
                const resolvedItemDataKey = item.dataKey ? String(item.dataKey) : '';

                const key = `${resolvedNameKey || resolvedItemName || resolvedItemDataKey || "value"}`;

                return (
                  <li
                    key={key}
                    onClick={() => {
                      if (item.dataKey) {
                        const currentItemConfig = chartConfig[item.dataKey as keyof typeof chartConfig];
                        setChartConfig((prev) => ({
                          ...prev,
                          [item.dataKey as keyof typeof chartConfig]: {
                            ...currentItemConfig,
                            active: !currentItemConfig?.active,
                          },
                        }));
                      }
                    }}
                    className={cn(
                      "flex items-center gap-1.5",
                      chartConfig[item.dataKey as keyof typeof chartConfig]?.active === false ? "cursor-not-allowed opacity-30" : "cursor-pointer"
                    )}
                  >
                    {item.icon ? (
                      React.createElement(item.icon as React.ComponentType<{ className?: string }>, {
                        className: cn("h-3 w-3", item.color),
                      })
                    ) : (
                      <span
                        className="h-3 w-3 shrink-0 rounded-full"
                        style={{
                          backgroundColor: item.color,
                        }}
                      />
                    )}
                    {item.value}
                  </li>
                )
              })}
            </ul>
          )
        }}
      />
    </div>
  )
})
ChartLegend.displayName = "ChartLegend"

const ChartStyle = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<typeof ChartContainer> & {
    theme?: keyof typeof CHART_COLORS
  }
>(({ className, children, theme }, ref) => {
  const { config } = useChart()

  const colorConfig = theme ? CHART_COLORS[theme] : null

  const hasColors = React.useMemo(
    () => Object.values(config).filter((item) => item.color).length > 0,
    [config]
  )

  if (!hasColors) {
    console.warn(
      "Chart is using generic colors. Please add a color to each item in `chartConfig`."
    )
  }

  return (
    <div
      ref={ref}
      className={cn(
        "flex flex-col items-center gap-2",
        "chart-style-custom-colors"
      )}
      style={
        {
          "--theme-chart-1": colorConfig?.chart1 || config.chart1?.color || "var(--chart-1)",
          "--theme-chart-2": colorConfig?.chart2 || config.chart2?.color || "var(--chart-2)",
          "--theme-chart-3": colorConfig?.chart3 || config.chart3?.color || "var(--chart-3)",
          "--theme-chart-4": colorConfig?.chart4 || config.chart4?.color || "var(--chart-4)",
          "--theme-chart-5": colorConfig?.chart5 || config.chart5?.color || "var(--chart-5)",
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  )
})
ChartStyle.displayName = "ChartStyle"

export {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartStyle,
}