import React, { useState, useEffect } from 'react';
import {
  Phone, Mail, MapPin, Clock, Menu, X, ChevronRight, Star,
  Heart, Shield, Award, Users, TrendingUp, Calendar, User,
  Stethoscope, Baby, Activity, Bone, Ear, Eye, HandHeart,
  Sparkles, Building, Car, Pill, Microscope, ChevronDown,
  MessageCircle, PhoneCall, CheckCircle, ArrowRight, Play,
  Facebook, Twitter, Instagram, Linkedin, Youtube, Clock3
} from 'lucide-react';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Stats data
const stats = [
  { value: '50,000+', label: 'Patients Served', icon: Users },
  { value: '100+', label: 'Expert Doctors', icon: Stethoscope },
  { value: '25+', label: 'Departments', icon: Building },
  { value: '30+', label: 'Years Experience', icon: Award },
  { value: '15,000+', label: 'Successful Deliveries', icon: Baby },
  { value: '12,000+', label: 'Happy Families', icon: Heart },
];

// Departments
const departments = [
  { name: 'General Medicine', icon: Stethoscope, desc: 'Comprehensive primary care services' },
  { name: 'Pediatrics', icon: Baby, desc: 'Expert child healthcare' },
  { name: 'Gynecology', icon: Heart, desc: 'Women\'s health specialists' },
  { name: 'Obstetrics', icon: Baby, desc: 'Complete maternity care' },
  { name: 'Cardiology', icon: Activity, desc: 'Advanced heart care' },
  { name: 'Orthopedics', icon: Bone, desc: 'Bone & joint specialists' },
  { name: 'ENT', icon: Ear, desc: 'Ear, nose & throat care' },
  { name: 'Dermatology', icon: Eye, desc: 'Skin care treatments' },
  { name: 'Physiotherapy', icon: HandHeart, desc: 'Rehabilitation services' },
  { name: 'Emergency Care', icon: Shield, desc: '24/7 emergency services' },
  { name: 'Diagnostics', icon: Microscope, desc: 'Advanced lab & imaging' },
  { name: 'Surgery', icon: Sparkles, desc: 'Minimally invasive surgeries' },
];

// Maternity services
const maternityServices = [
  { title: 'Pregnancy Care', desc: 'Comprehensive prenatal monitoring' },
  { title: 'Antenatal Programs', desc: 'Educational classes for expecting mothers' },
  { title: 'Labor & Delivery', desc: 'State-of-the-art delivery suites' },
  { title: 'High-Risk Pregnancy', desc: 'Specialized care for complex cases' },
  { title: 'Neonatal Care', desc: 'Advanced NICU facilities' },
  { title: 'Lactation Support', desc: 'Breastfeeding guidance & support' },
];

