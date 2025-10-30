"use client"

import { useEffect, useState } from "react"
import { Line, LineChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

// Initial hourly data
const initialData = [
  { time: "00:00", value: 0 },
  { time: "01:00", value: 0 },
  { time: "02:00", value: 0 },
  { time: "03:00", value: 0 },
  { time: "04:00", value: 0 },
  { time: "05:00", value: 1 },
  { time: "06:00", value: 2 },
  { time: "07:00", value: 3 },
  { time: "08:00", value: 2 },
  { time: "09:00", value: 1 },
  { time: "10:00", value: 0 },
  { time: "11:00", value: 0 },
  { time: "12:00", value: 0 },
  { time: "13:00", value: 0 },
  { time: "14:00", value: 0 },
  { time: "15:00", value: 5 },
  { time: "16:00", value: 8 },
  { time: "17:00", value: 10 },
  { time: "18:00", value: 7 },
  { time: "19:00", value: 4 },
  { time: "20:00", value: 2 },
  { time: "21:00", value: 1 },
  { time: "22:00", value: 0 },
  { time: "23:00", value: 0 },
]

export default function RainfallChart() {
  const [data, setData] = useState(initialData)

  // Update data every 2 seconds continuously
  useEffect(() => {
    const interval = setInterval(() => {
      setData((currentData) =>
        currentData.map((item) => ({
          ...item,
          value: Math.max(0, Math.min(20, item.value + Math.floor(Math.random() * 7) - 3)),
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
          rainfall: {
            label: "Rainfall",
            color: "hsl(200, 70%, 50%)",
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
            <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => `${value}mm`} domain={[0, 20]} />
            <ChartTooltip content={<ChartTooltipContent nameKey="rainfall" />} />
            <Line
              type="monotone"
              dataKey="value"
              stroke="var(--color-rainfall)"
              strokeWidth={2}
              dot={{ r: 4, fill: "var(--color-rainfall)" }}
              name="rainfall"
              isAnimationActive={true}
              animationDuration={1500}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  )
}
