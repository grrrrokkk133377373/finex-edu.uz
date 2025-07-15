"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Moon, Sun, MapPin, Phone, User, Send, ChevronRight, ChevronLeft, Sparkles } from "lucide-react"
import { useTheme } from "next-themes"
import { useRef } from "react"
import Logo from "@/components/Logo";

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
  const [showSuccess, setShowSuccess] = useState(false)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const totalSteps = questions.length + 1 // +1 for contact info step
  const progress = ((currentStep + 1) / totalSteps) * 100

  useEffect(() => {
    setMounted(true)
    console.log("Component mounted, theme:", theme)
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

  // Yulduzli osmon animatsiyasi
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    let animationId: number
    const dpr = window.devicePixelRatio || 1
    const width = window.innerWidth
    const height = window.innerHeight
    canvas.width = width * dpr
    canvas.height = height * dpr
    canvas.style.width = width + "px"
    canvas.style.height = height + "px"
    ctx.scale(dpr, dpr)
    // Yulduzlar
    const numStars = width < 600 ? 40 : 80
    const stars = Array.from({ length: numStars }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.2 + 0.3,
      speed: Math.random() * 0.05 + 0.01,
      angle: Math.random() * Math.PI * 2,
    }))
    function draw() {
      if (!ctx) return
      ctx.clearRect(0, 0, width, height)
      for (const star of stars) {
        star.angle += star.speed
        star.x += Math.cos(star.angle) * 0.1
        star.y += Math.sin(star.angle) * 0.1
        if (star.x < 0) star.x = width
        if (star.x > width) star.x = 0
        if (star.y < 0) star.y = height
        if (star.y > height) star.y = 0
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2)
        ctx.fillStyle = "rgba(255,255,255,0.8)"
        ctx.shadowColor = "#fff"
        ctx.shadowBlur = 8
        ctx.fill()
        ctx.shadowBlur = 0
      }
      animationId = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(animationId)
  }, [])

  const handleAnswerSelect = (answer: string) => {
    const newAnswers = [...formData.answers]
    newAnswers[currentStep] = answer
    setFormData((prev) => ({ ...prev, answers: newAnswers }))
    
    // Show success animation
    setShowSuccess(true)
    
    // Auto-next after a short delay for smooth animation
    setTimeout(() => {
      setShowSuccess(false)
      if (currentStep < questions.length - 1) {
        setCurrentStep(currentStep + 1)
      }
    }, 800) // 800ms delay for animation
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

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-blue-900 relative overflow-hidden">
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>
      </div>
    )
  }

  if (isComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-blue-900 relative overflow-hidden">
        {/* Yulduzli osmon fon */}
        <canvas ref={canvasRef} className="fixed inset-0 w-full h-full z-0 pointer-events-none" />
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
      {/* Yulduzli osmon fon */}
      <canvas ref={canvasRef} className="fixed inset-0 w-full h-full z-0 pointer-events-none" />
      {/* Theme Toggle */}
      <div className="absolute top-4 right-4 z-10">
        <Button
          variant="outline"
          size="icon"
          onClick={() => {
            console.log("Theme toggle clicked, current theme:", theme)
            setTheme(theme === "dark" ? "light" : "dark")
          }}
          className="backdrop-blur-sm bg-white/20 dark:bg-black/20 border-white/30 hover:bg-white/30 dark:hover:bg-black/30"
          disabled={!mounted}
        >
          {mounted && (theme === "dark" || theme === "system") ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
      </div>
      {/* Location Indicator */}
      {formData.location && (
        <div className="absolute top-4 left-4 z-10 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 backdrop-blur-sm bg-white/20 dark:bg-black/20 px-3 py-2 rounded-full">
          <MapPin className="h-4 w-4" />
          <span>Joylashuv aniqlandi</span>
        </div>
      )}
      
      {/* Success Animation Overlay */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
          >
            {/* Confetti effect */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  opacity: 0, 
                  x: 0, 
                  y: 0, 
                  rotate: 0,
                  scale: 0
                }}
                animate={{ 
                  opacity: [0, 1, 0],
                  x: Math.cos(i * 45 * Math.PI / 180) * 100,
                  y: Math.sin(i * 45 * Math.PI / 180) * 100,
                  rotate: 360,
                  scale: [0, 1, 0]
                }}
                transition={{ 
                  duration: 1.5,
                  delay: i * 0.1,
                  ease: "easeOut"
                }}
                className="absolute"
              >
                <Sparkles className="w-4 h-4 text-yellow-400" />
              </motion.div>
            ))}
            
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 300, damping: 20 }}
              className="w-20 h-20 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center shadow-2xl"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 300, damping: 20 }}
                className="text-white text-2xl font-bold"
              >
                ✓
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* LOGO va Progress bar blok */}
      <div className="w-full flex flex-col items-center pt-6 sm:pt-10 z-10 relative">
        <img src="/logo.png" alt="FinEx Logo" className="h-64 w-auto mb-2 drop-shadow-md transition-all duration-300" />
        <div className="w-full max-w-2xl mt-2">
          {/* Progress Bar */}
          <div className="mb-6 sm:mb-8 mt-2 sm:mt-0">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-2 gap-2 sm:gap-0">
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                Qadam {currentStep + 1} / {totalSteps}
              </span>
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">{Math.round(progress)}%</span>
            </div>
            <motion.div className="relative">
              <Progress value={progress} className="h-2" />
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-green-400 to-blue-500 rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: progress / 100 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                style={{ transformOrigin: "left" }}
              />
            </motion.div>
          </div>
        </div>
      </div>
      <div className="relative z-10 container mx-auto px-4 pb-8 pt-2 flex items-center justify-center min-h-[60vh]">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-2xl">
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
                    initial={{ opacity: 0, x: 100, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -100, scale: 0.95 }}
                    transition={{ 
                      duration: 0.5,
                      type: "spring",
                      stiffness: 100,
                      damping: 20
                    }}
                    className="flex flex-col lg:flex-row gap-4 lg:gap-6 items-start"
                  >
                    {/* Question Message (Left Side) */}
                    <div className="flex-1">
                      <div className="bg-green-100 dark:bg-green-900/30 rounded-2xl p-6 mb-6 relative">
                        {/* Chat bubble tail */}
                        <div className="absolute -right-2 top-6 w-0 h-0 border-l-8 border-l-green-100 dark:border-l-green-900/30 border-t-8 border-t-transparent border-b-8 border-b-transparent"></div>
                        
                        <div className="flex items-start gap-3">
                          <div className="flex-1">
                            <p className="text-lg font-semibold text-gray-800 dark:text-white leading-relaxed">
                              {questions[currentStep].question}
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        {questions[currentStep].options.map((option, index) => (
                          <motion.button
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={formData.answers[currentStep] === option ? { 
                              opacity: 1, 
                              y: 0,
                              scale: [1, 1.02, 1],
                              boxShadow: ["0 4px 6px -1px rgba(0, 0, 0, 0.1)", "0 10px 15px -3px rgba(0, 0, 0, 0.1)", "0 4px 6px -1px rgba(0, 0, 0, 0.1)"]
                            } : { opacity: 1, y: 0 }}
                            transition={formData.answers[currentStep] === option ? 
                              { delay: index * 0.1, duration: 0.6, repeat: 2, repeatType: "reverse" } : 
                              { delay: index * 0.1 }
                            }
                            whileHover={{ scale: 1.02, x: 5 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleAnswerSelect(option)}
                            className={`w-full p-4 text-left rounded-xl border-2 transition-all duration-300 relative overflow-hidden ${
                              formData.answers[currentStep] === option
                                ? "border-green-500 bg-green-50 dark:bg-green-900/30 shadow-lg"
                                : "border-gray-200 dark:border-gray-600 hover:border-green-300 hover:bg-gray-50 dark:hover:bg-gray-700/50"
                            }`}
                          >
                            {/* Selection indicator background */}
                            {formData.answers[currentStep] === option && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                className="absolute inset-0 bg-gradient-to-r from-green-400/20 to-blue-400/20 rounded-xl"
                              />
                            )}
                            
                            <div className="flex items-center justify-between relative z-10">
                              <span className={`text-gray-700 dark:text-gray-200 font-medium ${
                                formData.answers[currentStep] === option ? "text-green-700 dark:text-green-300" : ""
                              }`}>
                                {option}
                              </span>
                              {formData.answers[currentStep] === option && (
                                <motion.div
                                  initial={{ scale: 0, rotate: -180 }}
                                  animate={{ scale: 1, rotate: 0 }}
                                  transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
                                  className="w-6 h-6 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg"
                                >
                                  <motion.span 
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                    className="text-white text-sm font-bold"
                                  >
                                    ✓
                                  </motion.span>
                                </motion.div>
                              )}
                            </div>
                            
                            {/* Ripple effect on selection */}
                            {formData.answers[currentStep] === option && (
                              <motion.div
                                initial={{ scale: 0, opacity: 0.8 }}
                                animate={{ scale: 2, opacity: 0 }}
                                transition={{ duration: 0.6 }}
                                className="absolute inset-0 bg-green-400/30 rounded-full"
                              />
                            )}
                          </motion.button>
                        ))}
                      </div>
                    </div>
                    
                    {/* Logo (Right Side) - Hidden on mobile */}
                    <div className="hidden lg:flex lg:w-auto flex-shrink-0 flex-col items-center">
                      <div className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-3xl p-4 shadow-xl border border-green-200/50 dark:border-green-700/30 backdrop-blur-sm">
                        <div className="flex flex-col items-center space-y-3">
                          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg ring-2 ring-green-100 dark:ring-green-800">
                            <img src="/logo.png" alt="FinEx Logo" className="w-8 h-8 object-contain" />
                          </div>
                          <div className="text-center space-y-1">
                            <div className="font-black text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600 text-sm tracking-wide">
                              FINEX-EDU
                            </div>
                            <div className="text-xs text-gray-600 dark:text-gray-300 font-medium">
                              Professional Ta'lim
                            </div>
                          </div>
                        </div>
                      </div>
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
