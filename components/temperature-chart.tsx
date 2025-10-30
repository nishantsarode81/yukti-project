"use client"

import { useEffect, useState } from "react"
import { Line, LineChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

// Initial hourly data
const initialData = [
  { time: "00:00", value: 20 },
  { time: "01:00", value: 19 },
  { time: "02:00", value: 19 },
  { time: "03:00", value: 18 },
  { time: "04:00", value: 18 },
  { time: "05:00", value: 17 },
  { time: "06:00", value: 18 },
  { time: "07:00", value: 19 },
  { time: "08:00", value: 21 },
  { time: "09:00", value: 23 },
  { time: "10:00", value: 25 },
  { time: "11:00", value: 27 },
  { time: "12:00", value: 28 },
  { time: "13:00", value: 29 },
  { time: "14:00", value: 29 },
  { time: "15:00", value: 28 },
  { time: "16:00", value: 27 },
  { time: "17:00", value: 26 },
  { time: "18:00", value: 24 },
  { time: "19:00", value: 23 },
  { time: "20:00", value: 22 },
  { time: "21:00", value: 21 },
  { time: "22:00", value: 21 },
  { time: "23:00", value: 20 },
]

export default function TemperatureChart() {
  const [data, setData] = useState(initialData)

  // Update data every 2 seconds continuously
  useEffect(() => {
    const interval = setInterval(() => {
      setData((currentData) =>
        currentData.map((item) => ({
          ...item,
          value: Math.max(16, Math.min(34, item.value + Math.floor(Math.random() * 5) - 2)),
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
          temperature: {
            label: "Temperature",
            color: "hsl(0, 70%, 60%)",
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
            <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => `${value}°C`} domain={[15, 35]} />
            <ChartTooltip content={<ChartTooltipContent nameKey="temperature" />} />
            <Line
              type="monotone"
              dataKey="value"
              stroke="var(--color-temperature)"
              strokeWidth={2}
              dot={{ r: 4, fill: "var(--color-temperature)" }}
              name="temperature"
              isAnimationActive={true}
              animationDuration={1500}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  )
}
