"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { AgroHeader } from "@/components/ui/agro-header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Leaf, Send, Trash2, MessageSquare, HelpCircle, Sprout, Bot, User } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { NotificationProvider } from "@/components/notification-context"
import { NotificationDisplay } from "@/components/notification-display"

// Message types
type MessageRole = "user" | "assistant" | "system"

interface Message {
  id: string
  role: MessageRole
  content: string
  timestamp: Date
}

// Sample responses for common farming questions
const sampleResponses: Record<string, string> = {
  "When should I plant tomatoes?":
    "Tomatoes should be planted after the last frost date in your area, typically when soil temperatures reach at least 60°F (16°C). In most regions, this is between late April and early June. Start seeds indoors 6-8 weeks before your last frost date for best results.",

  "How do I control aphids organically?":
    "For organic aphid control: 1) Spray plants with strong water jets to dislodge aphids, 2) Introduce beneficial insects like ladybugs or lacewings, 3) Apply neem oil or insecticidal soap, 4) Plant companion plants like marigolds or nasturtiums to repel aphids, 5) Make a garlic or chili pepper spray by blending with water and spraying on affected plants.",

  "What's the best fertilizer for vegetables?":
    "The best fertilizer for vegetables depends on your soil and specific crops. Generally, a balanced organic fertilizer with an NPK ratio around 5-5-5 works well for most vegetables. Compost, well-rotted manure, and worm castings are excellent organic options. Leafy greens need more nitrogen, while fruiting plants benefit from higher phosphorus and potassium. Always test your soil first to determine specific deficiencies.",

  "How often should I water my crops?":
    "Watering frequency depends on your climate, soil type, crop type, and growth stage. As a general rule, most crops need about 1-1.5 inches of water per week, either from rainfall or irrigation. Water deeply and less frequently rather than shallowly and often to encourage deep root growth. Morning watering is best to reduce evaporation and fungal disease risk. Use the finger test - if the soil is dry 1-2 inches below the surface, it's time to water.",

  "How can I improve soil fertility naturally?":
    "To improve soil fertility naturally: 1) Add compost regularly to increase organic matter, 2) Use cover crops like clover or vetch to fix nitrogen, 3) Practice crop rotation to prevent nutrient depletion, 4) Apply well-aged manure in fall or early spring, 5) Use mulch to retain moisture and add organic matter as it breaks down, 6) Introduce worms to improve soil structure, 7) Consider adding mineral amendments like rock dust or kelp meal based on soil test results.",

  "What are signs of nutrient deficiency in plants?":
    "Common nutrient deficiency signs include: Nitrogen - yellowing of older leaves from bottom up; Phosphorus - purplish coloration on leaves and stunted growth; Potassium - brown scorching and curling of leaf tips; Calcium - blossom end rot and distorted new growth; Magnesium - yellowing between leaf veins; Iron - yellowing between veins of young leaves; Zinc - small leaves and shortened internodes. Always confirm with a soil test before treating.",

  "How do I prevent plant diseases?":
    "Prevent plant diseases by: 1) Choosing resistant varieties, 2) Practicing crop rotation, 3) Ensuring proper spacing for air circulation, 4) Watering at the base of plants in morning, 5) Removing and disposing of infected plant material, 6) Keeping garden clean of debris, 7) Using organic fungicides preventatively during humid periods, 8) Maintaining proper soil pH and nutrition, 9) Using mulch to prevent soil-borne disease splash, 10) Sanitizing tools between plants when disease is present.",

  "What crops grow well together?":
    "Beneficial companion planting combinations include: Tomatoes with basil and marigolds; Corn, beans, and squash (Three Sisters); Carrots with onions and leeks; Cabbage family with aromatic herbs; Lettuce with tall crops for shade; Roses with garlic to prevent pests; Cucumbers with sunflowers for support and shade; Potatoes with horseradish for pest protection. Avoid planting related crops together and research specific combinations for your garden's needs.",
}

// Suggested questions for farmers
const suggestedQuestions = [
  "When should I plant tomatoes?",
  "How do I control aphids organically?",
  "What's the best fertilizer for vegetables?",
  "How often should I water my crops?",
  "How can I improve soil fertility naturally?",
  "What are signs of nutrient deficiency in plants?",
  "How do I prevent plant diseases?",
  "What crops grow well together?",
]

// Farming tips to display in the sidebar
const farmingTips = [
  "Rotate crops annually to prevent soil depletion and reduce pest problems",
  "Use mulch to conserve water and suppress weeds",
  "Plant cover crops during off-seasons to improve soil health",
  "Collect rainwater for irrigation to conserve resources",
  "Test your soil annually to understand its nutrient profile",
  "Encourage beneficial insects by planting diverse flowering plants",
  "Prune plants in the morning when they're less stressed",
  "Keep detailed records of planting dates, yields, and problems",
]

