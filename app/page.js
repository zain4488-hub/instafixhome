'use client'

import { useState } from 'react'
import { Phone, MapPin, Tv, CheckCircle, Clock, Truck, Shield, ChevronRight, Menu, X, ChevronDown, Wrench, Zap, Wifi, Volume2, MonitorOff, Smartphone, Settings, Cable, Power, Palette, Sun, Play, Gauge } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    area: '',
    tvBrand: '',
    issueCategory: '',
    contactTime: '',
    message: '',
    consent: false
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.consent) {
      setSubmitStatus({ type: 'error', message: 'Please agree to be contacted.' })
      return
    }
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          location: formData.area,
          tvModel: formData.tvBrand,
          issue: `${formData.issueCategory} | Contact: ${formData.contactTime} | ${formData.message}`
        })
      })

      const data = await response.json()

      if (response.ok) {
        setSubmitStatus({ type: 'success', message: 'Thank you! We will contact you shortly to schedule your free pickup.' })
        setFormData({ name: '', phone: '', area: '', tvBrand: '', issueCategory: '', contactTime: '', message: '', consent: false })
      } else {
        setSubmitStatus({ type: 'error', message: data.error || 'Something went wrong. Please try again.' })
      }
    } catch (error) {
      setSubmitStatus({ type: 'error', message: 'Network error. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const scrollToForm = () => {
    document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' })
  }

  const tvIssues = [
    { icon: Power, title: 'TV Not Turning On', desc: 'Power supply and board issues preventing your TV from starting' },
    { icon: MonitorOff, title: 'No Picture, Black Screen', desc: 'Screen displaying nothing despite power being on' },
    { icon: Wrench, title: 'Lines on Screen', desc: 'Vertical or horizontal lines affecting picture quality' },
    { icon: Palette, title: 'Flickering or Odd Colours', desc: 'Screen flashing or displaying incorrect color patterns' },
    { icon: Sun, title: 'Backlight Issue', desc: 'Dim or completely dark screen with faint images visible' },
    { icon: Volume2, title: 'No Sound', desc: 'Picture works but no audio output from speakers' },
    { icon: Play, title: 'Screen Freeze or Stuck on Logo', desc: 'TV hangs during startup or normal operation' },
    { icon: Cable, title: 'HDMI or Port Issue', desc: 'Connection problems with external devices and cables' },
    { icon: Settings, title: 'Remote Not Working', desc: 'Remote control malfunction or sensor problems' },
    { icon: Wifi, title: 'Wi-Fi Not Connecting', desc: 'Smart TV unable to connect to wireless network' },
    { icon: Smartphone, title: 'Apps Not Opening', desc: 'Smart TV apps crashing or failing to launch' },
    { icon: Gauge, title: 'Slow or Lagging TV', desc: 'Poor performance and delayed response on smart TVs' }
  ]

  const primaryBrands = ['Samsung', 'LG', 'OnePlus', 'Sony', 'Micromax', 'Kodak', 'Sansui', 'Toshiba', 'TCL']
  const secondaryBrands = ['Panasonic', 'Xiaomi (Mi)', 'Vu', 'Haier', 'Philips', 'BPL', 'Videocon', 'Thomson', '& More']

  const processSteps = [
    { step: 1, title: 'Share Details', desc: 'Fill out our form with your TV issue, brand, and preferred contact time. Our team will reach out promptly to understand your requirements.' },
    { step: 2, title: 'Free Pickup Scheduled**', desc: 'Once confirmed, we\'ll arrange a convenient time for free pickup from your location anywhere in Bengaluru. Your TV will be handled with utmost care.' },
    { step: 3, title: 'Diagnosis and Approval', desc: 'Our technicians will conduct a thorough diagnosis and share a transparent estimate with you. Repair work begins only after your approval.' },
    { step: 4, title: 'Repair and Drop with Warranty**', desc: 'After successful repair and quality testing, we\'ll deliver your TV back to your doorstep with a 6 months service warranty.' }
  ]

  const faqs = [
    { q: 'Do you provide free pickup & drop?', a: 'Yes, we provide free pickup & drop** service across all areas of Bengaluru under specific terms & conditions. After you submit your request, we\'ll schedule a convenient pickup time and collect your TV from your doorstep. Once repaired, we\'ll deliver it back to you at no additional charge.' },
    { q: 'What areas in Bengaluru do you cover?', a: 'We serve all areas of Bengaluru including Koramangala, Indiranagar, Whitefield, Electronic City, HSR Layout, Marathahalli, Jayanagar, BTM Layout, Yelahanka, Hebbal, and all other localities. Our service is exclusively for Bengaluru residents.' },
    { q: 'What warranty do you provide?', a: 'We provide a 6 months service warranty** on all repairs under specific terms & conditions. This warranty covers the repair work done by our technicians. If you face any issues related to the repaired component within the warranty period, we\'ll fix it at no extra cost.' },
    { q: 'How do you share estimates?', a: 'After picking up your TV, our technicians perform a thorough diagnosis. We\'ll contact you via phone or WhatsApp with a detailed estimate including the issue, required repairs, and total cost. Repair work begins only after you approve the estimate, ensuring complete transparency.' },
    { q: 'Do you repair Smart TVs and LED/LCD TVs?', a: 'Yes, we repair all types of TVs including LED, LCD, Smart TVs, OLED, and QLED models. Our technicians are trained to handle modern smart TV issues like app problems, Wi-Fi connectivity, software updates, as well as traditional hardware issues like screen, backlight, and sound problems.' },
    { q: 'What if my TV is not repairable?', a: 'If our technicians determine that your TV cannot be repaired economically (for example, if the repair cost exceeds the TV\'s value), we\'ll inform you honestly. In such cases, we\'ll return your TV without charging any diagnostic or pickup fees. Our goal is to provide honest, transparent service.' }
  ]

  const issueCategories = [
    'TV not turning on',
    'No picture, black screen',
    'Lines on screen',
    'Flickering or odd colours',
    'Backlight issue',
    'No sound',
    'Screen freeze or stuck on logo',
    'HDMI or port issue',
    'Remote not working',
    'Wi-Fi not connecting',
    'Apps not opening',
    'Slow or lagging TV',
    'Other issue'
  ]

  const timeSlots = [
    'Morning (9 AM - 12 PM)',
    'Afternoon (12 PM - 3 PM)',
    'Evening (3 PM - 6 PM)',
    'Night (6 PM - 9 PM)',
    'Anytime'
  ]

  const allBrands = ['Samsung', 'LG', 'OnePlus', 'Sony', 'Micromax', 'Kodak', 'Sansui', 'Toshiba', 'TCL', 'Panasonic', 'Xiaomi (Mi)', 'Vu', 'Haier', 'Philips', 'BPL', 'Videocon', 'Thomson', 'Other']

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Tv className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">InstaFixHome</span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#issues" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Common Issues</a>
              <a href="#brands" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Brands</a>
              <a href="#process" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Process</a>
              <a href="#faq" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">FAQ</a>
              <a href="tel:+919353264367" className="flex items-center gap-2 text-blue-600 font-semibold">
                <Phone className="h-4 w-4" />
                +91 93532 64367
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-gray-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-100">
              <div className="flex flex-col gap-4">
                <a href="#issues" className="text-gray-600 hover:text-blue-600 transition-colors font-medium" onClick={() => setMobileMenuOpen(false)}>Common Issues</a>
                <a href="#brands" className="text-gray-600 hover:text-blue-600 transition-colors font-medium" onClick={() => setMobileMenuOpen(false)}>Brands</a>
                <a href="#process" className="text-gray-600 hover:text-blue-600 transition-colors font-medium" onClick={() => setMobileMenuOpen(false)}>Process</a>
                <a href="#faq" className="text-gray-600 hover:text-blue-600 transition-colors font-medium" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
                <a href="tel:+919353264367" className="flex items-center gap-2 text-blue-600 font-semibold">
                  <Phone className="h-4 w-4" />
                  +91 93532 64367
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            {/* Main Headline */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight text-gray-900">
              Professional TV Repair & Service in Bengaluru
            </h1>

            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Your TV deserves expert care and careful handling. We provide reliable repair services with <strong>free pickup & drop**</strong> and <strong>6 months service warranty**</strong> across all areas of Bengaluru.
            </p>

            {/* Feature Badges */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700">
                <Shield className="h-4 w-4" />
                <span className="text-sm font-semibold">6 Months Warranty**</span>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-green-700">
                <Truck className="h-4 w-4" />
                <span className="text-sm font-semibold">Free Pickup & Drop**</span>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-700">
                <Clock className="h-4 w-4" />
                <span className="text-sm font-semibold">9 AM - 9 PM Daily</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={scrollToForm}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-6 text-lg rounded-xl"
              >
                Book Free Pickup
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-6 text-lg rounded-xl"
                asChild
              >
                <a href="tel:+919353264367">
                  <Phone className="mr-2 h-5 w-5" />
                  Call Now
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: MapPin, title: 'Bengaluru Only', desc: 'Serving all areas of Bengaluru with dedicated local service' },
              { icon: Truck, title: 'Free Pickup & Drop**', desc: 'Convenient doorstep service at no extra cost' },
              { icon: Shield, title: '6 Months Warranty**', desc: 'Service warranty on all repairs for your peace of mind' },
              { icon: CheckCircle, title: 'Transparent Diagnosis', desc: 'Clear estimates and approval before any repair work' }
            ].map((feature, index) => (
              <div key={index} className="text-center p-4">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Common TV Issues Section */}
      <section id="issues" className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Common TV Issues We Fix</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Expert solutions for all your TV problems across Bengaluru
            </p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {tvIssues.map((issue, index) => (
              <Card key={index} className="border border-gray-200 hover:shadow-md transition-shadow bg-white">
                <CardHeader className="pb-2">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center mb-3">
                    <issue.icon className="h-5 w-5 text-blue-600" />
                  </div>
                  <CardTitle className="text-base text-gray-900">{issue.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600">{issue.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section id="brands" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">TV Brands We Service</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Expert repair for all major TV brands in Bengaluru
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Primary Brands */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">Primary Brands</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {primaryBrands.map((brand, index) => (
                  <span key={index} className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full font-medium text-sm">
                    {brand}
                  </span>
                ))}
              </div>
            </div>

            {/* Secondary Brands */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">Also Supported</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {secondaryBrands.map((brand, index) => (
                  <span key={index} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm">
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Our Professional Service Process</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A transparent and efficient repair journey
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {processSteps.map((step, index) => (
                <div key={index} className="flex gap-4 p-6 bg-white rounded-xl border border-gray-200">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-600">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section id="booking-form" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Book Your Free TV Pickup</h2>
              <p className="text-gray-600">
                Fill in your details and we'll contact you to schedule a convenient pickup time. Service available across all areas of Bengaluru.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mt-4">
                <span className="text-sm text-gray-600 flex items-center gap-1">
                  <CheckCircle className="h-4 w-4 text-green-600" /> No pickup charges
                </span>
                <span className="text-sm text-gray-600 flex items-center gap-1">
                  <CheckCircle className="h-4 w-4 text-green-600" /> Transparent estimates
                </span>
                <span className="text-sm text-gray-600 flex items-center gap-1">
                  <CheckCircle className="h-4 w-4 text-green-600" /> 6 months warranty**
                </span>
              </div>
            </div>

            <Card className="border border-gray-200 shadow-lg">
              <CardContent className="p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-gray-700 font-medium">Full Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Your full name"
                        required
                        className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-gray-700 font-medium">Mobile Number *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 98765 43210"
                        required
                        className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="area" className="text-gray-700 font-medium">Bengaluru Area/Locality *</Label>
                    <Input
                      id="area"
                      name="area"
                      value={formData.area}
                      onChange={handleInputChange}
                      placeholder="e.g., Koramangala, HSR Layout, Whitefield"
                      required
                      className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="tvBrand" className="text-gray-700 font-medium">TV Brand *</Label>
                      <select
                        id="tvBrand"
                        name="tvBrand"
                        value={formData.tvBrand}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 rounded-md border border-gray-300 focus:border-blue-500 focus:ring-blue-500 focus:outline-none"
                      >
                        <option value="">Select TV Brand</option>
                        {allBrands.map((brand, index) => (
                          <option key={index} value={brand}>{brand}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="issueCategory" className="text-gray-700 font-medium">Issue Category *</Label>
                      <select
                        id="issueCategory"
                        name="issueCategory"
                        value={formData.issueCategory}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 rounded-md border border-gray-300 focus:border-blue-500 focus:ring-blue-500 focus:outline-none"
                      >
                        <option value="">Select Issue</option>
                        {issueCategories.map((issue, index) => (
                          <option key={index} value={issue}>{issue}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contactTime" className="text-gray-700 font-medium">Preferred Contact Time *</Label>
                    <select
                      id="contactTime"
                      name="contactTime"
                      value={formData.contactTime}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 rounded-md border border-gray-300 focus:border-blue-500 focus:ring-blue-500 focus:outline-none"
                    >
                      <option value="">Select Time Slot</option>
                      {timeSlots.map((slot, index) => (
                        <option key={index} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-gray-700 font-medium">Additional Message (Optional)</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Any additional details about your TV issue..."
                      rows={3}
                      className="border-gray-300 focus:border-blue-500 focus:ring-blue-500 resize-none"
                    />
                  </div>

                  <div className="flex items-start gap-2">
                    <input
                      type="checkbox"
                      id="consent"
                      name="consent"
                      checked={formData.consent}
                      onChange={handleInputChange}
                      className="mt-1 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <Label htmlFor="consent" className="text-sm text-gray-600 font-normal">
                      I agree to be contacted by InstaFixHome regarding my TV repair request. *
                    </Label>
                  </div>

                  <p className="text-xs text-gray-500">
                    We respect your privacy. Your information is kept confidential and used only for service purposes.
                  </p>

                  {submitStatus && (
                    <div className={`p-4 rounded-lg ${
                      submitStatus.type === 'success' 
                        ? 'bg-green-50 border border-green-200 text-green-700' 
                        : 'bg-red-50 border border-red-200 text-red-700'
                    }`}>
                      {submitStatus.message}
                    </div>
                  )}

                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-6 text-lg rounded-xl"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Submitting...
                      </span>
                    ) : (
                      'Submit Request'
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Frequently Asked Questions</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Quick answers to common queries about our TV repair service in Bengaluru
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <button
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span className="font-medium text-gray-900">{faq.q}</span>
                  <ChevronDown className={`h-5 w-5 text-gray-500 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-600">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Tv className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold">InstaFixHome</span>
            </div>
            
            <div className="flex items-center gap-4">
              <a href="tel:+919353264367" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                <Phone className="h-4 w-4" />
                +91 93532 64367
              </a>
              <Button 
                size="sm"
                onClick={scrollToForm}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Book Free Pickup
              </Button>
            </div>
            
            <p className="text-gray-500 text-sm">
              © 2025 InstaFixHome. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