// Doctors
const doctors = [
  { name: 'Dr. Sarah Johnson', specialty: 'Obstetrics & Gynecology', exp: '20+ years', image: 'https://images.pexels.com/photos/5452268/pexels-photo-5452268.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { name: 'Dr. Michael Chen', specialty: 'Cardiology', exp: '15+ years', image: 'https://images.pexels.com/photos/5452295/pexels-photo-5452295.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { name: 'Dr. Emily Davis', specialty: 'Pediatrics', exp: '12+ years', image: 'https://images.pexels.com/photos/5675759/pexels-photo-5675759.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { name: 'Dr. James Wilson', specialty: 'Orthopedics', exp: '18+ years', image: 'https://images.pexels.com/photos/5452264/pexels-photo-5452264.jpeg?auto=compress&cs=tinysrgb&w=400' },
];

// Why choose us
const whyChooseUs = [
  { title: 'Experienced Specialists', icon: Users, desc: 'Highly qualified medical professionals' },
  { title: 'Modern Equipment', icon: Microscope, desc: 'Latest medical technology' },
  { title: '24/7 Emergency Care', icon: Shield, desc: 'Round-the-clock emergency services' },
  { title: 'Affordable Treatment', icon: Heart, desc: 'Quality care at reasonable prices' },
  { title: 'Patient-Centered Care', icon: User, desc: 'Your comfort is our priority' },
  { title: 'Advanced Diagnostics', icon: Activity, desc: 'Accurate and fast diagnosis' },
];

// Facilities
const facilities = [
  { name: 'ICU', icon: Activity },
  { name: 'NICU', icon: Baby },
  { name: 'Modular OT', icon: Sparkles },
  { name: 'Labor Room', icon: Heart },
  { name: 'Pharmacy', icon: Pill },
  { name: 'Ambulance', icon: Car },
  { name: 'Diagnostic Center', icon: Microscope },
  { name: 'Private Rooms', icon: Building },
];

// Testimonials
const testimonials = [
  { name: 'Priya Sharma', text: 'The care I received during my delivery was exceptional. The doctors and nurses made me feel completely at ease.', rating: 5 },
  { name: 'Rahul Mehta', text: 'Best hospital in the city. The staff is professional and caring. Highly recommend for any medical needs.', rating: 5 },
  { name: 'Anita Patel', text: 'The maternity ward is world-class. Thank you for making our birthing experience so memorable.', rating: 5 },
];

// Health packages
const healthPackages = [
  { name: 'Pregnancy Package', price: '$2,500', features: ['Complete prenatal checkups', 'Ultrasound scans', 'Lab tests', 'Delivery care'] },
  { name: 'Women\'s Health', price: '$500', features: ['Complete health checkup', 'Pap smear', 'Mammography', 'Consultation'] },
  { name: 'Child Wellness', price: '$300', features: ['Growth monitoring', 'Vaccinations', 'Nutrition guidance', 'Development check'] },
  { name: 'Executive Health', price: '$800', features: ['Full body checkup', 'Heart screening', 'Stress test', 'Doctor consultation'] },
];

// FAQ
const faqs = [
  { q: 'What are your working hours?', a: 'We are open 24 hours a day, 7 days a week for emergency services. OPD timings are 9 AM to 8 PM.' },
  { q: 'Do you accept health insurance?', a: 'Yes, we accept all major health insurance plans. Please contact our billing department for details.' },
  { q: 'How can I book an appointment?', a: 'You can book an appointment online through our website, call our helpline, or visit our reception.' },
  { q: 'What maternity services do you offer?', a: 'We offer complete maternity care including prenatal checkups, delivery, postnatal care, and lactation support.' },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [appointmentModalOpen, setAppointmentModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Header
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        onAdminClick={() => setAdminModalOpen(true)}
        onAppointmentClick={() => setAppointmentModalOpen(true)}
        scrolled={scrolled}
      />

      {/* Hero Section */}
      <HeroSection onAppointmentClick={() => setAppointmentModalOpen(true)} />

      {/* Quick Actions */}
      <QuickActions onAppointmentClick={() => setAppointmentModalOpen(true)} />

      {/* About Section */}
      <AboutSection />

      {/* Stats Section */}
      <StatsSection />

      {/* Departments Section */}
      <DepartmentsSection />

      {/* Maternity Section */}
      <MaternitySection />

      {/* Doctors Section */}
      <DoctorsSection onAppointmentClick={() => setAppointmentModalOpen(true)} />

      {/* Why Choose Us */}
      <WhyChooseUsSection />

      {/* Facilities Section */}
      <FacilitiesSection />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* Health Packages */}
      <HealthPackagesSection />

      {/* FAQ Section */}
      <FAQSection />

      {/* CTA Section */}
      <CTASection onAppointmentClick={() => setAppointmentModalOpen(true)} />

      {/* Footer */}
      <Footer />

      {/* Floating Buttons */}
      <FloatingButtons onAppointmentClick={() => setAppointmentModalOpen(true)} />

      {/* Modals */}
      {appointmentModalOpen && (
        <AppointmentModal onClose={() => setAppointmentModalOpen(false)} />
      )}
      {adminModalOpen && (
        <AdminModal onClose={() => setAdminModalOpen(false)} />
      )}
    </div>
  );
}