// Crop calendar data
const cropCalendar = [
  {
    crop: "Tomatoes",
    plantingTime: "Late spring",
    harvestTime: "Mid to late summer",
    notes: "Need full sun and regular watering",
  },
  {
    crop: "Lettuce",
    plantingTime: "Early spring/fall",
    harvestTime: "30-45 days after planting",
    notes: "Cool season crop, can be succession planted",
  },
  {
    crop: "Carrots",
    plantingTime: "Early spring/late summer",
    harvestTime: "70-80 days after planting",
    notes: "Needs loose, sandy soil",
  },
  {
    crop: "Peppers",
    plantingTime: "Late spring",
    harvestTime: "Mid to late summer",
    notes: "Warm season crop, needs consistent moisture",
  },
  {
    crop: "Beans",
    plantingTime: "After last frost",
    harvestTime: "50-60 days after planting",
    notes: "Fixes nitrogen in soil",
  },
]

export default function FarmersChatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hello! I'm your farming assistant. How can I help you today?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Scroll to bottom of messages when new messages are added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // Focus input when component mounts
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: content.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Simulate AI response delay
    setTimeout(() => {
      let responseContent = ""

      // Check if we have a sample response for this question
      if (sampleResponses[content.trim()]) {
        responseContent = sampleResponses[content.trim()]
      } else {
        // Generic response for questions we don't have specific answers for
        responseContent = `Thank you for your question about "${content.trim()}". This is an important topic for farmers. Could you provide more details about your specific situation, such as your location, soil type, or the specific crops you're growing? This will help me give you more tailored advice.`
      }

      const assistantMessage: Message = {
        id: Date.now().toString(),
        role: "assistant",
        content: responseContent,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)
    }, 1500)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage(input)
    }
  }

  const clearChat = () => {
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content: "Hello! I'm your farming assistant. How can I help you today?",
        timestamp: new Date(),
      },
    ])
  }

  return (
    <NotificationProvider>
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
        <AgroHeader />

        <main className="container mx-auto px-4 py-8">
          <Tabs defaultValue="chat" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-6">
              <TabsTrigger value="chat" className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                Chat Assistant
              </TabsTrigger>
              <TabsTrigger value="resources" className="flex items-center gap-2">
                <Sprout className="h-4 w-4" />
                Farming Resources
              </TabsTrigger>
            </TabsList>

            <TabsContent value="chat" className="mt-0">
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Main chat area */}
                <div className="flex-1">
                  <Card className="h-[calc(100vh-12rem)] shadow-md">
                    <CardHeader className="pb-2 border-b">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <div className="bg-green-100 p-2 rounded-full">
                            <Bot className="h-5 w-5 text-green-600" />
                          </div>
                          <div>
                            <CardTitle>Farmers Chatbot</CardTitle>
                            <CardDescription>Ask questions about farming and get expert advice</CardDescription>
                          </div>
                        </div>
                        <Button variant="outline" size="icon" onClick={clearChat} title="Clear chat">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0 flex flex-col h-[calc(100%-5rem)]">
                      <ScrollArea className="flex-1 p-4">
                        <div className="space-y-4">
                          {messages.map((message) => (
                            <div
                              key={message.id}
                              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                            >
                              {message.role === "assistant" && (
                                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-2 mt-1">
                                  <Bot className="h-4 w-4 text-green-600" />
                                </div>
                              )}
                              <div
                                className={`max-w-[80%] rounded-lg px-4 py-3 ${
                                  message.role === "user"
                                    ? "bg-green-600 text-white"
                                    : "bg-gray-100 text-gray-800 border border-gray-200"
                                }`}
                              >
                                <div className="text-sm whitespace-pre-wrap">{message.content}</div>
                                <div className="text-xs mt-1 opacity-70">
                                  {message.timestamp.toLocaleTimeString([], {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })}
                                </div>
                              </div>
                              {message.role === "user" && (
                                <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center ml-2 mt-1">
                                  <User className="h-4 w-4 text-white" />
                                </div>
                              )}
                            </div>
                          ))}
                          {isLoading && (
                            <div className="flex justify-start">
                              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-2 mt-1">
                                <Bot className="h-4 w-4 text-green-600" />
                              </div>
                              <div className="max-w-[80%] rounded-lg px-4 py-3 bg-gray-100 text-gray-800 border border-gray-200">
                                <div className="flex space-x-2 items-center">
                                  <div
                                    className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"
                                    style={{ animationDelay: "0ms" }}
                                  ></div>
                                  <div
                                    className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"
                                    style={{ animationDelay: "300ms" }}
                                  ></div>
                                  <div
                                    className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"
                                    style={{ animationDelay: "600ms" }}
                                  ></div>
                                </div>
                              </div>
                            </div>
                          )}
                          <div ref={messagesEndRef} />
                        </div>
                      </ScrollArea>
                      <div className="p-4 border-t">
                        <div className="flex gap-2">
                          <Input
                            ref={inputRef}
                            placeholder="Type your farming question..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            disabled={isLoading}
                            className="flex-1"
                          />
                          <Button
                            onClick={() => handleSendMessage(input)}
                            disabled={!input.trim() || isLoading}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <Send className="h-4 w-4 mr-2" />
                            Send
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Sidebar with suggested questions and tips */}
                <div className="w-full lg:w-80">
                  <div className="space-y-6">
                    <Card className="shadow-md">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <HelpCircle className="h-5 w-5 text-green-600" />
                          Suggested Questions
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {suggestedQuestions.map((question, index) => (
                            <Button
                              key={index}
                              variant="outline"
                              className="w-full justify-start text-left h-auto py-2 px-3 font-normal"
                              onClick={() => {
                                setInput(question)
                                handleSendMessage(question)
                              }}
                              disabled={isLoading}
                            >
                              {question}
                            </Button>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="shadow-md">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Sprout className="h-5 w-5 text-green-600" />
                          Farming Tips
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2 text-sm">
                          {farmingTips.map((tip, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <span className="text-green-600 mt-1">•</span>
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="resources" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="shadow-md">
                  <CardHeader>
                    <CardTitle>Crop Planting Calendar</CardTitle>
                    <CardDescription>Optimal planting and harvesting times</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="border rounded-md">
                      <div className="grid grid-cols-4 gap-4 p-3 font-medium bg-green-50 border-b">
                        <div>Crop</div>
                        <div>Planting Time</div>
                        <div>Harvest Time</div>
                        <div>Notes</div>
                      </div>
                      <div className="divide-y">
                        {cropCalendar.map((item, index) => (
                          <div key={index} className="grid grid-cols-4 gap-4 p-3 text-sm">
                            <div className="font-medium">{item.crop}</div>
                            <div>{item.plantingTime}</div>
                            <div>{item.harvestTime}</div>
                            <div>{item.notes}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full">
                      Download Full Calendar
                    </Button>
                  </CardFooter>
                </Card>

                <Card className="shadow-md">
                  <CardHeader>
                    <CardTitle>Pest Control Guide</CardTitle>
                    <CardDescription>Organic solutions for common garden pests</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="border rounded-md p-4">
                        <h3 className="font-medium mb-2">Aphids</h3>
                        <p className="text-sm mb-2">
                          Small sap-sucking insects that can quickly multiply and damage plants.
                        </p>
                        <div className="text-sm">
                          <strong>Solutions:</strong>
                          <ul className="list-disc pl-5 mt-1 space-y-1">
                            <li>Spray plants with strong water jets</li>
                            <li>Introduce ladybugs or lacewings</li>
                            <li>Apply neem oil or insecticidal soap</li>
                            <li>Plant companion plants like marigolds</li>
                          </ul>
                        </div>
                      </div>

                      <div className="border rounded-md p-4">
                        <h3 className="font-medium mb-2">Tomato Hornworms</h3>
                        <p className="text-sm mb-2">
                          Large green caterpillars that can quickly defoliate tomato plants.
                        </p>
                        <div className="text-sm">
                          <strong>Solutions:</strong>
                          <ul className="list-disc pl-5 mt-1 space-y-1">
                            <li>Handpick and remove from plants</li>
                            <li>Plant dill or basil as trap crops</li>
                            <li>Introduce parasitic wasps</li>
                            <li>Apply Bacillus thuringiensis (Bt)</li>
                          </ul>
                        </div>
                      </div>

                      <div className="border rounded-md p-4">
                        <h3 className="font-medium mb-2">Slugs and Snails</h3>
                        <p className="text-sm mb-2">
                          Mollusks that feed on leaves and fruits, especially in damp conditions.
                        </p>
                        <div className="text-sm">
                          <strong>Solutions:</strong>
                          <ul className="list-disc pl-5 mt-1 space-y-1">
                            <li>Set up beer traps</li>
                            <li>Create barriers with copper tape or diatomaceous earth</li>
                            <li>Encourage natural predators like birds</li>
                            <li>Remove hiding places like debris and excess mulch</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full">
                      View Complete Pest Guide
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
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
      </div>
    </NotificationProvider>
  )
}
