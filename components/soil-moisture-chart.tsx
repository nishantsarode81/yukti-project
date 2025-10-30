"use client"

import { useEffect, useState } from "react"
import { Line, LineChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

// Initial hourly data
const initialData = [
  { time: "00:00", value: 65 },
  { time: "01:00", value: 62 },
  { time: "02:00", value: 60 },
  { time: "03:00", value: 58 },
  { time: "04:00", value: 55 },
  { time: "05:00", value: 53 },
  { time: "06:00", value: 56 },
  { time: "07:00", value: 59 },
  { time: "08:00", value: 63 },
  { time: "09:00", value: 67 },
  { time: "10:00", value: 70 },
  { time: "11:00", value: 72 },
  { time: "12:00", value: 75 },
  { time: "13:00", value: 73 },
  { time: "14:00", value: 70 },
  { time: "15:00", value: 68 },
  { time: "16:00", value: 65 },
  { time: "17:00", value: 63 },
  { time: "18:00", value: 60 },
  { time: "19:00", value: 58 },
  { time: "20:00", value: 55 },
  { time: "21:00", value: 53 },
  { time: "22:00", value: 50 },
  { time: "23:00", value: 48 },
]

export default function SoilMoistureChart() {
  const [data, setData] = useState(initialData)

  // Update data every 2 seconds continuously
  useEffect(() => {
    const interval = setInterval(() => {
      setData((currentData) =>
        currentData.map((item) => ({
          ...item,
          value: Math.max(20, Math.min(95, item.value + Math.floor(Math.random() * 21) - 10)),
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
          moisture: {
            label: "Moisture",
            color: "hsl(215, 70%, 60%)",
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
            <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} domain={[0, 100]} />
            <ChartTooltip content={<ChartTooltipContent nameKey="moisture" />} />
            <Line
              type="monotone"
              dataKey="value"
              stroke="var(--color-moisture)"
              strokeWidth={2}
              dot={{ r: 4, fill: "var(--color-moisture)" }}
              name="moisture"
              isAnimationActive={true}
              animationDuration={1500}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  )
}
