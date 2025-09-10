"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Moon, Sun, Phone, User, Send, ChevronRight, ChevronLeft, Sparkles } from "lucide-react"
import { useTheme } from "next-themes"
import { useRef } from "react"
import Logo from "@/components/Logo";

interface FormData {
  answers: string[]
  fullName: string
  phoneNumber: string
  location: string
}

// API response interface
interface ApiResponse {
  success: boolean
  message: string
  data?: {
    id: string
    submittedAt: string
  }
  errors?: string[]
}

const questions = [
  {
    question: "FinEx Edu bu yil 2 yoshda. Siz-chi, yoshingiz nechida?",
    options: ["15-18 - harakatni erta boshlaganlar", "19-23 - o'sish va o'zgarish davri", "24-30 - maqsadlari aniq va xarakati kuchli"],
  },
  {
    question: "Kurslarda online o'qiy olasizmi?",
    options: ["Ha, bemalol!", "Menga offline qulay, lekin onlineda ham o'qiy olaman", "Menga faqat offline qulay"],
  },
  {
    question: "Mutaxasislarimiz 9:00 dan 21:00 gacha xizmat ko'rsatadi. Siz bilan qachon bog'lansak bo'ladi?",
    options: ["Tushlikgacha", "Tushlikdan keyin"],
  },
  {
    question: "Qaysi yo'nalish sizni ko'proq qiziqtiradi?",
    options: ["Bugunoq - ortga yo'l yo'q, boshlayman!", "Shu hafta - o'ylayabman, lekin reja tayyor", "Aniq emas - lekin o'rganishim kerak", "Qiziqish bor - motivatsiya yo'q…"],
  },
  {
    question: "Bu dastur orqali oyiga qancha daromad qilmoqchisiz?",
    options: ["300-400$ - tajribangiz kamroq lekin motivatsiya berib turadi", "500-600$ - o'zini oqlaydigan", "700-800$ - haqiqiy expertning daromadi!"],
  },
]

