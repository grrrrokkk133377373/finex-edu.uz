"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  LogOut, 
  Users, 
  Phone, 
  RefreshCw,
  Trash2,
  RotateCcw,
  Trash,
  Archive
} from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"

interface SurveyResponse {
  _id: string
  ageRange: string
  onlineLearning: string
  contactTime: string
  learningReadiness: string
  incomeExpectation: string
  fullName: string
  phoneNumber: string
  ipAddress: string
  userAgent: string
  submittedAt: string
  createdAt: string
  updatedAt: string
  deleted?: boolean
  deletedAt?: string
}

interface ApiResponse {
  success: boolean
  count: number
  data: SurveyResponse[]
}

// Mapping functions to display human-readable options
const getAgeRangeLabel = (value: string) => {
  const map: { [key: string]: string } = {
    "15-18": "15-18 - harakatni erta boshlaganlar",
    "19-23": "19-23 - o'sish va o'zgarish davri", 
    "24-30": "24-30 - maqsadlari aniq va xarakati kuchli"
  }
  return map[value] || value
}

const getOnlineLearningLabel = (value: string) => {
  const map: { [key: string]: string } = {
    "yes_easily": "Ha, bemalol!",
    "offline_preferred_but_online_ok": "Menga offline qulay, lekin onlineda ham o'qiy olaman",
    "offline_only": "Menga faqat offline qulay"
  }
  return map[value] || value
}

const getContactTimeLabel = (value: string) => {
  const map: { [key: string]: string } = {
    "before_lunch": "Tushlikgacha",
    "after_lunch": "Tushlikdan keyin"
  }
  return map[value] || value
}

const getLearningReadinessLabel = (value: string) => {
  const map: { [key: string]: string } = {
    "start_today": "Bugunoq - ortga yo'l yo'q, boshlayman!",
    "this_week": "Shu hafta - o'ylayabman, lekin reja tayyor",
    "not_sure_but_need_to_learn": "Aniq emas - lekin o'rganishim kerak",
    "interested_but_no_motivation": "Qiziqish bor - motivatsiya yo'q..."
  }
  return map[value] || value
}

const getIncomeExpectationLabel = (value: string) => {
  const map: { [key: string]: string } = {
    "300-400": "300-400$ - tajribangiz kamroq lekin motivatsiya berib turadi",
    "500-600": "500-600$ - o'zini oqlaydigan",
    "700-800": "700-800$ - haqiqiy expertning daromadi!"
  }
  return map[value] || value
}

