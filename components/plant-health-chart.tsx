"use client"

import { useEffect, useState } from "react"
import { Line, LineChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

// Initial hourly data
const initialData = [
  { time: "00:00", value: 82 },
  { time: "01:00", value: 83 },
  { time: "02:00", value: 84 },
  { time: "03:00", value: 84 },
  { time: "04:00", value: 85 },
  { time: "05:00", value: 86 },
  { time: "06:00", value: 87 },
  { time: "07:00", value: 88 },
  { time: "08:00", value: 89 },
  { time: "09:00", value: 90 },
  { time: "10:00", value: 91 },
  { time: "11:00", value: 92 },
  { time: "12:00", value: 93 },
  { time: "13:00", value: 92 },
  { time: "14:00", value: 91 },
  { time: "15:00", value: 90 },
  { time: "16:00", value: 89 },
  { time: "17:00", value: 88 },
  { time: "18:00", value: 87 },
  { time: "19:00", value: 86 },
  { time: "20:00", value: 85 },
  { time: "21:00", value: 84 },
  { time: "22:00", value: 83 },
  { time: "23:00", value: 82 },
]

export default function PlantHealthChart() {
  const [data, setData] = useState(initialData)

  // Update data every 2 seconds continuously
  useEffect(() => {
    const interval = setInterval(() => {
      setData((currentData) =>
        currentData.map((item) => ({
          ...item,
          value: Math.max(60, Math.min(98, item.value + Math.floor(Math.random() * 9) - 4)),
        })),
      )
    }, 2000)

    return () => {
      clearInterval(interval)
    }
  }, [])

  return (
    <div className="relative">
      <ChartContainer
        config={{
          health: {
            label: "Health Score",
            color: "hsl(145, 70%, 50%)",
          },
        }}
        className="h-[300px] w-full"
      >
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="time"
              tickLine={false}
              axisLine={false}
              interval={3} // Show every 4th hour label to avoid crowding
            />
            <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} domain={[0, 100]} />
            <ChartTooltip content={<ChartTooltipContent nameKey="health" />} />
            <Line
              type="monotone"
              dataKey="value"
              stroke="var(--color-health)"
              strokeWidth={2}
              dot={{ r: 4, fill: "var(--color-health)" }}
              name="health"
              isAnimationActive={true}
              animationDuration={1500}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  )
}
