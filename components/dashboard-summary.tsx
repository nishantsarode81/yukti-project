"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Droplet, Thermometer, CloudRain, Activity } from "lucide-react"
import { useEffect, useState } from "react"

export function DashboardSummary() {
  const [soilMoisture, setSoilMoisture] = useState(65)
  const [temperature, setTemperature] = useState(24)
  const [rainfall, setRainfall] = useState(2)
  const [plantHealth, setPlantHealth] = useState(87)

  // Simulate live data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSoilMoisture((prev) => Math.max(40, Math.min(90, prev + (Math.random() * 6 - 3))))
      setTemperature((prev) => Math.max(18, Math.min(32, prev + (Math.random() * 2 - 1))))
      setRainfall((prev) => Math.max(0, Math.min(15, prev + (Math.random() * 1 - 0.5))))
      setPlantHealth((prev) => Math.max(60, Math.min(98, prev + (Math.random() * 4 - 2))))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  // Determine status colors based on values
  const getMoistureStatus = (value: number) => {
    if (value < 45) return "text-red-500"
    if (value < 55) return "text-amber-500"
    if (value > 85) return "text-amber-500"
    return "text-green-500"
  }

  const getTemperatureStatus = (value: number) => {
    if (value < 20) return "text-blue-500"
    if (value > 28) return "text-red-500"
    return "text-green-500"
  }

  const getRainfallStatus = (value: number) => {
    if (value > 10) return "text-red-500"
    if (value > 7) return "text-amber-500"
    return "text-green-500"
  }

  const getHealthStatus = (value: number) => {
    if (value < 70) return "text-red-500"
    if (value < 80) return "text-amber-500"
    return "text-green-500"
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <Card className="bg-gradient-to-br from-blue-50 to-white border-blue-200">
        <CardContent className="p-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm font-medium text-blue-700 mb-1">Soil Moisture</p>
              <h3 className={`text-3xl font-bold ${getMoistureStatus(soilMoisture)}`}>{soilMoisture.toFixed(1)}%</h3>
              <p className="text-xs text-gray-500 mt-1">Optimal: 55-85%</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <Droplet className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-red-50 to-white border-red-200">
        <CardContent className="p-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm font-medium text-red-700 mb-1">Temperature</p>
              <h3 className={`text-3xl font-bold ${getTemperatureStatus(temperature)}`}>{temperature.toFixed(1)}°C</h3>
              <p className="text-xs text-gray-500 mt-1">Optimal: 20-28°C</p>
            </div>
            <div className="bg-red-100 p-3 rounded-full">
              <Thermometer className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-cyan-50 to-white border-cyan-200">
        <CardContent className="p-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm font-medium text-cyan-700 mb-1">Rainfall</p>
              <h3 className={`text-3xl font-bold ${getRainfallStatus(rainfall)}`}>{rainfall.toFixed(1)} mm</h3>
              <p className="text-xs text-gray-500 mt-1">Last 24 hours</p>
            </div>
            <div className="bg-cyan-100 p-3 rounded-full">
              <CloudRain className="h-6 w-6 text-cyan-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-green-50 to-white border-green-200">
        <CardContent className="p-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm font-medium text-green-700 mb-1">Plant Health</p>
              <h3 className={`text-3xl font-bold ${getHealthStatus(plantHealth)}`}>{plantHealth.toFixed(0)}</h3>
              <p className="text-xs text-gray-500 mt-1">Health Score</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <Activity className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