export default function AdminDashboard() {
  const [responses, setResponses] = useState<SurveyResponse[]>([])
  const [deletedResponses, setDeletedResponses] = useState<SurveyResponse[]>([])
  const [dataLoading, setDataLoading] = useState(true)
  const [deletedLoading, setDeletedLoading] = useState(false)
  const [error, setError] = useState("")
  const [refreshing, setRefreshing] = useState(false)
  const [activeTab, setActiveTab] = useState("active")
  const { user, logout, loading } = useAuth()
  const router = useRouter()

  const fetchResponses = async () => {
    if (!user?.token) return

    try {
      const response = await fetch('https://api.pro-axmedov.uz/survey/responses', {
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json',
        },
      })

      const data: ApiResponse = await response.json()

      if (data.success) {
        setResponses(data.data)
        setError("")
      } else {
        setError("Failed to fetch responses")
      }
    } catch (error) {
      console.error('Error fetching responses:', error)
      setError("Network error. Please try again.")
    } finally {
      setDataLoading(false)
      setRefreshing(false)
    }
  }

  const fetchDeletedResponses = async () => {
    if (!user?.token) return

    setDeletedLoading(true)
    try {
      const response = await fetch('https://api.pro-axmedov.uz/survey/deleted', {
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json',
        },
      })

      const data: ApiResponse = await response.json()

      if (data.success) {
        setDeletedResponses(data.data)
        setError("")
      } else {
        setError("Failed to fetch deleted responses")
      }
    } catch (error) {
      console.error('Error fetching deleted responses:', error)
      setError("Network error. Please try again.")
    } finally {
      setDeletedLoading(false)
    }
  }

  useEffect(() => {
    console.log('Dashboard useEffect - user:', user, 'loading:', loading)
      if (!loading && !user) {
        console.log('No user found, redirecting to login')
        router.push('/admin/login')
        return
      }
    if (user) {
      console.log('User found, fetching responses')
      fetchResponses()
    }
  }, [user, loading, router])

  useEffect(() => {
    if (activeTab === 'deleted' && user) {
      fetchDeletedResponses()
    }
  }, [activeTab, user])

  const handleRefresh = () => {
    setRefreshing(true)
    fetchResponses()
  }

  const handleDelete = async (responseId: string) => {
    if (!user?.token) return
    
    if (!confirm('Are you sure you want to delete this response?')) {
      return
    }

    try {
      const response = await fetch(`https://api.pro-axmedov.uz/survey/delete/${responseId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json',
        },
      })

      if (response.ok) {
        // Remove the deleted response from the active list
        setResponses(prev => prev.filter(r => r._id !== responseId))
        setError("")
        // Refresh deleted responses if we're on that tab
        if (activeTab === 'deleted') {
          fetchDeletedResponses()
        }
      } else {
        setError("Failed to delete response")
      }
    } catch (error) {
      console.error('Error deleting response:', error)
      setError("Network error. Please try again.")
    }
  }

  const handleRestore = async (responseId: string) => {
    if (!user?.token) return
    
    if (!confirm('Are you sure you want to restore this response?')) {
      return
    }

    try {
      const response = await fetch(`https://api.pro-axmedov.uz/survey/restore/${responseId}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json',
        },
      })

      if (response.ok) {
        // Remove the restored response from deleted list
        setDeletedResponses(prev => prev.filter(r => r._id !== responseId))
        setError("")
        // Refresh active responses
        fetchResponses()
      } else {
        setError("Failed to restore response")
      }
    } catch (error) {
      console.error('Error restoring response:', error)
      setError("Network error. Please try again.")
    }
  }

  const handleLogout = () => {
    logout()
    router.push('/admin/login')
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('uz-UZ', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading || dataLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">{loading ? 'Loading...' : 'Loading responses...'}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Survey Responses</h1>
              <Badge variant="secondary" className="ml-3">
                {responses.length} responses
              </Badge>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                onClick={handleRefresh}
                disabled={refreshing}
                variant="outline"
                size="sm"
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button
                onClick={handleLogout}
                variant="outline"
                size="sm"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <Alert className="mb-6">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="active" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Active ({responses.length})
            </TabsTrigger>
            <TabsTrigger value="deleted" className="flex items-center gap-2">
              <Archive className="w-4 h-4" />
              Deleted ({deletedResponses.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="mt-6">
            {responses.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No active responses</h3>
                  <p className="text-gray-500">Survey responses will appear here once users start submitting them.</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {responses.map((response, index) => (
              <motion.div
                key={response._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{response.fullName}</CardTitle>
                        <p className="text-sm text-gray-500 flex items-center mt-1">
                          <Phone className="w-4 h-4 mr-1" />
                          {response.phoneNumber}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-sm text-gray-500">Submitted</p>
                          <p className="text-sm font-medium">{formatDate(response.submittedAt)}</p>
                        </div>
                        <Button
                          onClick={() => handleDelete(response._id)}
                          variant="outline"
                          size="sm"
                          className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700">Age Range</label>
                        <p className="text-sm text-gray-900 mt-1">
                          {getAgeRangeLabel(response.ageRange)}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Online Learning</label>
                        <p className="text-sm text-gray-900 mt-1">
                          {getOnlineLearningLabel(response.onlineLearning)}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Contact Time</label>
                        <p className="text-sm text-gray-900 mt-1">
                          {getContactTimeLabel(response.contactTime)}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Learning Readiness</label>
                        <p className="text-sm text-gray-900 mt-1">
                          {getLearningReadinessLabel(response.learningReadiness)}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Income Expectation</label>
                        <p className="text-sm text-gray-900 mt-1">
                          {getIncomeExpectationLabel(response.incomeExpectation)}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">IP Address</label>
                        <p className="text-sm text-gray-900 mt-1 font-mono">
                          {response.ipAddress}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="deleted" className="mt-6">
            {deletedLoading ? (
              <div className="text-center py-12">
                <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-gray-600">Loading deleted responses...</p>
              </div>
            ) : deletedResponses.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <Archive className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No deleted responses</h3>
                  <p className="text-gray-500">Deleted responses will appear here.</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {deletedResponses.map((response, index) => (
                  <motion.div
                    key={response._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="hover:shadow-lg transition-shadow border-red-200 bg-red-50/30">
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-lg text-red-800">{response.fullName}</CardTitle>
                            <p className="text-sm text-red-600 flex items-center mt-1">
                              <Phone className="w-4 h-4 mr-1" />
                              {response.phoneNumber}
                            </p>
                            <p className="text-xs text-red-500 mt-1">
                              Deleted: {formatDate(response.deletedAt || response.updatedAt)}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="text-right">
                              <p className="text-sm text-red-600">Submitted</p>
                              <p className="text-sm font-medium text-red-700">{formatDate(response.submittedAt)}</p>
                            </div>
                            <div className="flex gap-1">
                              <Button
                                onClick={() => handleRestore(response._id)}
                                variant="outline"
                                size="sm"
                                className="text-green-600 hover:text-green-700 hover:bg-green-50 border-green-200"
                              >
                                <RotateCcw className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          <div>
                            <label className="text-sm font-medium text-gray-700">Age Range</label>
                            <p className="text-sm text-gray-900 mt-1">
                              {getAgeRangeLabel(response.ageRange)}
                            </p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-700">Online Learning</label>
                            <p className="text-sm text-gray-900 mt-1">
                              {getOnlineLearningLabel(response.onlineLearning)}
                            </p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-700">Contact Time</label>
                            <p className="text-sm text-gray-900 mt-1">
                              {getContactTimeLabel(response.contactTime)}
                            </p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-700">Learning Readiness</label>
                            <p className="text-sm text-gray-900 mt-1">
                              {getLearningReadinessLabel(response.learningReadiness)}
                            </p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-700">Income Expectation</label>
                            <p className="text-sm text-gray-900 mt-1">
                              {getIncomeExpectationLabel(response.incomeExpectation)}
                            </p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-700">IP Address</label>
                            <p className="text-sm text-gray-900 mt-1 font-mono">
                              {response.ipAddress}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
