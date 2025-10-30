"use client"

import { useState, useEffect } from "react"
import { Leaf, Cloud, CloudRain, Sun, Thermometer, Wind, Droplet, CloudLightning } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { NotificationProvider } from "@/components/notification-context"
import { NotificationDisplay } from "@/components/notification-display"
import { AgroHeader } from "@/components/ui/agro-header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Define the types
interface DailyForecast {
  date: string
  temperature: {
    min: number
    max: number
  }
  condition: string
  icon: string
  precipitation: number
  humidity: number
  wind: number
}

interface HourlyForecast {
  time: string
  temperature: number
  condition: string
  icon: string
  precipitation: number
  humidity: number
  wind: number
}

// Function to generate weather data (mock data)
const generateWeatherData = (): { dailyForecasts: DailyForecast[]; hourlyForecasts: HourlyForecast[] } => {
  const dailyForecasts: DailyForecast[] = [
    {
      date: "Today",
      temperature: { min: 18, max: 28 },
      condition: "Sunny",
      icon: "sun",
      precipitation: 0,
      humidity: 45,
      wind: 8,
    },
    {
      date: "Tomorrow",
      temperature: { min: 17, max: 26 },
      condition: "Partly Cloudy",
      icon: "cloud",
      precipitation: 10,
      humidity: 55,
      wind: 12,
    },
    {
      date: "Wednesday",
      temperature: { min: 19, max: 29 },
      condition: "Rainy",
      icon: "rain",
      precipitation: 70,
      humidity: 80,
      wind: 15,
    },
    {
      date: "Thursday",
      temperature: { min: 16, max: 24 },
      condition: "Thunderstorms",
      icon: "thunder",
      precipitation: 80,
      humidity: 85,
      wind: 20,
    },
    {
      date: "Friday",
      temperature: { min: 15, max: 22 },
      condition: "Rainy",
      icon: "rain",
      precipitation: 60,
      humidity: 75,
      wind: 10,
    },
    {
      date: "Saturday",
      temperature: { min: 17, max: 25 },
      condition: "Partly Cloudy",
      icon: "cloud",
      precipitation: 20,
      humidity: 60,
      wind: 8,
    },
    {
      date: "Sunday",
      temperature: { min: 19, max: 27 },
      condition: "Sunny",
      icon: "sun",
      precipitation: 0,
      humidity: 50,
      wind: 5,
    },
  ]

  const hourlyForecasts: HourlyForecast[] = [
    { time: "Now", temperature: 24, condition: "Sunny", icon: "sun", precipitation: 0, humidity: 45, wind: 8 },
    { time: "10:00", temperature: 25, condition: "Sunny", icon: "sun", precipitation: 0, humidity: 43, wind: 9 },
    { time: "11:00", temperature: 26, condition: "Sunny", icon: "sun", precipitation: 0, humidity: 42, wind: 10 },
    { time: "12:00", temperature: 27, condition: "Sunny", icon: "sun", precipitation: 0, humidity: 40, wind: 10 },
    { time: "13:00", temperature: 28, condition: "Sunny", icon: "sun", precipitation: 0, humidity: 38, wind: 9 },
    {
      time: "14:00",
      temperature: 28,
      condition: "Partly Cloudy",
      icon: "cloud",
      precipitation: 10,
      humidity: 40,
      wind: 8,
    },
    {
      time: "15:00",
      temperature: 27,
      condition: "Partly Cloudy",
      icon: "cloud",
      precipitation: 20,
      humidity: 45,
      wind: 7,
    },
    {
      time: "16:00",
      temperature: 26,
      condition: "Partly Cloudy",
      icon: "cloud",
      precipitation: 20,
      humidity: 50,
      wind: 6,
    },
    {
      time: "17:00",
      temperature: 25,
      condition: "Partly Cloudy",
      icon: "cloud",
      precipitation: 10,
      humidity: 55,
      wind: 5,
    },
    {
      time: "18:00",
      temperature: 23,
      condition: "Partly Cloudy",
      icon: "cloud",
      precipitation: 10,
      humidity: 60,
      wind: 4,
    },
    { time: "19:00", temperature: 22, condition: "Clear", icon: "sun", precipitation: 0, humidity: 65, wind: 3 },
    { time: "20:00", temperature: 21, condition: "Clear", icon: "sun", precipitation: 0, humidity: 70, wind: 2 },
  ]

  return { dailyForecasts, hourlyForecasts }
}