// Header Component
function Header({ mobileMenuOpen, setMobileMenuOpen, onAdminClick, onAppointmentClick, scrolled }: {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  onAdminClick: () => void;
  onAppointmentClick: () => void;
  scrolled: boolean;
}) {
  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Departments', href: '#departments' },
    { label: 'Maternity', href: '#maternity' },
    { label: 'Facilities', href: '#facilities' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass shadow-lg' : 'bg-transparent'}`}>
      {/* Top Bar */}
      <div className={`bg-primary-500 text-white text-sm py-2 transition-all duration-300 ${scrolled ? 'hidden' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              +1 234 567 8900
            </span>
            <span className="hidden md:flex items-center gap-2">
              <Mail className="w-4 h-4" />
              info@hospital.com
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:flex items-center gap-2">
              <Clock className="w-4 h-4" />
              24/7 Emergency Services
            </span>
            <button
              onClick={onAdminClick}
              className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded text-xs font-medium transition-colors"
            >
              Admin Login
            </button>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className={`font-serif text-xl font-bold ${scrolled ? 'text-primary-500' : 'text-gray-900'}`}>
                MediCare Hospital
              </h1>
              <p className={`text-xs ${scrolled ? 'text-mint-400' : 'text-gray-500'}`}>
                Advanced Healthcare with Compassion
              </p>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`font-medium transition-colors hover:text-primary-500 ${scrolled ? 'text-gray-700' : 'text-gray-800'}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={onAppointmentClick}
              className="btn-primary text-sm py-2 px-6"
            >
              Book Appointment
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 animate-slide-down">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block py-2 text-gray-700 hover:text-primary-500"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => { setMobileMenuOpen(false); onAppointmentClick(); }}
              className="btn-primary w-full mt-4 text-sm py-2"
            >
              Book Appointment
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onAdminClick(); }}
              className="btn-secondary w-full mt-2 text-sm py-2"
            >
              Admin Login
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}

