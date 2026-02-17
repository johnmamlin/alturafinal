import { useState, useRef, useEffect } from 'react';
import { MapPin, Mail, Phone, Calendar, Clock, User, Building, ChevronDown, Check } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    organization: '',
    serviceType: '',
    preferredDate: '',
    preferredTime: '',
    notes: ''
  });

  const [showServiceDropdown, setShowServiceDropdown] = useState(false);
  const [showTimeDropdown, setShowTimeDropdown] = useState(false);
  const serviceDropdownRef = useRef(null);
  const timeDropdownRef = useRef(null);

  const services = [
    { id: 'consultation', label: 'Strategy Consultation', duration: '60 min', price: 'Free' },
    { id: 'policy', label: 'Policy Review', duration: '90 min', price: 'Custom' },
    { id: 'implementation', label: 'Implementation Planning', duration: '2 hrs', price: 'Custom' },
    { id: 'training', label: 'Team Training', duration: 'Half day', price: 'Custom' }
  ];

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', 
    '02:00 PM', '03:00 PM', '04:00 PM'
  ];

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (serviceDropdownRef.current && !serviceDropdownRef.current.contains(event.target)) {
        setShowServiceDropdown(false);
      }
      if (timeDropdownRef.current && !timeDropdownRef.current.contains(event.target)) {
        setShowTimeDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const selectService = (service) => {
    setFormData({ ...formData, serviceType: service.id });
    setShowServiceDropdown(false);
  };

  const selectTime = (time) => {
    setFormData({ ...formData, preferredTime: time });
    setShowTimeDropdown(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Booking submitted:', formData);
  };

  const selectedService = services.find(s => s.id === formData.serviceType);

  return (
    <div className="min-h-screen bg-slate-950 font-sans">
      
      {/* Header Section - Better integrated */}
      <div className="bg-linear-to-br from-teal-900 via-cyan-900 to-teal-950 px-4 pt-12 pb-24">
        <div className="max-w-lg mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3 tracking-tight">
            Book a Consultation
          </h1>
          <p className="text-cyan-100/80 text-base font-normal">
            Schedule your strategic healthcare session with our team
          </p>
        </div>
      </div>

      {/* Form Container - Overlapping header */}
      <div className="max-w-xl mx-auto px-4 -mt-16 relative z-10 pb-12">
        <div className="bg-slate-900 rounded-2xl shadow-2xl border border-slate-800 overflow-hidden">
          
          {/* Progress Steps */}
          <div className="flex bg-slate-950/50">
            <div className="flex-1 py-4 text-center border-b-2 border-teal-500 bg-slate-900/50">
              <span className="text-teal-400 text-xs font-semibold uppercase tracking-wider">1. Details</span>
            </div>
            <div className="flex-1 py-4 text-center border-b-2 border-slate-800">
              <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">2. Review</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            
            {/* Personal Info Section */}
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-slate-200 font-semibold mb-4">
                <div className="w-8 h-8 rounded-lg bg-teal-500/10 flex items-center justify-center">
                  <User className="w-4 h-4 text-teal-400" />
                </div>
                <span>Personal Information</span>
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-slate-400 text-sm font-medium mb-2">
                  Full Name <span className="text-teal-500">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 bg-slate-950 border border-slate-700 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 transition-all"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              {/* Email & Phone Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-sm font-medium mb-2">
                    Email <span className="text-teal-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 bg-slate-950 border border-slate-700 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 transition-all"
                    placeholder="you@company.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-sm font-medium mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 bg-slate-950 border border-slate-700 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 transition-all"
                    placeholder="+254 700 000 000"
                  />
                </div>
              </div>

              {/* Organization */}
              <div>
                <label className="block text-slate-400 text-sm font-medium mb-2">
                  Organization / Company
                </label>
                <div className="relative">
                  <Building className="absolute left-4 top-3.5 w-5 h-5 text-slate-500" />
                  <input
                    type="text"
                    name="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-3.5 bg-slate-950 border border-slate-700 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 transition-all"
                    placeholder="Your organization name"
                  />
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-slate-800" />

            {/* Service Selection */}
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-slate-200 font-semibold mb-4">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-cyan-400" />
                </div>
                <span>Service Details</span>
              </div>

              {/* Custom Service Dropdown */}
              <div className="relative" ref={serviceDropdownRef}>
                <label className="block text-slate-400 text-sm font-medium mb-2">
                  Select Service <span className="text-teal-500">*</span>
                </label>
                
                {/* Dropdown Trigger */}
                <button
                  type="button"
                  onClick={() => setShowServiceDropdown(!showServiceDropdown)}
                  className="w-full px-4 py-3.5 bg-slate-950 border border-slate-700 rounded-xl text-left flex items-center justify-between focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/10 transition-all hover:border-slate-600"
                >
                  <span className={selectedService ? 'text-white' : 'text-slate-500'}>
                    {selectedService ? selectedService.label : 'Choose a service...'}
                  </span>
                  <ChevronDown className={`w-5 h-5 text-slate-500 transition-transform duration-200 ${showServiceDropdown ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                {showServiceDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl z-50 overflow-hidden max-h-64 overflow-y-auto">
                    {services.map((service) => (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => selectService(service)}
                        className={`w-full px-4 py-4 flex items-center justify-between text-left hover:bg-slate-800 transition-colors border-b border-slate-800 last:border-0 ${
                          formData.serviceType === service.id ? 'bg-teal-500/10 border-l-2 border-l-teal-500' : ''
                        }`}
                      >
                        <div className="flex-1">
                          <p className="text-white text-sm font-medium mb-0.5">{service.label}</p>
                          <p className="text-slate-500 text-xs">{service.duration}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-cyan-400 text-xs font-semibold bg-cyan-500/10 px-2 py-1 rounded-full">
                            {service.price}
                          </span>
                          {formData.serviceType === service.id && (
                            <Check className="w-4 h-4 text-teal-400" />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Date & Time - Fixed Layout */}
              <div className="grid grid-cols-2 gap-4">
                {/* Date Input */}
                <div>
                  <label className="block text-slate-400 text-sm font-medium mb-2">
                    Preferred Date <span className="text-teal-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/10 transition-all"
                    required
                  />
                </div>

                {/* FIXED: Custom Time Dropdown (replaces native select) */}
                <div className="relative" ref={timeDropdownRef}>
                  <label className="block text-slate-400 text-sm font-medium mb-2">
                    Time <span className="text-teal-500">*</span>
                  </label>
                  
                  {/* Time Dropdown Trigger */}
                  <button
                    type="button"
                    onClick={() => setShowTimeDropdown(!showTimeDropdown)}
                    className="w-full px-4 py-3.5 bg-slate-950 border border-slate-700 rounded-xl text-left flex items-center justify-between focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/10 transition-all hover:border-slate-600"
                  >
                    <span className={formData.preferredTime ? 'text-white' : 'text-slate-500'}>
                      {formData.preferredTime || 'Select time'}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-slate-500 transition-transform duration-200 ${showTimeDropdown ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Time Dropdown Menu - Same styling as service dropdown */}
                  {showTimeDropdown && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl z-50 overflow-hidden">
                      {timeSlots.map((time) => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => selectTime(time)}
                          className={`w-full px-4 py-3 flex items-center justify-between text-left hover:bg-slate-800 transition-colors border-b border-slate-800 last:border-0 ${
                            formData.preferredTime === time ? 'bg-teal-500/10 border-l-2 border-l-teal-500' : ''
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <Clock className={`w-4 h-4 ${formData.preferredTime === time ? 'text-teal-400' : 'text-slate-500'}`} />
                            <span className="text-white text-sm font-medium">{time}</span>
                          </div>
                          {formData.preferredTime === time && (
                            <Check className="w-4 h-4 text-teal-400" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-slate-800" />

            {/* Notes */}
            <div>
              <label className="block text-slate-400 text-sm font-medium mb-2">
                Additional Notes
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3.5 bg-slate-950 border border-slate-700 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 transition-all resize-none"
                placeholder="Tell us about your specific needs or questions..."
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-4 bg-linear-to-r from-teal-600 to-cyan-600 text-white font-semibold rounded-xl hover:from-teal-500 hover:to-cyan-500 transition-all duration-300 shadow-lg shadow-teal-500/25 active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <span>Confirm Booking</span>
                <Check className="w-5 h-5" />
              </button>
              <p className="text-center text-slate-500 text-xs mt-4">
                You'll receive a confirmation email within 5 minutes
              </p>
            </div>
          </form>
        </div>

        {/* Contact Info Cards */}
        <div className="mt-8 grid grid-cols-3 gap-3">
          <a href="mailto:alturahealth@outlook.com" className="flex flex-col items-center p-4 bg-slate-900/50 rounded-xl border border-slate-800 hover:border-teal-500/30 hover:bg-slate-900 transition-all group">
            <div className="w-10 h-10 rounded-full bg-teal-500/10 flex items-center justify-center mb-2 group-hover:bg-teal-500/20 transition-colors">
              <Mail className="w-5 h-5 text-teal-400" />
            </div>
            <span className="text-slate-400 text-xs group-hover:text-slate-300">Email Us</span>
          </a>
          <a href="tel:+254700000000" className="flex flex-col items-center p-4 bg-slate-900/50 rounded-xl border border-slate-800 hover:border-cyan-500/30 hover:bg-slate-900 transition-all group">
            <div className="w-10 h-10 rounded-full bg-cyan-500/10 flex items-center justify-center mb-2 group-hover:bg-cyan-500/20 transition-colors">
              <Phone className="w-5 h-5 text-cyan-400" />
            </div>
            <span className="text-slate-400 text-xs group-hover:text-slate-300">Call Us</span>
          </a>
          <div className="flex flex-col items-center p-4 bg-slate-900/50 rounded-xl border border-slate-800">
            <div className="w-10 h-10 rounded-full bg-teal-500/10 flex items-center justify-center mb-2">
              <MapPin className="w-5 h-5 text-teal-400" />
            </div>
            <span className="text-slate-400 text-xs">Nairobi</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;