// Helper function to get the weather icon
const getWeatherIcon = (icon: string) => {
  switch (icon) {
    case "sun":
      return <Sun className="h-8 w-8 text-yellow-500" />
    case "cloud":
      return <Cloud className="h-8 w-8 text-gray-500" />
    case "rain":
      return <CloudRain className="h-8 w-8 text-blue-500" />
    case "thunder":
      return <CloudLightning className="h-8 w-8 text-purple-500" />
    default:
      return <Sun className="h-8 w-8 text-yellow-500" />
  }
}

export default function WeatherForecast() {
  const [weatherData, setWeatherData] = useState<{
    dailyForecasts: DailyForecast[]
    hourlyForecasts: HourlyForecast[]
  } | null>(null)

  const [location, setLocation] = useState("Farm Location")

  useEffect(() => {
    // Generate weather data on component mount
    setWeatherData(generateWeatherData())
  }, [])

  if (!weatherData) {
    return <div className="flex justify-center items-center h-screen">Loading weather data...</div>
  }

  return (
    <NotificationProvider>
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        <AgroHeader />

        <main className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-start mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-bold text-blue-800">Weather Forecast</h1>
              <p className="text-gray-600">Plan your farming activities with accurate weather predictions</p>
            </div>
            <div className="flex items-center gap-3">
              <Select defaultValue="farm">
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="farm">Farm Location</SelectItem>
                  <SelectItem value="north">North Field</SelectItem>
                  <SelectItem value="south">South Field</SelectItem>
                  <SelectItem value="greenhouse">Greenhouse</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-refresh-cw"
                >
                  <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
                  <path d="M21 3v5h-5" />
                  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
                  <path d="M3 21v-5h5" />
                </svg>
                Refresh
              </Button>
            </div>
          </div>

          {/* Current weather summary */}
          <Card className="mb-8 bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="flex items-center gap-4">
                  {getWeatherIcon(weatherData.dailyForecasts[0].icon)}
                  <div>
                    <h2 className="text-4xl font-bold">{weatherData.hourlyForecasts[0].temperature}°C</h2>
                    <p className="text-gray-600">{weatherData.dailyForecasts[0].condition}</p>
                  </div>
                </div>
                <div className="h-16 border-r border-blue-200 hidden md:block"></div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
                  <div className="flex items-center gap-2">
                    <Thermometer className="h-5 w-5 text-red-500" />
                    <div>
                      <p className="text-sm text-gray-600">High/Low</p>
                      <p className="font-medium">
                        {weatherData.dailyForecasts[0].temperature.max}°/{weatherData.dailyForecasts[0].temperature.min}
                        °
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Droplet className="h-5 w-5 text-blue-500" />
                    <div>
                      <p className="text-sm text-gray-600">Humidity</p>
                      <p className="font-medium">{weatherData.dailyForecasts[0].humidity}%</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wind className="h-5 w-5 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-600">Wind</p>
                      <p className="font-medium">{weatherData.dailyForecasts[0].wind} km/h</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <CloudRain className="h-5 w-5 text-blue-500" />
                    <div>
                      <p className="text-sm text-gray-600">Precipitation</p>
                      <p className="font-medium">{weatherData.dailyForecasts[0].precipitation}%</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="daily" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-6">
              <TabsTrigger value="daily" className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-calendar-days"
                >
                  <path d="M8 2v4" />
                  <path d="M16 2v4" />
                  <rect width="18" height="18" x="3" y="4" rx="2" />
                  <path d="M3 10h18" />
                  <path d="M8 14h.01" />
                  <path d="M12 14h.01" />
                  <path d="M16 14h.01" />
                  <path d="M8 18h.01" />
                  <path d="M12 18h.01" />
                  <path d="M16 18h.01" />
                </svg>
                7-Day Forecast
              </TabsTrigger>
              <TabsTrigger value="hourly" className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-clock"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                Hourly Forecast
              </TabsTrigger>
            </TabsList>

            <TabsContent value="daily">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
                {weatherData.dailyForecasts.map((forecast, index) => (
                  <Card key={index} className={`overflow-hidden ${index === 0 ? "border-blue-300 bg-blue-50" : ""}`}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-center">{forecast.date}</CardTitle>
                      <div className="flex justify-center">{getWeatherIcon(forecast.icon)}</div>
                      <CardDescription className="text-center">{forecast.condition}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-col items-center">
                        <div className="flex items-center justify-center gap-2 mb-3">
                          <span className="text-xl font-bold">{forecast.temperature.max}°</span>
                          <span className="text-gray-500">{forecast.temperature.min}°</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 w-full text-xs">
                          <div className="flex items-center gap-1">
                            <Droplet className="h-3 w-3 text-blue-500" />
                            <span>{forecast.humidity}%</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Wind className="h-3 w-3 text-gray-500" />
                            <span>{forecast.wind} km/h</span>
                          </div>
                          <div className="flex items-center gap-1 col-span-2">
                            <CloudRain className="h-3 w-3 text-blue-500" />
                            <span>{forecast.precipitation}% chance of rain</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-blue-800 mb-3">Farming Weather Advisory</h3>
                <p className="text-gray-700 mb-4">
                  Based on the forecast, Wednesday and Thursday will have heavy rainfall with potential thunderstorms.
                  Consider completing any outdoor planting or harvesting activities before Wednesday, and ensure proper
                  drainage systems are in place to prevent waterlogging in low-lying areas.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white p-4 rounded-lg border border-blue-100">
                    <h4 className="font-medium text-blue-700 mb-2">Irrigation Planning</h4>
                    <p className="text-sm text-gray-600">
                      Skip irrigation on Tuesday and Wednesday due to expected rainfall. Resume normal schedule on
                      Friday if needed.
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-blue-100">
                    <h4 className="font-medium text-blue-700 mb-2">Crop Protection</h4>
                    <p className="text-sm text-gray-600">
                      Consider applying fungicide to susceptible crops before the rain to prevent disease pressure from
                      increased humidity.
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-blue-100">
                    <h4 className="font-medium text-blue-700 mb-2">Field Operations</h4>
                    <p className="text-sm text-gray-600">
                      Ideal conditions for field work on Monday, Tuesday, Saturday and Sunday. Avoid heavy machinery use
                      on Thursday.
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="hourly">
              <div className="overflow-x-auto">
                <div className="min-w-max">
                  <div className="grid grid-cols-12 gap-4">
                    {weatherData.hourlyForecasts.map((forecast, index) => (
                      <Card
                        key={index}
                        className={`overflow-hidden ${index === 0 ? "border-blue-300 bg-blue-50" : ""}`}
                      >
                        <CardHeader className="py-2 px-3 text-center">
                          <CardTitle className="text-sm">{forecast.time}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-3 flex flex-col items-center">
                          {getWeatherIcon(forecast.icon)}
                          <div className="mt-2 text-lg font-bold">{forecast.temperature}°</div>
                          <div className="text-xs text-gray-500">{forecast.condition}</div>
                          <div className="mt-2 grid grid-cols-1 gap-1 w-full text-xs">
                            <div className="flex items-center justify-center gap-1">
                              <CloudRain className="h-3 w-3 text-blue-500" />
                              <span>{forecast.precipitation}%</span>
                            </div>
                            <div className="flex items-center justify-center gap-1">
                              <Wind className="h-3 w-3 text-gray-500" />
                              <span>{forecast.wind} km/h</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>

              <Card className="mt-8">
                <CardHeader>
                  <CardTitle>Hourly Precipitation Forecast</CardTitle>
                  <CardDescription>Expected rainfall over the next 12 hours</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 w-full">
                    <div className="flex h-full items-end">
                      {weatherData.hourlyForecasts.map((forecast, index) => (
                        <div key={index} className="flex-1 flex flex-col items-center">
                          <div
                            className="w-full bg-blue-500 rounded-t-sm mx-1"
                            style={{
                              height: `${forecast.precipitation * 2}px`,
                              opacity: forecast.precipitation > 0 ? 0.7 : 0,
                            }}
                          ></div>
                          <div className="text-xs mt-2">{forecast.time}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-blue-50">
                      <CloudRain className="h-3 w-3 mr-1" />
                      Precipitation
                    </Badge>
                  </div>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </main>

        <footer className="bg-blue-800 text-white py-6 mt-12">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center gap-2 mb-4 md:mb-0">
                <Leaf className="h-5 w-5" />
                <span className="text-xl font-bold">Agro</span>
              </div>
              <div className="text-sm text-blue-100">
                © {new Date().getFullYear()} Agro Plant Monitoring. All rights reserved.
              </div>
            </div>
          </div>
        </footer>

        <NotificationDisplay />
      </div>
    </NotificationProvider>
  )
}