// Hero Section
function HeroSection({ onAppointmentClick }: { onAppointmentClick: () => void }) {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Hospital"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/90 to-primary-400/70"></div>
      </div>

      {/* Floating Cards */}
      <div className="absolute right-10 top-40 hidden xl:block animate-float">
        <div className="glass rounded-2xl p-6 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-mint-400 rounded-full flex items-center justify-center">
              <Users className="w-8 h-8 text-white" />
            </div>
            <div>
              <p className="text-3xl font-bold text-primary-500">50,000+</p>
              <p className="text-gray-600">Happy Patients</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute right-10 bottom-40 hidden xl:block animate-float animate-delay-200">
        <div className="glass rounded-2xl p-6 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gold-400 rounded-full flex items-center justify-center">
              <Award className="w-8 h-8 text-white" />
            </div>
            <div>
              <p className="text-3xl font-bold text-primary-500">30+</p>
              <p className="text-gray-600">Years Excellence</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 z-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-6">
            <div className="h-1 w-12 bg-mint-400 rounded"></div>
            <span className="text-white/80 text-sm font-medium uppercase tracking-wider">
              Trusted Healthcare Partner
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight">
            Advanced Healthcare with
            <span className="block text-mint-400">Compassionate Care</span>
          </h1>

          <p className="text-xl text-white/90 mb-8 max-w-xl">
            Providing world-class medical services with a personal touch.
            Your health journey deserves the best care and attention.
          </p>

          <div className="flex flex-wrap gap-4 mb-8">
            <button
              onClick={onAppointmentClick}
              className="bg-white hover:bg-gray-100 text-primary-500 font-bold py-4 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              Book Appointment
            </button>
            <a
              href="tel:+12345678900"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-500 font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center gap-2"
            >
              <Phone className="w-5 h-5" />
              Emergency Contact
            </a>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-mint-400" />
              <span className="text-white/90 text-sm">NABH Accredited</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-6 h-6 text-mint-400" />
              <span className="text-white/90 text-sm">Best Hospital 2024</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-6 h-6 text-mint-400" />
              <span className="text-white/90 text-sm">Patient First Approach</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-8 h-12 border-2 border-white/50 rounded-full flex items-start justify-center pt-2">
          <div className="w-1 h-3 bg-white rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}

// Quick Actions
function QuickActions({ onAppointmentClick }: { onAppointmentClick: () => void }) {
  const actions = [
    { label: 'Book Appointment', icon: Calendar, color: 'bg-mint-400' },
    { label: 'Emergency Services', icon: Shield, color: 'bg-red-500' },
    { label: 'Find Doctor', icon: User, color: 'bg-primary-500' },
    { label: 'Health Packages', icon: Heart, color: 'bg-gold-400' },
    { label: 'Contact Us', icon: Phone, color: 'bg-mint-600' },
  ];

  return (
    <section className="py-8 bg-white shadow-lg relative -mt-16 z-20 mx-4 lg:mx-8 rounded-2xl">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {actions.map((action, idx) => (
            <button
              key={idx}
              onClick={action.label === 'Book Appointment' ? onAppointmentClick : undefined}
              className="group flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-primary-50 transition-all duration-300 cursor-pointer"
            >
              <div className={`w-14 h-14 ${action.color} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                <action.icon className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm font-medium text-gray-700 text-center">{action.label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

// About Section
function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/236380/pexels-photo-236380.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Hospital Building"
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 bg-mint-400 rounded-2xl p-6 shadow-xl">
              <p className="text-4xl font-bold text-white">30+</p>
              <p className="text-white/90">Years of Excellence</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-1 w-12 bg-mint-400 rounded"></div>
              <span className="text-mint-500 text-sm font-medium uppercase tracking-wider">About Us</span>
            </div>
            <h2 className="section-title">Your Trusted Healthcare Partner</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              For over three decades, MediCare Hospital has been a beacon of hope and healing for our community.
              We combine cutting-edge medical technology with compassionate care to provide the best healthcare experience.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Heart className="w-5 h-5 text-primary-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Our Mission</h4>
                  <p className="text-sm text-gray-600">Delivering quality healthcare with compassion and excellence</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Eye className="w-5 h-5 text-primary-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Our Vision</h4>
                  <p className="text-sm text-gray-600">To be the region's most trusted healthcare institution</p>
                </div>
              </div>
            </div>

            <div className="bg-primary-500 rounded-2xl p-6 text-white">
              <p className="italic mb-4">
                "Every patient deserves personalized care and attention. Our team is dedicated to making your healthcare journey as comfortable as possible."
              </p>
              <div className="flex items-center gap-3">
                <img
                  src="https://images.pexels.com/photos/5452268/pexels-photo-5452268.jpeg?auto=compress&cs=tinysrgb&w=100"
                  alt="Director"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold">Dr. Sarah Johnson</p>
                  <p className="text-sm text-white/80">Medical Director</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Stats Section
function StatsSection() {
  return (
    <section className="py-16 gradient-primary">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-white/10 rounded-full flex items-center justify-center">
                <stat.icon className="w-8 h-8 text-mint-400" />
              </div>
              <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-white/70 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Departments Section
function DepartmentsSection() {
  return (
    <section id="departments" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-1 w-12 bg-mint-400 rounded"></div>
            <span className="text-mint-500 text-sm font-medium uppercase tracking-wider">Our Departments</span>
            <div className="h-1 w-12 bg-mint-400 rounded"></div>
          </div>
          <h2 className="section-title">Specialized Medical Care</h2>
          <p className="section-subtitle">
            Comprehensive healthcare services across 25+ medical specialties with expert doctors and modern facilities
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {departments.map((dept, idx) => (
            <div
              key={idx}
              className="bg-white border border-gray-100 rounded-2xl p-6 card-hover group cursor-pointer hover:border-mint-400"
            >
              <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-mint-400 transition-colors duration-300">
                <dept.icon className="w-7 h-7 text-primary-500 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{dept.name}</h3>
              <p className="text-sm text-gray-600">{dept.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Maternity Section
function MaternitySection() {
  return (
    <section id="maternity" className="py-20 bg-gradient-to-br from-primary-500 to-primary-600 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-mint-400/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold-400/20 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Baby className="w-8 h-8 text-mint-400" />
              <span className="text-mint-400 text-sm font-medium uppercase tracking-wider">Maternity Excellence</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
              Complete Care for
              <span className="block text-mint-400">Mothers & Babies</span>
            </h2>
            <p className="text-white/80 mb-8 text-lg">
              Our maternity wing is designed to provide a comfortable and safe birthing experience.
              From prenatal care to postnatal support, we're with you every step of the way.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {maternityServices.map((service, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <h4 className="font-semibold text-white mb-1">{service.title}</h4>
                  <p className="text-sm text-white/70">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/305076/pexels-photo-305076.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Mother and Baby"
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-4 -left-4 glass rounded-xl p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-mint-400 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary-500">15,000+</p>
                  <p className="text-sm text-gray-600">Successful Deliveries</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Doctors Section
function DoctorsSection({ onAppointmentClick }: { onAppointmentClick: () => void }) {
  return (
    <section id="doctors" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-1 w-12 bg-mint-400 rounded"></div>
            <span className="text-mint-500 text-sm font-medium uppercase tracking-wider">Our Doctors</span>
            <div className="h-1 w-12 bg-mint-400 rounded"></div>
          </div>
          <h2 className="section-title">Meet Our Specialists</h2>
          <p className="section-subtitle">
            Our team of highly qualified doctors are committed to providing exceptional medical care
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((doctor, idx) => (
            <div key={idx} className="bg-white rounded-2xl overflow-hidden card-hover group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-500/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-gray-900 text-lg">{doctor.name}</h3>
                <p className="text-primary-500 text-sm font-medium">{doctor.specialty}</p>
                <p className="text-gray-500 text-sm mb-4">{doctor.exp} experience</p>
                <button
                  onClick={onAppointmentClick}
                  className="w-full py-2 bg-primary-50 hover:bg-primary-500 text-primary-500 hover:text-white rounded-lg transition-all duration-300 text-sm font-medium"
                >
                  Book Appointment
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Why Choose Us Section
function WhyChooseUsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-1 w-12 bg-mint-400 rounded"></div>
            <span className="text-mint-500 text-sm font-medium uppercase tracking-wider">Why Choose Us</span>
            <div className="h-1 w-12 bg-mint-400 rounded"></div>
          </div>
          <h2 className="section-title">Your Health is Our Priority</h2>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {whyChooseUs.map((item, idx) => (
            <div key={idx} className="bg-gray-50 rounded-2xl p-6 hover:bg-mint-50 transition-colors duration-300 group">
              <div className="w-14 h-14 bg-mint-400 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <item.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Facilities Section
function FacilitiesSection() {
  return (
    <section id="facilities" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-1 w-12 bg-mint-400 rounded"></div>
            <span className="text-mint-500 text-sm font-medium uppercase tracking-wider">Our Facilities</span>
            <div className="h-1 w-12 bg-mint-400 rounded"></div>
          </div>
          <h2 className="section-title">World-Class Infrastructure</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {facilities.map((facility, idx) => (
            <div key={idx} className="bg-white rounded-xl p-6 text-center card-hover">
              <div className="w-12 h-12 mx-auto bg-primary-50 rounded-lg flex items-center justify-center mb-3">
                <facility.icon className="w-6 h-6 text-primary-500" />
              </div>
              <p className="font-medium text-gray-900">{facility.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Testimonials Section
function TestimonialsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-1 w-12 bg-mint-400 rounded"></div>
            <span className="text-mint-500 text-sm font-medium uppercase tracking-wider">Testimonials</span>
            <div className="h-1 w-12 bg-mint-400 rounded"></div>
          </div>
          <h2 className="section-title">What Our Patients Say</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="bg-gray-50 rounded-2xl p-6 relative">
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-gold-400 fill-gold-400" />
                ))}
              </div>
              <p className="text-gray-600 italic mb-4">"{testimonial.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-200 rounded-full flex items-center justify-center">
                  <span className="text-primary-600 font-semibold">{testimonial.name[0]}</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Health Packages Section
function HealthPackagesSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-1 w-12 bg-mint-400 rounded"></div>
            <span className="text-mint-500 text-sm font-medium uppercase tracking-wider">Health Packages</span>
            <div className="h-1 w-12 bg-mint-400 rounded"></div>
          </div>
          <h2 className="section-title">Comprehensive Health Checkups</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {healthPackages.map((pkg, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 card-hover border border-gray-100">
              <h3 className="font-semibold text-lg text-gray-900 mb-2">{pkg.name}</h3>
              <p className="text-3xl font-bold text-primary-500 mb-4">{pkg.price}</p>
              <ul className="space-y-2 mb-6">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-mint-400" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="w-full py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition-colors">
                Book Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// FAQ Section
function FAQSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-1 w-12 bg-mint-400 rounded"></div>
            <span className="text-mint-500 text-sm font-medium uppercase tracking-wider">FAQs</span>
            <div className="h-1 w-12 bg-mint-400 rounded"></div>
          </div>
          <h2 className="section-title">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-gray-200 rounded-xl overflow-hidden">
              <button
                className="w-full px-6 py-4 flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition-colors"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span className="font-medium text-left">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === idx && (
                <div className="px-6 py-4 bg-white">
                  <p className="text-gray-600">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// CTA Section
function CTASection({ onAppointmentClick }: { onAppointmentClick: () => void }) {
  return (
    <section className="py-20 gradient-primary relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50"></div>

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
          Your Family's Health Is Our Priority
        </h2>
        <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
          Book an appointment today and experience world-class healthcare with a personal touch.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={onAppointmentClick}
            className="bg-white hover:bg-gray-100 text-primary-500 font-bold py-4 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2"
          >
            <Calendar className="w-5 h-5" />
            Book Appointment
          </button>
          <a
            href="tel:+12345678900"
            className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-500 font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center gap-2"
          >
            <Phone className="w-5 h-5" />
            Call Now
          </a>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-mint-400 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-xl">MediCare Hospital</h3>
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              Providing world-class healthcare services with compassion and excellence for over 30 years.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-mint-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-mint-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-mint-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-mint-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-400 hover:text-mint-400 transition-colors">About Us</a></li>
              <li><a href="#departments" className="text-gray-400 hover:text-mint-400 transition-colors">Departments</a></li>
              <li><a href="#doctors" className="text-gray-400 hover:text-mint-400 transition-colors">Our Doctors</a></li>
              <li><a href="#maternity" className="text-gray-400 hover:text-mint-400 transition-colors">Maternity Services</a></li>
              <li><a href="#facilities" className="text-gray-400 hover:text-mint-400 transition-colors">Facilities</a></li>
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h4 className="font-semibold mb-4">Departments</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-mint-400 transition-colors">Cardiology</a></li>
              <li><a href="#" className="text-gray-400 hover:text-mint-400 transition-colors">Obstetrics</a></li>
              <li><a href="#" className="text-gray-400 hover:text-mint-400 transition-colors">Pediatrics</a></li>
              <li><a href="#" className="text-gray-400 hover:text-mint-400 transition-colors">Orthopedics</a></li>
              <li><a href="#" className="text-gray-400 hover:text-mint-400 transition-colors">Emergency Care</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-mint-400 flex-shrink-0 mt-1" />
                <span className="text-gray-400">123 Healthcare Avenue, Medical City, MC 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-mint-400" />
                <span className="text-gray-400">+1 234 567 8900</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-mint-400" />
                <span className="text-gray-400">info@medicarehospital.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-mint-400 flex-shrink-0 mt-1" />
                <div className="text-gray-400">
                  <p>OPD: Mon-Sat 9AM-8PM</p>
                  <p>Emergency: 24/7</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Map */}
        <div className="mb-8 rounded-xl overflow-hidden h-48 bg-gray-800">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2157625714523!2d-73.98423018459375!3d40.75077797932857!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3119b6b%3A0x52d5b1b6b0b0b0b0!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} MediCare Hospital & Maternity Home. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

// Floating Buttons
function FloatingButtons({ onAppointmentClick }: { onAppointmentClick: () => void }) {
  return (
    <>
      {/* Appointment Button */}
      <button
        onClick={onAppointmentClick}
        className="fixed left-6 top-1/2 transform -translate-y-1/2 z-40 bg-mint-400 hover:bg-mint-500 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group"
      >
        <Calendar className="w-6 h-6" />
        <span className="absolute left-full ml-3 bg-gray-900 text-white text-sm py-2 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Book Appointment
        </span>
      </button>

      {/* Emergency Call Button */}
      <a
        href="tel:+12345678900"
        className="fixed right-6 top-1/2 transform -translate-y-1/2 z-40 bg-red-500 hover:bg-red-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse-soft group"
      >
        <Phone className="w-6 h-6" />
        <span className="absolute right-full mr-3 bg-gray-900 text-white text-sm py-2 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Emergency: +1 234 567 8900
        </span>
      </a>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/12345678900"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </>
  );
}

// Appointment Modal
function AppointmentModal({ onClose }: { onClose: () => void }) {
  const [formData, setFormData] = useState({
    patient_name: '',
    patient_age: '',
    patient_phone: '',
    appointment_date: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [appointmentResult, setAppointmentResult] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${SUPABASE_URL}/functions/v1/appointments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          patient_name: formData.patient_name,
          patient_age: parseInt(formData.patient_age),
          patient_phone: formData.patient_phone,
          appointment_date: formData.appointment_date,
          notes: formData.notes
        })
      });

      const result = await response.json();
      if (result.success) {
        setSuccess(true);
        setAppointmentResult(result.data);
      }
    } catch (error) {
      console.error('Error booking appointment:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto animate-slide-up">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-serif font-bold text-primary-500">Book Appointment</h3>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {!success ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Patient Name *</label>
                <input
                  type="text"
                  required
                  value={formData.patient_name}
                  onChange={(e) => setFormData({ ...formData, patient_name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition"
                  placeholder="Enter patient's full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Age *</label>
                <input
                  type="number"
                  required
                  min="0"
                  max="150"
                  value={formData.patient_age}
                  onChange={(e) => setFormData({ ...formData, patient_age: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition"
                  placeholder="Enter patient's age"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={formData.patient_phone}
                  onChange={(e) => setFormData({ ...formData, patient_phone: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition"
                  placeholder="Enter phone number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Date *</label>
                <input
                  type="date"
                  required
                  min={new Date().toISOString().split('T')[0]}
                  value={formData.appointment_date}
                  onChange={(e) => setFormData({ ...formData, appointment_date: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition resize-none"
                  placeholder="Any specific requirements or notes"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary py-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Booking...' : 'Book Appointment'}
              </button>
            </form>
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Appointment Booked Successfully!</h4>
              <div className="bg-primary-50 rounded-xl p-4 mb-4">
                <p className="text-sm text-gray-600 mb-2">Your appointment details:</p>
                <div className="space-y-1">
                  <p className="text-primary-500 font-semibold">
                    Serial Number: #{appointmentResult?.serial_number}
                  </p>
                  <p className="text-gray-700">Date: {appointmentResult?.appointment_date}</p>
                  <p className="text-gray-700">Patient: {appointmentResult?.patient_name}</p>
                </div>
              </div>
              <p className="text-sm text-gray-500 mb-4">
                Please note down your serial number and bring it on the appointment day.
              </p>
              <button onClick={onClose} className="btn-primary">
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Admin Modal
function AdminModal({ onClose }: { onClose: () => void }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [appointments, setAppointments] = useState<any[]>([]);
  const [filterDate, setFilterDate] = useState('');
  const [filterPatient, setFilterPatient] = useState('');
  const [appointmentsLoading, setAppointmentsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${SUPABASE_URL}/functions/v1/auth`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(loginForm)
      });

      const result = await response.json();
      if (result.success) {
        setIsLoggedIn(true);
        fetchAppointments();
      } else {
        setError(result.error || 'Invalid credentials');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fetchAppointments = async () => {
    setAppointmentsLoading(true);
    try {
      let url = `${SUPABASE_URL}/functions/v1/appointments?`;
      if (filterDate) url += `date=${filterDate}&`;
      if (filterPatient) url += `patient_name=${encodeURIComponent(filterPatient)}&`;

      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        }
      });

      const result = await response.json();
      if (result.success) {
        setAppointments(result.data || []);
      }
    } catch (err) {
      console.error('Error fetching appointments:', err);
    } finally {
      setAppointmentsLoading(false);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      await fetch(`${SUPABASE_URL}/functions/v1/appointments`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({ id, status })
      });
      fetchAppointments();
    } catch (err) {
      console.error('Error updating appointment:', err);
    }
  };

  useEffect(() => {
    if (isLoggedIn && (filterDate || filterPatient)) {
      fetchAppointments();
    }
  }, [filterDate, filterPatient, isLoggedIn]);

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden animate-slide-up">
        <div className="p-6 border-b border-gray-100 bg-primary-500">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-serif font-bold text-white">Admin Dashboard</h3>
            <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors">
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-88px)]">
          {!isLoggedIn ? (
            <form onSubmit={handleLogin} className="max-w-sm mx-auto space-y-4">
              <div className="text-center mb-6">
                <div className="w-16 h-16 mx-auto bg-primary-100 rounded-full flex items-center justify-center mb-3">
                  <User className="w-8 h-8 text-primary-500" />
                </div>
                <h4 className="font-semibold text-gray-900">Receptionist Login</h4>
                <p className="text-sm text-gray-500">Use admin@hospital.com / admin123</p>
              </div>

              {error && (
                <div className="bg-red-50 text-red-600 px-4 py-2 rounded-xl text-sm">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition"
                  placeholder="admin@hospital.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition"
                  placeholder="Enter password"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary py-4 disabled:opacity-50"
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>
          ) : (
            <div className="space-y-6">
              {/* Filters */}
              <div className="flex flex-wrap gap-4">
                <div className="flex-1 min-w-[200px]">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Filter by Date</label>
                  <input
                    type="date"
                    value={filterDate}
                    onChange={(e) => setFilterDate(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition"
                  />
                </div>
                <div className="flex-1 min-w-[200px]">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Search Patient</label>
                  <input
                    type="text"
                    value={filterPatient}
                    onChange={(e) => setFilterPatient(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition"
                    placeholder="Patient name..."
                  />
                </div>
                <div className="flex items-end gap-2">
                  <button
                    onClick={fetchAppointments}
                    className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-xl transition-colors"
                  >
                    Search
                  </button>
                  <button
                    onClick={() => { setFilterDate(''); setFilterPatient(''); fetchAppointments(); }}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
                  >
                    Clear
                  </button>
                </div>
              </div>

              {/* Appointments List */}
              {appointmentsLoading ? (
                <div className="text-center py-8 text-gray-500">Loading appointments...</div>
              ) : appointments.length === 0 ? (
                <div className="text-center py-8">
                  <div className="text-gray-400 mb-2">No appointments found</div>
                  <p className="text-sm text-gray-500">Use the filters above to search for appointments</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 rounded-l-xl">Serial #</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Patient Name</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Age</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Phone</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 rounded-r-xl">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {appointments.map((apt, idx) => (
                        <tr key={apt.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                          <td className="px-4 py-3 font-semibold text-primary-500">#{apt.serial_number}</td>
                          <td className="px-4 py-3">{apt.patient_name}</td>
                          <td className="px-4 py-3">{apt.patient_age} yrs</td>
                          <td className="px-4 py-3">{apt.patient_phone || '-'}</td>
                          <td className="px-4 py-3">{apt.appointment_date}</td>
                          <td className="px-4 py-3">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              apt.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                              apt.status === 'completed' ? 'bg-blue-100 text-blue-700' :
                              apt.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                              'bg-yellow-100 text-yellow-700'
                            }`}>
                              {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <select
                              value={apt.status}
                              onChange={(e) => updateStatus(apt.id, e.target.value)}
                              className="px-2 py-1 border border-gray-200 rounded text-sm"
                            >
                              <option value="pending">Pending</option>
                              <option value="confirmed">Confirmed</option>
                              <option value="completed">Completed</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
