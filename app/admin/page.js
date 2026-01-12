'use client'

import { useState, useEffect } from 'react'
import { Phone, CheckCircle, Clock, LogOut, RefreshCw, Send, ArrowLeft, Tv, Search, Bell } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState('')
  const [leads, setLeads] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [testNotificationStatus, setTestNotificationStatus] = useState(null)

  // Check if already authenticated (session)
  useEffect(() => {
    const session = sessionStorage.getItem('admin_authenticated')
    if (session === 'true') {
      setIsAuthenticated(true)
    }
  }, [])

  // Fetch leads when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchLeads()
    }
  }, [isAuthenticated])

  const handleLogin = async (e) => {
    e.preventDefault()
    setAuthError('')

    try {
      const response = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setIsAuthenticated(true)
        sessionStorage.setItem('admin_authenticated', 'true')
      } else {
        setAuthError(data.error || 'Invalid password')
      }
    } catch (error) {
      setAuthError('Authentication failed. Please try again.')
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    sessionStorage.removeItem('admin_authenticated')
    setPassword('')
  }

  const fetchLeads = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/leads')
      const data = await response.json()
      if (response.ok) {
        setLeads(data)
      }
    } catch (error) {
      console.error('Failed to fetch leads:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateLeadStatus = async (id, status) => {
    try {
      const response = await fetch(`/api/leads/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      })

      if (response.ok) {
        setLeads(leads.map(lead => 
          lead.id === id ? { ...lead, status } : lead
        ))
      }
    } catch (error) {
      console.error('Failed to update lead:', error)
    }
  }

  const sendTestNotification = async () => {
    setTestNotificationStatus({ loading: true })
    try {
      const response = await fetch('/api/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Test User',
          phone: '+91 12345 67890',
          tvModel: 'Test TV Model',
          issue: 'This is a test notification from the admin panel',
          location: 'Test Location'
        })
      })

      const data = await response.json()
      
      if (response.ok) {
        setTestNotificationStatus({ success: true, message: data.message || 'Test notification sent!' })
      } else {
        setTestNotificationStatus({ error: true, message: data.error || 'Failed to send notification' })
      }
    } catch (error) {
      setTestNotificationStatus({ error: true, message: 'Network error occurred' })
    }

    // Clear status after 3 seconds
    setTimeout(() => setTestNotificationStatus(null), 3000)
  }

  // Filter leads based on search and status
  const filteredLeads = leads.filter(lead => {
    const matchesSearch = !searchQuery || 
      lead.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.phone?.includes(searchQuery) ||
      lead.tvModel?.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesStatus = filterStatus === 'all' || lead.status === filterStatus
    
    return matchesSearch && matchesStatus
  })

  // Stats
  const stats = {
    total: leads.length,
    new: leads.filter(l => l.status === 'new').length,
    done: leads.filter(l => l.status === 'done').length
  }

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md border border-gray-200 shadow-lg">
          <CardHeader className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Tv className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">InstaFixHome</span>
            </div>
            <CardTitle className="text-gray-900">Admin Login</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              
              {authError && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                  {authError}
                </div>
              )}

              <Button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold"
              >
                Login
              </Button>

              <a 
                href="/"
                className="flex items-center justify-center gap-2 text-gray-500 hover:text-blue-600 transition-colors text-sm mt-4"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Website
              </a>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Admin Dashboard
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Tv className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-gray-900">Admin Panel</span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={fetchLeads}
                className="text-gray-600 hover:text-blue-600"
              >
                <RefreshCw className={`h-5 w-5 ${loading ? 'animate-spin' : ''}`} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleLogout}
                className="text-gray-600 hover:text-red-600"
              >
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <Card className="border border-gray-200">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              <p className="text-xs text-gray-500">Total Leads</p>
            </CardContent>
          </Card>
          <Card className="border border-gray-200">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-yellow-600">{stats.new}</p>
              <p className="text-xs text-gray-500">New</p>
            </CardContent>
          </Card>
          <Card className="border border-gray-200">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-green-600">{stats.done}</p>
              <p className="text-xs text-gray-500">Done</p>
            </CardContent>
          </Card>
        </div>

        {/* Test Notification Button */}
        <Card className="border border-gray-200 mb-6">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <Bell className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-gray-900 font-medium">Telegram Notifications</p>
                  <p className="text-xs text-gray-500">Test your Telegram bot integration</p>
                </div>
              </div>
              <Button
                size="sm"
                onClick={sendTestNotification}
                disabled={testNotificationStatus?.loading}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                {testNotificationStatus?.loading ? (
                  <RefreshCw className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Test
                  </>
                )}
              </Button>
            </div>
            {testNotificationStatus && !testNotificationStatus.loading && (
              <div className={`mt-3 p-2 rounded text-sm ${
                testNotificationStatus.success 
                  ? 'bg-green-50 text-green-700' 
                  : 'bg-red-50 text-red-700'
              }`}>
                {testNotificationStatus.message}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Search and Filter */}
        <div className="flex gap-3 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search leads..."
              className="pl-10 border-gray-300"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 rounded-lg border border-gray-300 text-gray-700 text-sm bg-white"
          >
            <option value="all">All</option>
            <option value="new">New</option>
            <option value="done">Done</option>
          </select>
        </div>

        {/* Leads List */}
        <div className="space-y-4">
          {loading && leads.length === 0 ? (
            <div className="text-center py-12">
              <RefreshCw className="h-8 w-8 text-blue-600 animate-spin mx-auto mb-4" />
              <p className="text-gray-500">Loading leads...</p>
            </div>
          ) : filteredLeads.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">
                {leads.length === 0 ? 'No leads yet' : 'No matching leads found'}
              </p>
            </div>
          ) : (
            filteredLeads.map((lead) => (
              <Card key={lead.id} className="border border-gray-200 overflow-hidden">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">{lead.name}</h3>
                      <p className="text-sm text-gray-500">{lead.tvModel}</p>
                    </div>
                    <Badge 
                      className={lead.status === 'done' 
                        ? 'bg-green-100 text-green-700 border-green-200' 
                        : 'bg-yellow-100 text-yellow-700 border-yellow-200'
                      }
                    >
                      {lead.status === 'done' ? (
                        <><CheckCircle className="h-3 w-3 mr-1" /> Done</>
                      ) : (
                        <><Clock className="h-3 w-3 mr-1" /> New</>
                      )}
                    </Badge>
                  </div>

                  <p className="text-sm text-gray-700 mb-2">
                    <span className="text-gray-500">Issue:</span> {lead.issue}
                  </p>
                  <p className="text-sm text-gray-700 mb-4">
                    <span className="text-gray-500">Location:</span> {lead.location}
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    {/* Call Button - Opens Phone Dialer */}
                    <a 
                      href={`tel:${lead.phone}`}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors font-medium"
                    >
                      <Phone className="h-4 w-4" />
                      {lead.phone}
                    </a>

                    {/* Status Toggle */}
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => updateLeadStatus(lead.id, lead.status === 'new' ? 'done' : 'new')}
                      className={lead.status === 'done' 
                        ? 'text-yellow-600 hover:text-yellow-700 hover:bg-yellow-50' 
                        : 'text-green-600 hover:text-green-700 hover:bg-green-50'
                      }
                    >
                      {lead.status === 'done' ? 'Mark as New' : 'Mark as Done'}
                    </Button>
                  </div>

                  {/* Timestamp */}
                  <p className="text-xs text-gray-400 mt-3">
                    {new Date(lead.createdAt).toLocaleString()}
                  </p>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
