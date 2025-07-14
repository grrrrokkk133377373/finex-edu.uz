"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Moon, Sun, MapPin, Phone, User, Send, ChevronRight, ChevronLeft } from "lucide-react"
import { useTheme } from "next-themes"

interface FormData {
  answers: string[]
  fullName: string
  phoneNumber: string
  location: string
}

const questions = [
  {
    question: "Moliyaviy maqsadlaringiz qanday?",
    options: ["Qisqa muddatli jamg'arma", "Uzoq muddatli investitsiya", "Biznes boshlash", "Ta'lim olish"],
  },
  {
    question: "Oylik daromadingiz qancha?",
    options: ["1-3 million so'm", "3-5 million so'm", "5-10 million so'm", "10 million so'mdan ko'p"],
  },
  {
    question: "Investitsiya tajribangiz bormi?",
    options: ["Yo'q, yangi boshlovchiman", "Ozgina tajribam bor", "O'rtacha darajada", "Katta tajribam bor"],
  },
  {
    question: "Qaysi sohalarga qiziqasiz?",
    options: ["Texnologiya", "Ko'chmas mulk", "Kriptovalyuta", "An'anaviy biznes"],
  },
  {
    question: "Risk darajangiz qanday?",
    options: ["Past risk - xavfsizlik muhim", "O'rtacha risk", "Yuqori risk - yuqori foyda", "Juda yuqori risk"],
  },
  {
    question: "Ta'lim olish uchun qancha vaqt ajrata olasiz?",
    options: ["Haftasiga 1-2 soat", "Haftasiga 3-5 soat", "Haftasiga 6-10 soat", "Haftasiga 10 soatdan ko'p"],
  },
  {
    question: "Qaysi ta'lim formatini afzal ko'rasiz?",
    options: ["Online video darslar", "Jonli webinarlar", "Shaxsiy mentor bilan", "Guruh bo'lib o'qish"],
  },
  {
    question: "Moliyaviy bilimlaringiz darajasi?",
    options: ["Boshlang'ich", "O'rtacha", "Yuqori", "Professional"],
  },
  {
    question: "Qaysi tillarda ta'lim olishni xohlaysiz?",
    options: ["Faqat o'zbek tilida", "O'zbek va rus tillarida", "O'zbek va ingliz tillarida", "Barcha tillarda"],
  },
  {
    question: "Kursdan kutgan natijangiz?",
    options: ["Asosiy bilimlarni o'rganish", "Amaliy ko'nikmalar olish", "Sertifikat olish", "Karera o'zgartirish"],
  },
]

