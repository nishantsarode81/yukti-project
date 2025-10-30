"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AgroHeader } from "@/components/ui/agro-header"
import { MapPin, Cloud, Sun, CloudRain, Wind, Thermometer, Droplets } from "lucide-react"
import { useState } from "react"

interface WeatherData {
  city: string
  state: string
  temperature: number
  condition: string
  humidity: number
  windSpeed: number
  rainfall: number
  coordinates: { x: number; y: number }
}

const weatherData: WeatherData[] = [
  {
    city: "Gangtok",
    state: "Sikkim",
    temperature: 18,
    condition: "Cool",
    humidity: 75,
    windSpeed: 5,
    rainfall: 8,
    coordinates: { x: 50, y: 45 }, // Central Sikkim
  },
  {
    city: "Namchi",
    state: "Sikkim",
    temperature: 20,
    condition: "Pleasant",
    humidity: 70,
    windSpeed: 4,
    rainfall: 5,
    coordinates: { x: 45, y: 65 }, // South Sikkim
  },
  {
    city: "Gyalshing",
    state: "Sikkim",
    temperature: 16,
    condition: "Cool",
    humidity: 80,
    windSpeed: 6,
    rainfall: 12,
    coordinates: { x: 35, y: 50 }, // West Sikkim
  },
  {
    city: "Mangan",
    state: "Sikkim",
    temperature: 14,
    condition: "Cold",
    humidity: 85,
    windSpeed: 8,
    rainfall: 15,
    coordinates: { x: 55, y: 25 }, // North Sikkim
  },
  {
    city: "Rangpo",
    state: "Sikkim",
    temperature: 22,
    condition: "Warm",
    humidity: 65,
    windSpeed: 3,
    rainfall: 2,
    coordinates: { x: 65, y: 55 }, // East Sikkim
  },
  {
    city: "Yuksom",
    state: "Sikkim",
    temperature: 15,
    condition: "Cool",
    humidity: 78,
    windSpeed: 7,
    rainfall: 10,
    coordinates: { x: 25, y: 60 }, // West Sikkim (Historic)
  },
]

const getWeatherIcon = (condition: string) => {
  switch (condition.toLowerCase()) {
    case "sunny":
    case "pleasant":
      return <Sun className="h-4 w-4 text-yellow-500" />
    case "hot":
    case "very hot":
      return <Cloud className="h-4 w-4 text-gray-500" />
    case "cloudy":
    case "partly cloudy":
      return <CloudRain className="h-4 w-4 text-blue-500" />
    case "rainy":
    case "humid":
      return <Wind className="h-4 w-4 text-gray-500" />
    case "cool":
    case "warm":
      return <Thermometer className="h-4 w-4 text-red-500" />
    case "cold":
      return <Droplets className="h-4 w-4 text-blue-600" />
    default:
      return <Sun className="h-4 w-4 text-yellow-500" />
  }
}

const getConditionColor = (condition: string) => {
  switch (condition.toLowerCase()) {
    case "sunny":
    case "pleasant":
      return "bg-yellow-100 text-yellow-800 border-yellow-300"
    case "hot":
    case "very hot":
      return "bg-red-100 text-red-800 border-red-300"
    case "cloudy":
    case "partly cloudy":
      return "bg-gray-100 text-gray-800 border-gray-300"
    case "rainy":
    case "humid":
      return "bg-blue-100 text-blue-800 border-blue-300"
    case "cool":
    case "warm":
      return "bg-green-100 text-green-800 border-green-300"
    case "cold":
      return "bg-blue-200 text-blue-900 border-blue-400"
    default:
      return "bg-green-100 text-green-800 border-green-300"
  }
}