// Mapping functions to convert survey answers to API field values
const mapAnswersToApiData = (answers: string[], fullName: string, phoneNumber: string) => {
  // Step 1: Age Range
  const ageRangeMap: { [key: string]: string } = {
    "15-18 - harakatni erta boshlaganlar": "15-18",
    "19-23 - o'sish va o'zgarish davri": "19-23",
    "24-30 - maqsadlari aniq va xarakati kuchli": "24-30"
  }

  // Step 2: Online Learning Preference
  const onlineLearningMap: { [key: string]: string } = {
    "Ha, bemalol!": "yes_easily",
    "Menga offline qulay, lekin onlineda ham o'qiy olaman": "offline_preferred_but_online_ok",
    "Menga faqat offline qulay": "offline_only"
  }

  // Step 3: Contact Time Preference
  const contactTimeMap: { [key: string]: string } = {
    "Tushlikgacha": "before_lunch",
    "Tushlikdan keyin": "after_lunch"
  }

  // Step 4: Learning Readiness
  const learningReadinessMap: { [key: string]: string } = {
    "Bugunoq - ortga yo'l yo'q, boshlayman!": "start_today",
    "Shu hafta - o'ylayabman, lekin reja tayyor": "this_week",
    "Aniq emas - lekin o'rganishim kerak": "not_sure_but_need_to_learn",
    "Qiziqish bor - motivatsiya yo'q…": "interested_but_no_motivation"
  }

  // Step 5: Income Expectation
  const incomeExpectationMap: { [key: string]: string } = {
    "300-400$ - tajribangiz kamroq lekin motivatsiya berib turadi": "300-400",
    "500-600$ - o'zini oqlaydigan": "500-600",
    "700-800$ - haqiqiy expertning daromadi!": "700-800"
  }

  // Convert phone number from +998-xx-xxx-xx-xx to +998XXXXXXXXX
  const cleanPhoneNumber = phoneNumber.replace(/-/g, '')

  return {
    ageRange: ageRangeMap[answers[0]] || "",
    onlineLearning: onlineLearningMap[answers[1]] || "",
    contactTime: contactTimeMap[answers[2]] || "",
    learningReadiness: learningReadinessMap[answers[3]] || "",
    incomeExpectation: incomeExpectationMap[answers[4]] || "",
    fullName: fullName.trim(),
    phoneNumber: cleanPhoneNumber
  }
}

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
      // Map form data to API format
      const apiData = mapAnswersToApiData(formData.answers, formData.fullName, formData.phoneNumber)
      
      const response = await fetch("https://api.pro-axmedov.uz/survey/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(apiData),
      })

      const result: ApiResponse = await response.json()

      if (result.success) {
        setIsComplete(true)
      } else {
        // Handle validation errors
        if (result.errors && result.errors.length > 0) {
          const errorMessage = result.errors.join('\n')
          alert(`Validation error:\n${errorMessage}`)
        } else {
          alert(`Error: ${result.message}`)
        }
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
      const isNameValid = formData.fullName.trim() !== ""
      // Validate phone number format: +998XXXXXXXXX (13 characters total)
      const cleanPhone = formData.phoneNumber.replace(/-/g, '')
      const isPhoneValid = cleanPhone.length === 13 && cleanPhone.startsWith("+998") && /^\+998\d{9}$/.test(cleanPhone)
      return isNameValid && isPhoneValid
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
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50 dark:from-slate-900 dark:via-blue-900 dark:to-indigo-900 relative overflow-hidden flex flex-col">
      {/* Yulduzli osmon fon */}
      <canvas ref={canvasRef} className="fixed inset-0 w-full h-full z-0 pointer-events-none" />
      
      {/* Header with controls */}
      <div className="relative z-10 flex justify-between items-center p-6 lg:px-8">
        {/* Admin Link - Only show in development */}
        {process.env.NODE_ENV === 'development' && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.open('/admin', '_blank')}
              className="backdrop-blur-md bg-white/30 dark:bg-black/30 border-white/20 hover:bg-white/40 dark:hover:bg-black/40 shadow-lg transition-all duration-300 hover:scale-105 text-xs"
            >
              Admin Panel
            </Button>
          </motion.div>
        )}
        
        {/* Theme Toggle */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Button
            variant="outline"
            size="icon"
            onClick={() => {
              console.log("Theme toggle clicked, current theme:", theme)
              setTheme(theme === "dark" ? "light" : "dark")
            }}
            className="backdrop-blur-md bg-white/30 dark:bg-black/30 border-white/20 hover:bg-white/40 dark:hover:bg-black/40 shadow-lg transition-all duration-300 hover:scale-105"
            disabled={!mounted}
          >
            {mounted && (theme === "dark" || theme === "system") ? 
              <Sun className="h-4 w-4 text-amber-500" /> : 
              <Moon className="h-4 w-4 text-indigo-600" />
            }
          </Button>
        </motion.div>
      </div>
      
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
            {/* Enhanced Confetti effect */}
            {[...Array(12)].map((_, i) => (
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
                  x: Math.cos(i * 30 * Math.PI / 180) * (100 + Math.random() * 50),
                  y: Math.sin(i * 30 * Math.PI / 180) * (100 + Math.random() * 50),
                  rotate: 360 + Math.random() * 180,
                  scale: [0, 1.2, 0]
                }}
                transition={{ 
                  duration: 1.8,
                  delay: i * 0.08,
                  ease: "easeOut"
                }}
                className="absolute"
              >
                <Sparkles className="w-5 h-5 text-gradient-to-r from-yellow-400 to-orange-500" />
              </motion.div>
            ))}
            
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 300, damping: 20 }}
              className="w-24 h-24 bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-2xl border-4 border-white/30"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 300, damping: 20 }}
                className="text-white text-3xl font-bold"
              >
                ✓
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Main Content Area */}
      <div className="flex-1 relative z-10 px-4 sm:px-6 lg:px-8 pb-6">
        {/* Progress Bar - Enhanced */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-7xl mx-auto mb-8"
        >
          <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-2 sm:gap-0">
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 bg-white/40 dark:bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm">
              Qadam {currentStep + 1} / {totalSteps}
            </span>
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 bg-white/40 dark:bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="relative bg-white/20 dark:bg-black/20 rounded-full h-3 backdrop-blur-sm border border-white/30 overflow-hidden">
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-500 rounded-full shadow-lg"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: progress / 100 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              style={{ transformOrigin: "left" }}
            />
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-white/30 to-transparent rounded-full"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: progress / 100 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
              style={{ transformOrigin: "left" }}
            />
          </div>
        </motion.div>
        
        {/* Content Layout */}
        <div className="flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto w-full">
          {/* Mobile Message Window - Show only on mobile, above the question */}
          {currentStep < questions.length && (
            <motion.div 
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="lg:hidden w-full mb-4"
            >
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/30 dark:border-gray-600/30 overflow-hidden transform hover:scale-[1.02] transition-all duration-300">
                {/* Mobile Window Header - Compact */}
                <div className="bg-gradient-to-r from-gray-50/90 to-gray-100/90 dark:from-gray-700/90 dark:to-gray-800/90 px-4 py-3 border-b border-gray-200/50 dark:border-gray-600/50 backdrop-blur-sm">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 bg-red-500 rounded-full"></div>
                      <div className="w-2.5 h-2.5 bg-yellow-500 rounded-full"></div>
                      <div className="w-2.5 h-2.5 bg-green-500 rounded-full"></div>
                    </div>
                    <span className="text-xs text-gray-600 dark:text-gray-400 font-semibold">Finex Edu</span>
                  </div>
                </div>
                
                {/* Mobile Message Content - Compact */}
                <div className="p-4">
                  <div className="bg-gradient-to-br from-emerald-50 to-blue-50 dark:from-emerald-900/30 dark:to-blue-900/30 rounded-xl p-4 border border-emerald-200/50 dark:border-emerald-700/50 relative">
                    <div className="flex items-start gap-3 mb-2">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                        <img src="/logo.png" alt="Finex Edu Logo" className="w-4 h-4 object-contain filter brightness-0 invert" />
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-gray-800 dark:text-white text-sm">Finex Edu</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">Yordamchi</div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                      Orzularingizga olib boradigan yo'lni tanlang!
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
          
          {/* Left Side - Question and Options */}
          <div className="flex-1">
            {/* Question */}
            {currentStep < questions.length && (
              <motion.h1 
                key={`question-${currentStep}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="text-xl sm:text-2xl lg:text-4xl xl:text-5xl font-bold bg-gradient-to-r from-gray-800 via-blue-800 to-purple-800 dark:from-white dark:via-blue-200 dark:to-purple-200 bg-clip-text text-transparent mb-6 lg:mb-8 leading-tight"
              >
                {questions[currentStep].question}
              </motion.h1>
            )}
            
            {/* Options Container */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="w-full"
            >
              <div className="backdrop-blur-xl bg-white/70 dark:bg-black/40 border border-white/40 dark:border-gray-600/40 shadow-2xl rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-10">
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
                    >
                      {/* Options Section */}
                      <div className="space-y-3 lg:space-y-4 mb-6 lg:mb-8">
                        {questions[currentStep].options.map((option, index) => (
                          <motion.button
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={formData.answers[currentStep] === option ? { 
                              opacity: 1, 
                              y: 0,
                              scale: [1, 1.02, 1],
                              boxShadow: ["0 4px 6px -1px rgba(0, 0, 0, 0.1)", "0 20px 25px -5px rgba(0, 0, 0, 0.1)", "0 4px 6px -1px rgba(0, 0, 0, 0.1)"]
                            } : { opacity: 1, y: 0 }}
                            transition={formData.answers[currentStep] === option ? 
                              { delay: index * 0.1, duration: 0.6, repeat: 2, repeatType: "reverse" } : 
                              { delay: index * 0.1 }
                            }
                            whileHover={{ scale: 1.02, x: 8 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleAnswerSelect(option)}
                            className={`w-full p-4 lg:p-6 text-left rounded-xl lg:rounded-2xl border-2 transition-all duration-300 relative overflow-hidden group ${
                              formData.answers[currentStep] === option
                                ? "border-emerald-500 bg-gradient-to-r from-emerald-50 to-blue-50 dark:from-emerald-900/30 dark:to-blue-900/30 shadow-xl"
                                : "border-gray-200/60 dark:border-gray-600/60 hover:border-emerald-300 hover:bg-gradient-to-r hover:from-gray-50 hover:to-blue-50 dark:hover:from-gray-700/50 dark:hover:to-blue-800/20 shadow-lg hover:shadow-xl"
                            }`}
                          >
                            {/* Selection indicator background */}
                            {formData.answers[currentStep] === option && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 via-blue-400/20 to-purple-400/20 rounded-xl lg:rounded-2xl"
                              />
                            )}
                            
                            <div className="flex items-center justify-between relative z-10">
                              <span className={`text-base lg:text-lg font-semibold ${
                                formData.answers[currentStep] === option 
                                  ? "text-emerald-700 dark:text-emerald-300" 
                                  : "text-gray-700 dark:text-gray-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400"
                              } transition-colors duration-300`}>
                                {option}
                              </span>
                              {formData.answers[currentStep] === option && (
                                <motion.div
                                  initial={{ scale: 0, rotate: -180 }}
                                  animate={{ scale: 1, rotate: 0 }}
                                  transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
                                  className="w-7 h-7 lg:w-8 lg:h-8 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full flex items-center justify-center shadow-xl border-2 border-white/50"
                                >
                                  <motion.span 
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                    className="text-white text-base lg:text-lg font-bold"
                                  >
                                    ✓
                                  </motion.span>
                                </motion.div>
                              )}
                            </div>
                            
                            {/* Enhanced Ripple effect */}
                            {formData.answers[currentStep] === option && (
                              <motion.div
                                initial={{ scale: 0, opacity: 0.8 }}
                                animate={{ scale: 3, opacity: 0 }}
                                transition={{ duration: 0.8 }}
                                className="absolute inset-0 bg-gradient-to-r from-emerald-400/40 via-blue-400/40 to-purple-400/40 rounded-full"
                              />
                            )}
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
                      <h3 className="text-xl lg:text-2xl font-bold mb-6 lg:mb-8 text-gray-800 dark:text-white text-center">Aloqa ma'lumotlari</h3>
                      <div className="space-y-4 lg:space-y-6 max-w-md mx-auto mb-6 lg:mb-8">
                        <div>
                          <Label htmlFor="fullName" className="flex items-center gap-2 lg:gap-3 mb-2 lg:mb-3 text-base lg:text-lg font-semibold text-gray-700 dark:text-gray-300">
                            <User className="h-4 w-4 lg:h-5 lg:w-5 text-blue-600 dark:text-blue-400" />
                            To'liq ism
                          </Label>
                          <Input
                            id="fullName"
                            value={formData.fullName}
                            onChange={(e) => setFormData((prev) => ({ ...prev, fullName: e.target.value }))}
                            placeholder="Ismingizni kiriting"
                            className="backdrop-blur-sm bg-white/60 dark:bg-black/30 border-2 border-gray-300/50 dark:border-gray-600/50 rounded-xl h-12 lg:h-14 text-base lg:text-lg focus:border-blue-500 transition-all duration-300"
                          />
                        </div>
                        <div>
                          <Label htmlFor="phoneNumber" className="flex items-center gap-2 lg:gap-3 mb-2 lg:mb-3 text-base lg:text-lg font-semibold text-gray-700 dark:text-gray-300">
                            <Phone className="h-4 w-4 lg:h-5 lg:w-5 text-green-600 dark:text-green-400" />
                            Telefon raqam
                          </Label>
                          <Input
                            id="phoneNumber"
                            value={formData.phoneNumber}
                            onChange={(e) => {
                              let value = e.target.value.replace(/\D/g, '') // Remove all non-digits
                              
                              // If user starts typing without +998, add it automatically
                              if (value.length > 0 && !value.startsWith('998')) {
                                if (value.startsWith('9')) {
                                  value = '998' + value
                                } else if (value.length <= 12) {
                                  value = '998' + value
                                }
                              }
                              
                              // Limit to 12 digits (998 + 9 digits)
                              if (value.length > 12) {
                                value = value.substring(0, 12)
                              }
                              
                              // Format the number
                              let formattedValue = ''
                              if (value.length > 0) {
                                formattedValue = '+998'
                                if (value.length > 3) {
                                  formattedValue += '-' + value.substring(3, 5)
                                }
                                if (value.length > 5) {
                                  formattedValue += '-' + value.substring(5, 8)
                                }
                                if (value.length > 8) {
                                  formattedValue += '-' + value.substring(8, 10)
                                }
                                if (value.length > 10) {
                                  formattedValue += '-' + value.substring(10, 12)
                                }
                              }
                              
                              setFormData((prev) => ({ ...prev, phoneNumber: formattedValue }))
                            }}
                            placeholder="+998-xx-xxx-xx-xx"
                            className="backdrop-blur-sm bg-white/60 dark:bg-black/30 border-2 border-gray-300/50 dark:border-gray-600/50 rounded-xl h-12 lg:h-14 text-base lg:text-lg focus:border-green-500 transition-all duration-300"
                            maxLength={17} // +998-xx-xxx-xx-xx = 17 characters
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Navigation Buttons */}
                <div className="flex justify-between items-center gap-3 lg:gap-4">
                  <Button
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentStep === 0}
                    className="backdrop-blur-sm bg-white/40 dark:bg-black/40 border-2 border-white/50 hover:bg-white/60 dark:hover:bg-black/60 px-4 lg:px-6 py-2 lg:py-3 text-base lg:text-lg font-semibold rounded-lg lg:rounded-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
                  >
                    <ChevronLeft className="h-4 w-4 lg:h-5 lg:w-5 mr-1 lg:mr-2" />
                    Orqaga
                  </Button>

                  {currentStep < questions.length ? (
                    <Button
                      onClick={handleNext}
                      disabled={!isCurrentStepValid()}
                      className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 hover:from-blue-700 hover:via-purple-700 hover:to-blue-800 text-white px-6 lg:px-8 py-2 lg:py-3 text-base lg:text-lg font-semibold rounded-lg lg:rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
                    >
                      Keyingi
                      <ChevronRight className="h-4 w-4 lg:h-5 lg:w-5 ml-1 lg:ml-2" />
                    </Button>
                  ) : (
                    <Button
                      onClick={handleSubmit}
                      disabled={!isCurrentStepValid() || isSubmitting}
                      className="bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 hover:from-emerald-700 hover:via-blue-700 hover:to-purple-700 text-white px-6 lg:px-8 py-2 lg:py-3 text-base lg:text-lg font-semibold rounded-lg lg:rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
                    >
                      {isSubmitting ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                          className="w-4 h-4 lg:w-5 lg:h-5 border-2 border-white border-t-transparent rounded-full mr-2 lg:mr-3"
                        />
                      ) : (
                        <Send className="h-4 w-4 lg:h-5 lg:w-5 mr-2 lg:mr-3" />
                      )}
                      {isSubmitting ? "Yuborilmoqda..." : "Yuborish"}
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Right Side - Desktop Message Window Card */}
          {currentStep < questions.length && (
            <motion.div 
              initial={{ opacity: 0, x: 20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="hidden lg:flex w-96 xl:w-[28rem] flex-shrink-0"
            >
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/30 dark:border-gray-600/30 overflow-hidden h-fit transform hover:scale-[1.02] transition-all duration-300">
                {/* Window Header */}
                <div className="bg-gradient-to-r from-gray-50/90 to-gray-100/90 dark:from-gray-700/90 dark:to-gray-800/90 px-6 py-4 border-b border-gray-200/50 dark:border-gray-600/50 backdrop-blur-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full shadow-sm"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full shadow-sm"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full shadow-sm"></div>
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-400 font-semibold tracking-wide">Finex Edu</span>
                  </div>
                </div>
                
                {/* Message Content */}
                <div className="p-6">
                  <div className="bg-gradient-to-br from-emerald-50 to-blue-50 dark:from-emerald-900/30 dark:to-blue-900/30 rounded-2xl p-5 border border-emerald-200/50 dark:border-emerald-700/50 relative shadow-inner">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg border-2 border-white/50">
                        <img src="/logo.png" alt="Finex Edu Logo" className="w-6 h-6 object-contain filter brightness-0 invert" />
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-gray-800 dark:text-white text-base">Finex Edu</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Yordamchi</div>
                      </div>
                    </div>
                    <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
                      Orzularingizga olib boradigan yo'lni tanlang!
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