export default function FormPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState<FormData>({
    answers: new Array(questions.length).fill(""),
    fullName: "",
    phoneNumber: "",
    location: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  const totalSteps = questions.length + 1 // +1 for contact info step
  const progress = ((currentStep + 1) / totalSteps) * 100

  useEffect(() => {
    setMounted(true)
    // Get user location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          setFormData((prev) => ({
            ...prev,
            location: `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`,
          }))
        },
        (error) => {
          console.error("Location error:", error)
          setFormData((prev) => ({
            ...prev,
            location: "Location not available",
          }))
        },
      )
    }
  }, [])

  const handleAnswerSelect = (answer: string) => {
    const newAnswers = [...formData.answers]
    newAnswers[currentStep] = answer
    setFormData((prev) => ({ ...prev, answers: newAnswers }))
  }

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    try {
      const response = await fetch("/api/submit-form", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setIsComplete(true)
      } else {
        throw new Error("Submission failed")
      }
    } catch (error) {
      console.error("Error submitting form:", error)
      alert("Xatolik yuz berdi. Iltimos qaytadan urinib ko'ring.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const isCurrentStepValid = () => {
    if (currentStep < questions.length) {
      return formData.answers[currentStep] !== ""
    } else {
      return formData.fullName.trim() !== "" && formData.phoneNumber.trim() !== ""
    }
  }

  if (!mounted) return null

  if (isComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-blue-900">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center p-8"
        >
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, duration: 0.3 }}>
              ✓
            </motion.div>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Muvaffaqiyatli yuborildi!</h2>
          <p className="text-gray-600 dark:text-gray-300">
            Ma'lumotlaringiz qabul qilindi. Tez orada siz bilan bog'lanamiz.
          </p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-blue-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -150, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 25,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          className="absolute top-3/4 right-1/4 w-96 h-96 bg-gradient-to-r from-pink-400/20 to-yellow-400/20 rounded-full blur-3xl"
        />
      </div>

      {/* Theme Toggle */}
      <div className="absolute top-4 right-4 z-10">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="backdrop-blur-sm bg-white/20 dark:bg-black/20 border-white/30 hover:bg-white/30 dark:hover:bg-black/30"
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
      </div>

      {/* Location Indicator */}
      {formData.location && (
        <div className="absolute top-4 left-4 z-10 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 backdrop-blur-sm bg-white/20 dark:bg-black/20 px-3 py-2 rounded-full">
          <MapPin className="h-4 w-4" />
          <span>Joylashuv aniqlandi</span>
        </div>
      )}

      <div className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex items-center justify-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-2xl">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                Qadam {currentStep + 1} / {totalSteps}
              </span>
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <Card className="backdrop-blur-lg bg-white/80 dark:bg-black/40 border-white/20 shadow-2xl">
            <CardHeader>
              <CardTitle className="text-center text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                FinEx Education
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <AnimatePresence mode="wait">
                {currentStep < questions.length ? (
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-xl font-semibold mb-6 text-gray-800 dark:text-white">
                      {questions[currentStep].question}
                    </h3>
                    <div className="space-y-3">
                      {questions[currentStep].options.map((option, index) => (
                        <motion.button
                          key={index}
                          whileHover={{ scale: 1.02, x: 5 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleAnswerSelect(option)}
                          className={`w-full p-4 text-left rounded-xl border-2 transition-all duration-300 ${
                            formData.answers[currentStep] === option
                              ? "border-blue-500 bg-blue-50 dark:bg-blue-900/30 shadow-lg"
                              : "border-gray-200 dark:border-gray-600 hover:border-blue-300 hover:bg-gray-50 dark:hover:bg-gray-700/50"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-gray-700 dark:text-gray-200">{option}</span>
                            {formData.answers[currentStep] === option && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center"
                              >
                                <span className="text-white text-xs">✓</span>
                              </motion.div>
                            )}
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="contact"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-xl font-semibold mb-6 text-gray-800 dark:text-white">Aloqa ma'lumotlari</h3>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="fullName" className="flex items-center gap-2 mb-2">
                          <User className="h-4 w-4" />
                          To'liq ism
                        </Label>
                        <Input
                          id="fullName"
                          value={formData.fullName}
                          onChange={(e) => setFormData((prev) => ({ ...prev, fullName: e.target.value }))}
                          placeholder="Ismingizni kiriting"
                          className="backdrop-blur-sm bg-white/50 dark:bg-black/20"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phoneNumber" className="flex items-center gap-2 mb-2">
                          <Phone className="h-4 w-4" />
                          Telefon raqam
                        </Label>
                        <Input
                          id="phoneNumber"
                          value={formData.phoneNumber}
                          onChange={(e) => setFormData((prev) => ({ ...prev, phoneNumber: e.target.value }))}
                          placeholder="+998 90 123 45 67"
                          className="backdrop-blur-sm bg-white/50 dark:bg-black/20"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentStep === 0}
                  className="backdrop-blur-sm bg-white/20 dark:bg-black/20 border-white/30 hover:bg-white/30 dark:hover:bg-black/30"
                >
                  <ChevronLeft className="h-4 w-4 mr-2" />
                  Orqaga
                </Button>

                {currentStep < questions.length ? (
                  <Button
                    onClick={handleNext}
                    disabled={!isCurrentStepValid()}
                    className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Keyingi
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    disabled={!isCurrentStepValid() || isSubmitting}
                    className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    {isSubmitting ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                      />
                    ) : (
                      <Send className="h-4 w-4 mr-2" />
                    )}
                    {isSubmitting ? "Yuborilmoqda..." : "Yuborish"}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