export default function WeatherMapPage() {
  const [selectedCity, setSelectedCity] = useState<WeatherData | null>(null)

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <AgroHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-blue-900 mb-4">Sikkim Weather Map</h1>
          <p className="text-gray-700 text-lg">
            Real-time weather conditions across agricultural regions in Sikkim. Click on any location marker to view
            detailed weather information for mountain agriculture.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Weather Map */}
          <div className="lg:col-span-2">
            <Card className="h-[800px] shadow-xl">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-xl">
                  <MapPin className="h-6 w-6 text-blue-600" />
                  Sikkim Interactive Weather Map
                </CardTitle>
                <CardDescription className="text-base">
                  Click on location markers to view detailed weather information
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="relative w-full h-[700px] bg-gradient-to-br from-blue-100 via-green-50 to-emerald-100 rounded-lg overflow-hidden border-2 border-blue-200">
                  <svg
                    viewBox="0 0 100 100"
                    className="absolute inset-0 w-full h-full"
                    style={{ filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.15))" }}
                  >
                    <defs>
                      <linearGradient id="sikkimGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(34, 197, 94, 0.4)" />
                        <stop offset="50%" stopColor="rgba(59, 130, 246, 0.3)" />
                        <stop offset="100%" stopColor="rgba(34, 197, 94, 0.4)" />
                      </linearGradient>
                      <filter id="shadow">
                        <feDropShadow dx="2" dy="2" stdDeviation="3" floodOpacity="0.3" />
                      </filter>
                    </defs>

                    <path
                      d="M50 8 L78 25 L75 35 L80 50 L75 65 L65 75 L50 88 L35 75 L25 65 L20 50 L25 35 L22 25 Z"
                      fill="url(#sikkimGradient)"
                      stroke="rgba(34, 197, 94, 0.8)"
                      strokeWidth="2"
                      filter="url(#shadow)"
                    />

                    <path
                      d="M25 15 L35 8 L45 18 L55 10 L65 20 L75 12 L80 25"
                      fill="none"
                      stroke="rgba(107, 114, 128, 0.6)"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M20 35 L30 28 L40 38 L50 30 L60 35 L70 28 L78 35"
                      fill="none"
                      stroke="rgba(107, 114, 128, 0.6)"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M22 55 L32 48 L42 58 L52 50 L62 55 L72 48 L80 55"
                      fill="none"
                      stroke="rgba(107, 114, 128, 0.6)"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />

                    <path
                      d="M30 20 Q40 30 50 25 Q60 20 70 30 Q65 40 55 45 Q45 50 35 45 Q25 40 30 35"
                      fill="none"
                      stroke="rgba(59, 130, 246, 0.7)"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />

                    <circle cx="35" cy="40" r="8" fill="rgba(34, 197, 94, 0.3)" opacity="0.6" />
                    <circle cx="65" cy="45" r="6" fill="rgba(34, 197, 94, 0.3)" opacity="0.6" />
                    <circle cx="50" cy="60" r="7" fill="rgba(34, 197, 94, 0.3)" opacity="0.6" />
                  </svg>

                  {weatherData.map((city, index) => (
                    <button
                      key={index}
                      className="absolute transform -translate-x-1/2 -translate-y-1/2 hover:scale-125 transition-all duration-300 hover:z-10"
                      style={{
                        left: `${city.coordinates.x}%`,
                        top: `${city.coordinates.y}%`,
                      }}
                      onClick={() => setSelectedCity(city)}
                    >
                      <div className="bg-white rounded-full p-3 shadow-2xl border-3 border-blue-400 hover:border-blue-600 hover:shadow-3xl transition-all duration-300">
                        <div className="scale-125">{getWeatherIcon(city.condition)}</div>
                      </div>
                      <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 bg-white px-3 py-2 rounded-lg shadow-lg text-sm font-semibold whitespace-nowrap border border-gray-200">
                        {city.city}
                        <div className="text-xs text-gray-600 font-normal">{city.temperature}°C</div>
                      </div>
                      <div className="absolute inset-0 rounded-full bg-blue-400 opacity-20 animate-ping"></div>
                    </button>
                  ))}

                  <div className="absolute top-4 right-4 bg-white/90 rounded-lg p-3 shadow-lg">
                    <div className="text-xs font-semibold text-gray-700 mb-1">N</div>
                    <div className="w-8 h-8 border-2 border-gray-400 rounded-full relative">
                      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-2 border-r-2 border-b-4 border-transparent border-b-red-500"></div>
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-4 bg-white/90 rounded-lg p-3 shadow-lg">
                    <div className="text-xs font-semibold text-gray-700 mb-2">Scale</div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-1 bg-gray-800"></div>
                      <span className="text-xs text-gray-600">10km</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Weather Details Panel */}
          <div className="space-y-6">
            {selectedCity ? (
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between text-xl">
                    <span>{selectedCity.city}</span>
                    <Badge className={getConditionColor(selectedCity.condition)}>{selectedCity.condition}</Badge>
                  </CardTitle>
                  <CardDescription className="text-base">{selectedCity.state}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="flex items-center gap-3">
                      <Thermometer className="h-5 w-5 text-red-500" />
                      <div>
                        <div className="text-3xl font-bold">{selectedCity.temperature}°C</div>
                        <div className="text-sm text-gray-600">Temperature</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Droplets className="h-5 w-5 text-blue-500" />
                      <div>
                        <div className="text-3xl font-bold">{selectedCity.humidity}%</div>
                        <div className="text-sm text-gray-600">Humidity</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Wind className="h-5 w-5 text-gray-500" />
                      <div>
                        <div className="text-3xl font-bold">{selectedCity.windSpeed}</div>
                        <div className="text-sm text-gray-600">km/h Wind</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <CloudRain className="h-5 w-5 text-blue-600" />
                      <div>
                        <div className="text-3xl font-bold">{selectedCity.rainfall}</div>
                        <div className="text-sm text-gray-600">mm Rainfall</div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <h4 className="font-semibold mb-2">Mountain Agriculture Impact</h4>
                    <div className="text-sm text-gray-600 space-y-1">
                      {selectedCity.temperature < 15 && (
                        <p className="text-blue-600">❄️ Cold conditions - protect sensitive crops</p>
                      )}
                      {selectedCity.humidity > 80 && (
                        <p className="text-blue-600">💧 High humidity - monitor for fungal diseases</p>
                      )}
                      {selectedCity.rainfall > 10 && (
                        <p className="text-green-600">🌧️ Good rainfall for terraced farming</p>
                      )}
                      {selectedCity.windSpeed > 6 && (
                        <p className="text-orange-600">💨 Strong mountain winds - secure crops on slopes</p>
                      )}
                      {selectedCity.temperature >= 15 && selectedCity.temperature <= 25 && (
                        <p className="text-green-600">🌱 Ideal temperature for mountain crops</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="shadow-lg">
                <CardContent className="p-8 text-center">
                  <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">Select a Location</h3>
                  <p className="text-gray-500 text-base">
                    Click on any location marker on the map to view detailed weather information and mountain
                    agriculture insights.
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Weather Summary */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl">Sikkim Weather Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Average Temperature</span>
                    <span className="font-semibold">
                      {Math.round(weatherData.reduce((sum, city) => sum + city.temperature, 0) / weatherData.length)}°C
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Locations with Rainfall</span>
                    <span className="font-semibold">
                      {weatherData.filter((city) => city.rainfall > 0).length}/{weatherData.length}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Cold Weather Alert</span>
                    <span className="font-semibold text-blue-600">
                      {weatherData.filter((city) => city.temperature < 15).length} locations
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
