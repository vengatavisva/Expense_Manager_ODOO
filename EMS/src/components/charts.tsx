"use client"

import { Bar, BarChart, CartesianGrid, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { ChartContainer, ChartTooltipContent, type ChartConfig } from "./ui/chart"

const teamSpendData = [
  { category: "Travel", spend: 4000 },
  { category: "Food", spend: 2500 },
  { category: "Office", spend: 1800 },
  { category: "Other", spend: 900 },
]

const chartConfig: ChartConfig = {
    spend: {
      label: "Spend",
    },
    travel: {
      label: "Travel",
      color: "hsl(var(--chart-1))",
    },
    food: {
      label: "Food",
      color: "hsl(var(--chart-2))",
    },
    office: {
      label: "Office",
      color: "hsl(var(--chart-3))",
    },
    other: {
      label: "Other",
      color: "hsl(var(--chart-4))",
    },
  }


export function TeamSpendChart() {
  return (
    <div className="h-[300px]">
        <ChartContainer config={chartConfig}>
            <BarChart data={teamSpendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="category" tickLine={false} axisLine={false} stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis tickLine={false} axisLine={false} stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(value) => `$${value/1000}k`} />
                <Tooltip
                    cursor={{ fill: 'hsl(var(--accent))', radius: 'var(--radius)' }}
                    content={<ChartTooltipContent />}
                />
                <Bar dataKey="spend" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
            </BarChart>
        </ChartContainer>
    </div>
  )
}

const companySpendData = [
  { name: "Engineering", value: 400, fill: "var(--color-engineering)" },
  { name: "Sales", value: 300, fill: "var(--color-sales)" },
  { name: "Marketing", value: 300, fill: "var(--color-marketing)" },
  { name: "HR", value: 200, fill: "var(--color-hr)" },
]
const companySpendConfig = {
    engineering: { label: "Engineering", color: "hsl(var(--chart-1))" },
    sales: { label: "Sales", color: "hsl(var(--chart-2))" },
    marketing: { label: "Marketing", color: "hsl(var(--chart-3))" },
    hr: { label: "HR", color: "hsl(var(--chart-4))" },
} satisfies ChartConfig


export function CompanySpendChart() {
    return (
        <div className="h-[200px]">
            <ChartContainer config={companySpendConfig}>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Tooltip
                            cursor={{}}
                            content={<ChartTooltipContent hideLabel />}
                        />
                        <Pie
                            data={companySpendData}
                            dataKey="value"
                            nameKey="name"
                            innerRadius={60}
                            strokeWidth={5}
                            paddingAngle={5}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </ChartContainer>
        </div>
    )
}


const spendOverTimeData = [
  { date: 'Jan', spend: 400 },
  { date: 'Feb', spend: 300 },
  { date: 'Mar', spend: 500 },
  { date: 'Apr', spend: 450 },
  { date: 'May', spend: 700 },
  { date: 'Jun', spend: 600 },
]

export function SpendOverTimeChart() {
    return (
        <div className="h-[100px] -ml-4">
             <ChartContainer config={chartConfig}>
                <LineChart data={spendOverTimeData}>
                    <Tooltip
                        content={
                            <ChartTooltipContent
                            className="w-[150px]"
                            nameKey="spend"
                            hideIndicator
                            />
                        }
                    />
                    <Line
                        dataKey="spend"
                        type="natural"
                        stroke="hsl(var(--primary))"
                        strokeWidth={2}
                        dot={false}
                    />
                </LineChart>
            </ChartContainer>
        </div>
    )
}
