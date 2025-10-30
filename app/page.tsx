"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import SoilMoistureChart from "@/components/soil-moisture-chart"
import TemperatureChart from "@/components/temperature-chart"
import RainfallChart from "@/components/rainfall-chart"
import PlantHealthChart from "@/components/plant-health-chart"
import { TimerProvider } from "@/components/timer-context"
import { NotificationProvider } from "@/components/notification-context"
import { NotificationDisplay } from "@/components/notification-display"
import { AgroHeader } from "@/components/ui/agro-header"
import { Button } from "@/components/ui/button"
import { Leaf, Droplet, Thermometer, CloudRain, Activity, AlertTriangle } from "lucide-react"
import { useNotifications } from "@/components/notification-context"
import { useEffect } from "react"
import { DashboardSummary } from "@/components/dashboard-summary"

export default function Home() {
  return (
    <NotificationProvider>
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
        <AgroHeader />

        <main className="container mx-auto px-4 py-8">
          <DashboardSummary />

          <section className="mb-12 max-w-3xl">
            <h2 className="text-3xl font-bold text-green-800 mb-4">Plant Health Monitoring</h2>
            <p className="text-gray-700 mb-2">
              Maintaining optimal plant health is crucial for maximizing yield and ensuring sustainable growth. Our
              advanced monitoring system tracks key environmental factors that directly impact plant vitality.
            </p>
            <p className="text-gray-700 mb-2">
              By continuously analyzing soil moisture, temperature fluctuations, rainfall patterns, and overall plant
              health indicators, Agro provides actionable insights to help you make informed decisions for your crops.
            </p>
          </section>

          <TimerProvider>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="overflow-hidden border-l-4 border-l-blue-500">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-center">
                    <CardTitle className="flex items-center gap-2">
                      <Droplet className="h-5 w-5 text-blue-500" />
                      Soil Moisture
                    </CardTitle>
                  </div>
                  <CardDescription>Hourly monitoring data</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <SoilMoistureChart />
                </CardContent>
              </Card>

              <Card className="overflow-hidden border-l-4 border-l-red-500">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-center">
                    <CardTitle className="flex items-center gap-2">
                      <Thermometer className="h-5 w-5 text-red-500" />
                      Temperature
                    </CardTitle>
                  </div>
                  <CardDescription>Hourly monitoring data</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <TemperatureChart />
                </CardContent>
              </Card>

              <Card className="overflow-hidden border-l-4 border-l-cyan-500">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-center">
                    <CardTitle className="flex items-center gap-2">
                      <CloudRain className="h-5 w-5 text-cyan-500" />
                      Rainfall
                    </CardTitle>
                  </div>
                  <CardDescription>Hourly monitoring data</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <RainfallChart />
                </CardContent>
              </Card>

              <Card className="overflow-hidden border-l-4 border-l-green-500">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-center">
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5 text-green-500" />
                      Plant Health
                    </CardTitle>
                  </div>
                  <CardDescription>Hourly health score</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <PlantHealthChart />
                </CardContent>
              </Card>
            </div>
          </TimerProvider>

          <div className="mt-12 bg-amber-50 border border-amber-200 rounded-lg p-6">
            <div className="flex items-start gap-4">
              <div className="bg-amber-100 p-3 rounded-full">
                <AlertTriangle className="h-6 w-6 text-amber-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-amber-800 mb-2">Weather Alert</h3>
                <p className="text-amber-700 mb-4">
                  A period of heavy rainfall is expected in the next 48 hours. Consider adjusting your irrigation
                  schedule to prevent waterlogging and potential root damage.
                </p>
                <div className="flex gap-3">
                  <Button variant="outline" className="bg-white border-amber-300 text-amber-700 hover:bg-amber-100">
                    View Weather Forecast
                  </Button>
                  <Button className="bg-amber-600 hover:bg-amber-700">Adjust Irrigation</Button>
                </div>
              </div>
            </div>
          </div>
        </main>

        <footer className="bg-green-800 text-white py-6 mt-12">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center gap-2 mb-4 md:mb-0">
                <Leaf className="h-5 w-5" />
                <span className="text-xl font-bold">Agro</span>
              </div>
              <div className="text-sm text-green-100">
                © {new Date().getFullYear()} Agro Plant Monitoring. All rights reserved.
              </div>
            </div>
          </div>
        </footer>

        <NotificationDisplay />
        <NotificationGenerator />
      </div>
    </NotificationProvider>
  )
}

// This component generates random notifications for demo purposes
function NotificationGenerator() {
  const { addNotification } = useNotifications()

  useEffect(() => {
    // Generate a notification every 5 seconds instead of 30 seconds
    const interval = setInterval(() => {
      const notifications = [
        { message: "Soil moisture levels dropping below optimal range in Zone 3", severity: "warning" },
        { message: "Temperature exceeding 30°C in greenhouse section B", severity: "warning" },
        { message: "Irrigation system activated in Zone 2", severity: "info" },
        { message: "Pest detection alert: Aphids detected on tomato plants", severity: "critical" },
        { message: "Fertilizer application scheduled for tomorrow", severity: "info" },
        { message: "Weather alert: Heavy rain expected in the next 24 hours", severity: "warning" },
        { message: "Plant health score improved by 5% in Zone 1", severity: "success" },
      ]

      const randomNotification = notifications[Math.floor(Math.random() * notifications.length)]
      addNotification(randomNotification as any)
    }, 5000)

    // Initial notification
    setTimeout(() => {
      addNotification({
        message: "Soil moisture levels dropping below optimal range in Zone 3",
        severity: "warning" as any,
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [addNotification])

  return null
}
