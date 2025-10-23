"use client"

import type React from "react"

import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { Send, Sparkles, Camera, Clock } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function InvestigacionPage() {
  const [inputValue, setInputValue] = useState("")
  const [activeTab, setActiveTab] = useState("ia")

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat-investigacion" }),
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (inputValue.trim() && status !== "in_progress") {
      sendMessage({ text: inputValue })
      setInputValue("")
    }
  }

  const suggestedQuestions = [
    "¿Qué expediciones realizó Roberto Gerstmann?",
    "¿Cómo funciona la extracción de narrativas con IA?",
    "¿Qué técnicas fotográficas usaba Gerstmann?",
    "Cuéntame sobre el proyecto FONDEF",
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="bg-gray-50">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-5xl mx-auto">
            {/* Header Section */}
            <div className="text-center mb-8">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-2">Archivo Fotográfico</h1>
              <h2 className="text-5xl md:text-6xl font-bold text-blue-600 mb-6">Roberto Gerstmann</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Descubre la historia de Chile a través de la lente de Roberto Gerstmann. Una colección patrimonial
                digitalizada con inteligencia artificial para generar nuevas narrativas históricas.
              </p>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              <button
                onClick={() => setActiveTab("rescate")}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  activeTab === "rescate"
                    ? "bg-blue-100 text-blue-700 border-2 border-blue-300"
                    : "bg-white text-gray-600 border-2 border-gray-200 hover:border-blue-200"
                }`}
              >
                Rescate Patrimonial
              </button>
              <button
                onClick={() => setActiveTab("colecciones")}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  activeTab === "colecciones"
                    ? "bg-orange-100 text-orange-700 border-2 border-orange-300"
                    : "bg-white text-gray-600 border-2 border-gray-200 hover:border-orange-200"
                }`}
              >
                Colecciones Documentales
              </button>
              <button
                onClick={() => setActiveTab("ia")}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  activeTab === "ia"
                    ? "bg-blue-100 text-blue-700 border-2 border-blue-300"
                    : "bg-white text-gray-600 border-2 border-gray-200 hover:border-blue-200"
                }`}
              >
                Inteligencia Artificial
              </button>
              <button
                onClick={() => setActiveTab("industrias")}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  activeTab === "industrias"
                    ? "bg-orange-100 text-orange-700 border-2 border-orange-300"
                    : "bg-white text-gray-600 border-2 border-gray-200 hover:border-orange-200"
                }`}
              >
                Industrias Creativas
              </button>
            </div>

            {/* AI Consultation Card */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8">
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-6 h-6 text-blue-600" />
                <h3 className="text-xl font-semibold text-gray-900">Consulta con IA Generativa</h3>
              </div>

              {/* Search Input */}
              <form onSubmit={handleSubmit} className="relative mb-4">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Pregunta sobre la colección: ¿Qué fotografías muestran la vida en el norte de Chile en los años 40?"
                  disabled={status === "in_progress"}
                  className="w-full px-6 py-4 pr-14 rounded-lg border-2 border-gray-300 focus:border-blue-500 focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed text-gray-900 placeholder-gray-500"
                />
                <button
                  type="submit"
                  disabled={status === "in_progress" || !inputValue.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>

              <p className="text-sm text-gray-600 text-center mb-6">
                Genera narrativas históricas automáticamente usando inteligencia artificial
              </p>

              {/* Suggested Questions */}
              {messages.length === 0 && (
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Preguntas sugeridas:</h4>
                  <div className="grid md:grid-cols-2 gap-3">
                    {suggestedQuestions.map((question, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          setInputValue(question)
                          sendMessage({ text: question })
                        }}
                        className="text-left p-3 rounded-lg border border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all text-sm text-gray-700 hover:text-gray-900"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Messages Display */}
              {messages.length > 0 && (
                <div className="border-t border-gray-200 pt-6 mt-6">
                  <div className="max-h-96 overflow-y-auto space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[80%] rounded-lg px-4 py-3 ${
                            message.role === "user" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-900"
                          }`}
                        >
                          {message.parts.map((part, index) => {
                            if (part.type === "text") {
                              return (
                                <div key={index} className="whitespace-pre-wrap text-sm">
                                  {part.text}
                                </div>
                              )
                            }
                            return null
                          })}
                        </div>
                      </div>
                    ))}
                    {status === "in_progress" && (
                      <div className="flex justify-start">
                        <div className="bg-gray-100 rounded-lg px-4 py-3">
                          <div className="flex space-x-2">
                            <div
                              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                              style={{ animationDelay: "0ms" }}
                            ></div>
                            <div
                              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                              style={{ animationDelay: "150ms" }}
                            ></div>
                            <div
                              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                              style={{ animationDelay: "300ms" }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/colecciones"
                className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-md"
              >
                <Camera className="w-5 h-5" />
                Explorar Colección
              </Link>
              <Link
                href="/clusters"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-700 border-2 border-gray-300 rounded-lg font-semibold hover:border-gray-400 hover:bg-gray-50 transition-colors"
              >
                <Clock className="w-5 h-5" />
                Línea de Tiempo
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
