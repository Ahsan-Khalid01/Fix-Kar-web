import React, { useState, useRef, useEffect } from 'react'
import {
  Bolt,
  Droplet,
  Wind,
  Hammer,
  Paintbrush,
  Sparkles,
  Wrench,
  Shield,
  Star,
  MapPin,
  ChevronRight,
  Phone,
  AlertTriangle,
  ArrowRight,
  User,
  Users,
  Clock,
  Award,
  X,
  Menu,
  Check,
  Search,
  SlidersHorizontal,
  BadgeAlert,
  Calendar,
  DollarSign,
  ThumbsUp,
  MessageSquare,
  TrendingUp,
  ArrowLeft,
  CreditCard,
  Coins,
  CheckCircle,
  Wallet,
  HelpCircle
} from 'lucide-react'
import './App.css'
import CustomerDashboard from './components/CustomerDashboard'
import WorkerOnboarding from './components/WorkerOnboarding'
import WorkerDashboard from './components/WorkerDashboard'
import AiDiagnosis from './components/AiDiagnosis'



// Core Categories Definition
const CATEGORIES = [
  { id: 'electrician', name: 'Electrician', icon: Bolt, count: '42 Active', color: '#fbbf24', bg: '#fef3c7', desc: 'Short circuits, fans, lighting, switchboards & DB wiring.', price: 500 },
  { id: 'plumber', name: 'Plumber', icon: Droplet, count: '31 Active', color: '#3b82f6', bg: '#dbeafe', desc: 'Leaking pipes, washroom fittings, drain blockage & geysers.', price: 600 },
  { id: 'ac', name: 'AC Technician', icon: Wind, count: '28 Active', color: '#0ea5e9', bg: '#e0f2fe', desc: 'Gas filling, mounting, split cleaning & inverter repair.', price: 800 },
  { id: 'carpenter', name: 'Carpenter', icon: Hammer, count: '19 Active', color: '#f97316', bg: '#ffedd5', desc: 'Door locks, cabinet repair, woodwork & polishing.', price: 700 },
  { id: 'painter', name: 'Painter', icon: Paintbrush, count: '15 Active', color: '#a855f7', bg: '#f3e8ff', desc: 'Wall scraping, emulsion coat, damp treatment & wood polish.', price: 1000 },
  { id: 'cleaning', name: 'Home Cleaning', icon: Sparkles, count: '24 Active', color: '#10b981', bg: '#d1fae5', desc: 'Deep home cleaning, sofa wash, carpet cleaning & sanitizing.', price: 1200 },
  { id: 'appliance', name: 'Appliance Repair', icon: Wrench, count: '22 Active', color: '#ef4444', bg: '#fee2e2', desc: 'Washing machines, microwave, refrigerators & water dispenser.', price: 800 },
  { id: 'cctv', name: 'CCTV Installer', icon: Shield, count: '12 Active', color: '#6366f1', bg: '#e0e7ff', desc: 'IP cameras, DVR configuring, wiring & remote access setup.', price: 1500 }
]

// Detailed Mock Workers Database
const WORKERS_DB = [
  {
    id: 1,
    name: 'Ali Electric Works',
    owner: 'Muhammad Ali',
    role: 'Senior Electrician',
    category: 'electrician',
    rating: 4.9,
    jobs: 142,
    price: 600,
    area: 'G-9, Islamabad',
    city: 'Islamabad',
    experience: 8,
    responseTime: '12 mins',
    availableNow: true,
    emergency: true,
    avatarLetter: 'A',
    avatarBg: 'linear-gradient(135deg, #fbbf24, #d97706)',
    skills: ['DB Box Setup', 'Rewiring', 'Short Circuit Detection', 'Fan Installation'],
    verified: true,
    shortDesc: '8+ years of professional experience in residential wiring, short-circuit diagnostics, and main DB board installations across Islamabad.',
    longBio: 'Assalam-o-Alaikum! I am Muhammad Ali, founder of Ali Electric Works. I hold a diploma in electrical installations and have spent over 8 years resolving complex power fluctuations, switchboard failures, and light fitting issues for homes and retail stores. I specialize in safety isolation, heavy inverter connections, and neat channel wiring. My service protocol emphasizes neatness, transparency, and safety.',
    services: [
      { name: 'Home Electrical Diagnostics', desc: 'Complete trace of wiring leakage, grounding issues and circuit breakers inspection.', price: 800 },
      { name: 'Switchboard Repair & Install', desc: 'Replacement of burned key switches, fan dimmers, and indicator sockets.', price: 500 },
      { name: 'Main DB Box & Breaker Install', desc: 'Wiring primary circuit breakers, voltmeters and three-phase safety switches.', price: 1800 },
      { name: 'Ceiling Fan / Chandelier Hanging', desc: 'Assembling, balancing, and securely mounting ceiling fixtures.', price: 600 }
    ],
    portfolio: [
      { title: 'Neat DB Box Wiring', category: 'Electrical', color: '#fbbf24' },
      { title: 'Three-Phase Inverter Setup', category: 'Inverter', color: '#f59e0b' },
      { title: 'LED Concealed Ceiling Layout', category: 'Lighting', color: '#d97706' }
    ],
    reviews: [
      { reviewerName: 'Zainab Siddiqui', initial: 'ZS', rating: 5, date: '2 weeks ago', location: 'F-10, Islamabad', service: 'DB Box Repair', text: 'Muhammad Ali arrived on time carrying proper diagnostic tools. He isolated the short circuit causing our lounge breaker to trip within 20 minutes. Highly recommended and very polite!' },
      { reviewerName: 'Kamran Mughal', initial: 'KM', rating: 4.8, date: '1 month ago', location: 'G-9, Islamabad', service: 'Inverter Wiring', text: 'Clean job. Checked the grounding of the entire house. Rates are standard and no extra hidden charges were requested.' }
    ]
  },
  {
    id: 2,
    name: 'Hamza Plumbing Services',
    owner: 'Hamza Khan',
    role: 'Master Plumber & Pipefitter',
    category: 'plumber',
    rating: 4.8,
    jobs: 94,
    price: 800,
    area: 'Gulberg, Lahore',
    city: 'Lahore',
    experience: 6,
    responseTime: '15 mins',
    availableNow: true,
    emergency: true,
    avatarLetter: 'H',
    avatarBg: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
    skills: ['Water Leakage Detection', 'Drain Unclogging', 'Geyser Service', 'Bath Fittings'],
    verified: true,
    shortDesc: 'Vetted plumbing expert for leak isolation, gas geyser repairs, bath hardware installation, and high-pressure drainage unclogging.',
    longBio: 'I am Hamza Khan, a certified plumbing technician with 6 years of direct field experience in Lahore. I handle everything from minor water tap drip repairs to laying down underground UPVC piping networks. I carry specialized pipe detection equipment and high-pressure drain cleaners to ensure jobs are closed quickly without damaging bathroom marble. I guarantee quality on all joint sealing.',
    services: [
      { name: 'Bathroom Leakage Isolation', desc: 'Finding hidden pipe cracks under tiles and sealing joints with chemical coats.', price: 1200 },
      { name: 'Drainage Jet Unclogging', desc: 'Clearing choked kitchen or washroom floor traps using pressure drills.', price: 1000 },
      { name: 'Gas / Electric Geyser Servicing', desc: 'Thermostat replacement, cleaning scaling deposits, and gas safety tests.', price: 1500 },
      { name: 'Commode & Sink Installation', desc: 'Mounting ceramic commodes, sink bowls, mixers, and connection pipes.', price: 2000 }
    ],
    portfolio: [
      { title: 'Sleek Washroom Pipe Fitment', category: 'Plumbing', color: '#3b82f6' },
      { title: 'Gas Geyser Thermostat Install', category: 'Geyser', color: '#1d4ed8' },
      { title: 'Kitchen Sink Under-Cabinet Clean', category: 'Drainage', color: '#60a5fa' }
    ],
    reviews: [
      { reviewerName: 'Mariam Bilal', initial: 'MB', rating: 5, date: '3 days ago', location: 'DHA Phase 5, Lahore', service: 'Sink Replacement', text: 'Hamza did a fantastic job replacing our rusted kitchen sink connections. He brought all the materials himself and cleaned up the cabinet floor afterward. Very professional behavior.' },
      { reviewerName: 'Nabeel Qureshi', initial: 'NQ', rating: 4.6, date: '2 months ago', location: 'Gulberg, Lahore', service: 'Geyser Repair', text: 'Quick response for our water heater which was blowing cold air. Resolved in under an hour.' }
    ]
  },
  {
    id: 3,
    name: 'Rehman AC Solutions',
    owner: 'Abdur Rehman',
    role: 'AC Repair Specialist',
    category: 'ac',
    rating: 4.9,
    jobs: 168,
    price: 1000,
    area: 'Mandian, Abbottabad',
    city: 'Abbottabad',
    experience: 10,
    responseTime: '20 mins',
    availableNow: true,
    emergency: false,
    avatarLetter: 'R',
    avatarBg: 'linear-gradient(135deg, #0ea5e9, #0369a1)',
    skills: ['Inverter Diagnostics', 'Gas Refill (R410/R22)', 'AC Jet Wash', 'Compressor Install'],
    verified: true,
    shortDesc: '10+ years servicing split and inverter AC units. Specialist in gas refilling, pressure washing, and compressor card troubleshooting.',
    longBio: 'Welcome to Rehman AC Solutions. I have worked in HVAC servicing for over 10 years, serving both corporate offices and residential houses in Abbottabad. I am trained in inverter power card diagnostics for major brands (Haier, Dawlance, Gree). My primary service is high-pressure water jet split cleaning, which restores air throw and reduces electricity consumption.',
    services: [
      { name: 'AC High-Pressure Jet Wash', desc: 'Chemical water jet cleaning of indoor evaporator and outdoor condenser fins.', price: 1500 },
      { name: 'Refrigerant Gas Leakage Repair', desc: 'Nitrogen pressure testing, brazing copper leaks, and gas top-up.', price: 2500 },
      { name: 'Inverter Compressor Swap', desc: 'Replacing blown outdoor compressor motors and vacuuming lines.', price: 3500 },
      { name: 'Split AC Wall Installation', desc: 'Secure bracket mounting, routing copper pipe line, and power cabling.', price: 2000 }
    ],
    portfolio: [
      { title: 'Gree Inverter Jet Wash', category: 'AC Wash', color: '#0ea5e9' },
      { title: 'Copper Pipe Brazing Test', category: 'AC Leak', color: '#0284c7' },
      { title: 'Outdoor Compressor Mount', category: 'HVAC', color: '#0369a1' }
    ],
    reviews: [
      { reviewerName: 'Ahsan Khan', initial: 'AK', rating: 5, date: '1 week ago', location: 'Mandian, Abbottabad', service: 'AC Jet Cleaning', text: 'Rehman is very thorough. He wrapped the indoor unit in a plastic funnel bag so no dirty water stained my bedroom wallpaper. AC cooling is back to brand new!' },
      { reviewerName: 'Sardar Yaqoob', initial: 'SY', rating: 4.8, date: '3 weeks ago', location: 'Supply, Abbottabad', service: 'Gas Leak Fix', text: 'Vetted technician. Explained that my gas was low due to a small pinhole leak. Patched and refilled it properly.' }
    ]
  },
  {
    id: 4,
    name: 'Bilal Carpenter & Co',
    owner: 'Bilal Ahmed',
    role: 'Woodwork & Locksmith',
    category: 'carpenter',
    rating: 4.7,
    jobs: 63,
    price: 700,
    area: 'Saddar, Rawalpindi',
    city: 'Rawalpindi',
    experience: 5,
    responseTime: '25 mins',
    availableNow: false,
    emergency: true,
    avatarLetter: 'B',
    avatarBg: 'linear-gradient(135deg, #f97316, #c2410c)',
    skills: ['Lock Repair', 'Cabinet Fitment', 'Door Realignment', 'Furniture Polish'],
    verified: true,
    shortDesc: 'Reliable woodworking expert specialized in kitchen cabinets, door fitting adjustments, broken hinge replacements, and lock changes.',
    longBio: 'I am Bilal Ahmed. Woodworking has been my family trade for generations. I provide mobile carpenter services in Saddar, Rawalpindi and surrounding sectors. I carry all manual planer and saw tools to handle squeaking doors, warped wood cupboards, drawer slider breakdowns, and smart handles installations. I also operate emergency lock opening services.',
    services: [
      { name: 'Jammed Door Lock Change', desc: 'Replacing handles and keys for security deadbolts and brass cylinder locks.', price: 1000 },
      { name: 'Kitchen Drawer Slide Repair', desc: 'Replacing broken roller tracks with heavy-duty telescopic steel slides.', price: 800 },
      { name: 'Wood Polish & Buffing', desc: 'Sanding tables and polishing with premium lacquer coats for shiny finish.', price: 2500 },
      { name: 'Cupboard Hinge Realignment', desc: 'Mounting hydraulic hinges and fixing loose wooden holes.', price: 700 }
    ],
    portfolio: [
      { title: 'Mortise Lock Installation', category: 'Locks', color: '#f97316' },
      { title: 'Polished Oak Dining Table', category: 'Polish', color: '#ea580c' },
      { title: 'Modern Sliding Wardrobe Fix', category: 'Cabinetry', color: '#c2410c' }
    ],
    reviews: [
      { reviewerName: 'Hassan Shah', initial: 'HS', rating: 5, date: '2 weeks ago', location: 'Saddar, Rawalpindi', service: 'Door Lock Repair', text: 'My bedroom door lock jammed late night. Bilal arrived on call, opened the lock carefully without scratching the premium wood, and fit a new lock cylinder. Highly professional.' },
      { reviewerName: 'Fouzia Begum', initial: 'FB', rating: 4.5, date: '1 month ago', location: 'Chaklala, Rawalpindi', service: 'Kitchen Hinge Fix', text: 'Satisfied. Fixed three loose kitchen cabinets. Prompt work.' }
    ]
  },
  {
    id: 5,
    name: 'Adeel CCTV & Tech',
    owner: 'Adeel Shah',
    role: 'Security System Installer',
    category: 'cctv',
    rating: 4.8,
    jobs: 51,
    price: 1500,
    area: 'Westridge, Rawalpindi',
    city: 'Rawalpindi',
    experience: 4,
    responseTime: '30 mins',
    availableNow: true,
    emergency: false,
    avatarLetter: 'S',
    avatarBg: 'linear-gradient(135deg, #6366f1, #4338ca)',
    skills: ['CCTV Setup', 'NVR IP Routing', 'Mobile Feed Setup', 'WiFi Extension'],
    verified: true,
    shortDesc: 'Vetted specialist in home security setups, high-definition IP camera layouts, coaxial cabling, NVR configuring, and remote mobile viewing.',
    longBio: 'I am Adeel Shah, a technology technician specializing in security hardware installations. I assist homeowners in setting up reliable surveillance systems (Hikvision, Dahua). I design optimal camera angles to eliminate blind spots around boundary walls, run neat weatherproof conduit wiring, and configure NVR systems for online remote phone viewing.',
    services: [
      { name: '4-Camera Setup & Cabling', desc: 'Mounting cameras, running outdoor duct conduit and wiring to DVR.', price: 4000 },
      { name: 'NVR Remote Configuration', desc: 'Configuring network settings to stream active cameras on mobile apps.', price: 1500 },
      { name: 'IP Camera Troubleshooting', desc: 'Repairing power supply faults, fixing video loss, or swapping lenses.', price: 1200 },
      { name: 'Home Smart Doorbell Install', desc: 'Installing wireless camera doorbells with digital indoor chime.', price: 1800 }
    ],
    portfolio: [
      { title: 'Conduit Cable Wall Run', category: 'Wiring', color: '#6366f1' },
      { title: 'Outdoor HD Camera Angle', category: 'Camera', color: '#4f46e5' },
      { title: 'Rack NVR Setup Config', category: 'NVR', color: '#4338ca' }
    ],
    reviews: [
      { reviewerName: 'Major Tariq', initial: 'MT', rating: 5, date: '3 weeks ago', location: 'Westridge, Rawalpindi', service: 'NVR Mobile Setup', text: 'Adeel installed 6 IP cameras in my house. The wiring is completely hidden inside plastic conduits. He configured the Hik-Connect application on my phone. Very clean work.' },
      { reviewerName: 'Usman Ghani', initial: 'UG', rating: 4.6, date: '2 months ago', location: 'Adiala Road, Rawalpindi', service: 'Camera Swap', text: 'Responsive tech. Fixed my video signal loss issue by replacing a faulty power adapter.' }
    ]
  },
  {
    id: 6,
    name: 'Sajid Damp & Paint Works',
    owner: 'Sajid Mahmood',
    role: 'Wall Treatment & Painter',
    category: 'painter',
    rating: 4.6,
    jobs: 78,
    price: 1200,
    area: 'Johar Town, Lahore',
    city: 'Lahore',
    experience: 12,
    responseTime: '40 mins',
    availableNow: false,
    emergency: false,
    avatarLetter: 'S',
    avatarBg: 'linear-gradient(135deg, #a855f7, #7e22ce)',
    skills: ['Damp Proofing', 'Wall Scraping', 'Premium Emulsion', 'Weather Sheet'],
    verified: false,
    shortDesc: 'Experienced wall specialist specialized in damp (Seem) treatments, wall scraping, plastering, and fine emulsion finishes.',
    longBio: 'I am Sajid Mahmood, a professional painter with over 12 years of work in interior and exterior wall finishes. I specialize in treating damp walls (seem), which is a common issue in Lahore households. I apply anti-damp chemical coats before executing plaster patching and painting to ensure the paint does not peel off for years. I only use premium brands (Berger, ICI Dulux).',
    services: [
      { name: 'Wall Damp Chemical Treatment', desc: 'Scraping paint, injecting anti-damp chemical coating, and plastering.', price: 3000 },
      { name: 'Room Wall Painting (Single)', desc: 'Double coat emulsion finish including basic putty prep.', price: 4500 },
      { name: 'Main Gate Gloss Painting', desc: 'Removing rust, applying primer, and painting with gloss oil paint.', price: 2500 }
    ],
    portfolio: [
      { title: 'Anti-Damp Chemical Base', category: 'Damp Treatment', color: '#a855f7' },
      { title: 'Dulux Emulsion Feature Wall', category: 'Paint', color: '#9333ea' },
      { title: 'Weather Sheet Boundary Finish', category: 'Exterior', color: '#7e22ce' }
    ],
    reviews: [
      { reviewerName: 'Dr. Shahzad', initial: 'DS', rating: 4.8, date: '1 month ago', location: 'Johar Town, Lahore', service: 'Damp Treatment', text: 'Sajid treated our drawing room walls which had serious peeling due to dampness. The plaster finish is perfectly level and the top paint coat looks beautiful. Hardworking team.' },
      { reviewerName: 'Rubina Begum', initial: 'RB', rating: 4.4, date: '3 months ago', location: 'Model Town, Lahore', service: 'Emulsion Painting', text: 'Good paint job on our bedrooms. Took extra care to cover furniture with drop cloths.' }
    ]
  },
  {
    id: 7,
    name: 'Danish Cooling Experts',
    owner: 'Danish Masood',
    role: 'Senior AC Technician',
    category: 'ac',
    rating: 4.7,
    jobs: 110,
    price: 800,
    area: 'F-10, Islamabad',
    city: 'Islamabad',
    experience: 7,
    responseTime: '18 mins',
    availableNow: true,
    emergency: true,
    avatarLetter: 'D',
    avatarBg: 'linear-gradient(135deg, #0ea5e9, #2563eb)',
    skills: ['AC Mounting', 'Leak Testing', 'Split Wash', 'Board Diagnostics'],
    verified: true,
    shortDesc: '7 years in split AC maintenance. Specializes in residential and commercial ductless air conditioning systems.',
    longBio: 'Assalam-o-Alaikum, I am Danish Masood. I specialize in inverter AC diagnostic board fixing and chemical split jet washes. I am active across G-9, F-10, and E-11 sectors in Islamabad. I guarantee transparent visit fees and prompt service.',
    services: [
      { name: 'AC Split Cleaning Service', desc: 'Standard filter wash and indoor coil disinfection.', price: 1000 },
      { name: 'Copper Pipe Insulation Wrap', desc: 'Wrapping exposed outdoor copper pipes to improve efficiency.', price: 800 },
      { name: 'AC Gas Top Up', desc: 'Adding refrigerant gas pressure to match manufacturer levels.', price: 1800 }
    ],
    portfolio: [
      { title: 'Board Diagnostics Test', category: 'AC Card', color: '#3b82f6' },
      { title: 'Split Mount Bracket Fit', category: 'Mounting', color: '#1e3a8a' }
    ],
    reviews: [
      { reviewerName: 'Fahad Malik', initial: 'FM', rating: 4.8, date: '3 weeks ago', location: 'F-11, Islamabad', service: 'Standard AC Wash', text: 'Polite worker, cleaned the AC split. The cooling has significantly improved. Fair prices.' }
    ]
  },
  {
    id: 8,
    name: 'Saad Cleaners & Maintenance',
    owner: 'Saad Mughal',
    role: 'Home Hygiene Expert',
    category: 'cleaning',
    rating: 4.8,
    jobs: 85,
    price: 1200,
    area: 'Supply Area, Abbottabad',
    city: 'Abbottabad',
    experience: 5,
    responseTime: '22 mins',
    availableNow: true,
    emergency: false,
    avatarLetter: 'S',
    avatarBg: 'linear-gradient(135deg, #10b981, #047857)',
    skills: ['Sofa Cleaning', 'Carpet Wash', 'Deep Kitchen Cleaning', 'Floor Buffing'],
    verified: true,
    shortDesc: 'Professional deep house cleaning expert using eco-friendly detergents and specialized vacuum extractors.',
    longBio: 'I am Saad Mughal, offering professional hygiene services in Abbottabad. We specialize in deep kitchen grease cleaning, sofa water extraction washing, and marble floor disinfection. We use premium imported chemical agents that are safe for pets and children.',
    services: [
      { name: '5-Seater Sofa Water Extraction', desc: 'Removing stains, dust mites and sweat smells using shampoo wash.', price: 2500 },
      { name: 'Deep Kitchen Grease Clean', desc: 'Degreasing stove exhaust hood, cabinets tiles and sinks sanitizing.', price: 3000 },
      { name: 'Marble Floor Machine Scrub', desc: 'Scrubbing marble floors to remove black stains and restore shine.', price: 4000 }
    ],
    portfolio: [
      { title: 'Soiled Sofa Extraction Wash', category: 'Sofa Clean', color: '#10b981' },
      { title: 'Clean Stainless Kitchen Hood', category: 'Kitchen Degrease', color: '#059669' }
    ],
    reviews: [
      { reviewerName: 'Hina Jadoon', initial: 'HJ', rating: 5, date: '1 month ago', location: 'Supply, Abbottabad', service: 'Sofa Deep Clean', text: 'My drawing room sofa was stained with tea marks. Saad Mughal washed it using vacuum spray machines. The stains are completely gone and it smells fresh. Outstanding service.' }
    ]
  }
]

function App() {
  // Navigation Routing States
  // 'home' | 'listing' | 'profile' | 'customer-dashboard' | 'worker-onboarding' | 'worker-dashboard'
  const [view, setView] = useState('home')
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('all')
  const [selectedWorkerId, setSelectedWorkerId] = useState(null)
  
  // Dynamic Workers & Bookings databases (simulation states)
  const [registeredWorkers, setRegisteredWorkers] = useState([...WORKERS_DB])
  const [customerBookings, setCustomerBookings] = useState([
    {
      id: 'FK-89421',
      workerId: 1,
      workerName: 'Ali Electric Works',
      service: 'Main DB Box & Breaker Install',
      price: 1800,
      date: '2026-07-04',
      timeSlot: '10:00 AM - 12:00 PM',
      status: 'requested',
      address: 'House 4, Street 12, G-9',
      city: 'Islamabad',
      phone: '0300-1234567',
      notes: 'Please check the main trip switch as well.'
    },
    {
      id: 'FK-74312',
      workerId: 2,
      workerName: 'Hamza Plumbing Services',
      service: 'Bathroom Leakage Isolation',
      price: 1200,
      date: '2026-06-25',
      timeSlot: '02:00 PM - 04:00 PM',
      status: 'completed',
      address: 'Flat 2B, Block C, Gulberg',
      city: 'Lahore',
      phone: '0300-1234567',
      rating: 5,
      review: 'Hamza fixed the bathroom joint leakage neatly. Great service.'
    },
    {
      id: 'FK-43219',
      workerId: 3,
      workerName: 'Rehman AC Solutions',
      service: 'AC High-Pressure Jet Wash',
      price: 1500,
      date: '2026-06-10',
      timeSlot: '11:00 AM - 01:00 PM',
      status: 'completed',
      address: 'House A-9, Mandian',
      city: 'Abbottabad',
      phone: '0300-1234567',
      rating: 4.8,
      review: 'Clean split wash. Air flow improved.'
    }
  ])
  const [savedWorkers, setSavedWorkers] = useState([1, 2])
  const [dashboardWorkerId, setDashboardWorkerId] = useState(1)
  const [isWorkerOnline, setIsWorkerOnline] = useState(true)

  // AI State
  const [aiInputText, setAiInputText] = useState('')
  const [aiLoading, setAiLoading] = useState(false)
  const [aiResult, setAiResult] = useState(null)
  const [shouldAutoDiagnose, setShouldAutoDiagnose] = useState(false)

  const handlePresetClick = (preset) => {
    setAiInputText(preset.text)
    setShouldAutoDiagnose(true)
    navigateToView('ai-diagnosis')
  }
  
  // Navigation Drawer
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  // Emergency States
  const [emergencyOpen, setEmergencyOpen] = useState(false)
  const [emergencyPhone, setEmergencyPhone] = useState('')
  const [emergencySubmitted, setEmergencySubmitted] = useState(false)

  // Partner Form State
  const [partnerSubmitted, setPartnerSubmitted] = useState(false)
  const [partnerName, setPartnerName] = useState('')
  const [partnerPhone, setPartnerPhone] = useState('')
  const [partnerCat, setPartnerCat] = useState('electrician')
  const [partnerExp, setPartnerExp] = useState('3')

  // Listing Page Search & Filter states
  const [listingSearch, setListingSearch] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')
  const [filterCity, setFilterCity] = useState('all')
  const [filterRating, setFilterRating] = useState('all')
  const [filterVerifiedOnly, setFilterVerifiedOnly] = useState(false)
  const [filterAvailableNow, setFilterAvailableNow] = useState(false)
  const [filterEmergencyOnly, setFilterEmergencyOnly] = useState(false)
  const [filterMaxPrice, setFilterMaxPrice] = useState(2000)
  const [filterExperienceMin, setFilterExperienceMin] = useState('all')
  const [sortBy, setSortBy] = useState('top-rated')

  // Worker Profile Tab State
  const [activeProfileTab, setActiveProfileTab] = useState('about')
  
  // Worker Profile Booking Sidebar State
  const [bookingService, setBookingService] = useState('')
  const [bookingDate, setBookingDate] = useState('')
  const [bookingTime, setBookingTime] = useState('10:00 AM')
  const [bookingAddress, setBookingAddress] = useState('')
  const [bookingPhone, setBookingPhone] = useState('')
  const [bookingSuccessOpen, setBookingSuccessOpen] = useState(false)

  // Booking Flow Core States
  const [bookingWorker, setBookingWorker] = useState(null)
  const [bookingServicePrice, setBookingServicePrice] = useState(0)
  const [bookingName, setBookingName] = useState('')
  const [bookingCity, setBookingCity] = useState('Islamabad')
  const [bookingNotes, setBookingNotes] = useState('')
  const [bookingEmergency, setBookingEmergency] = useState(false)
  const [bookingPaymentMethod, setBookingPaymentMethod] = useState('cash')
  const [bookingId, setBookingId] = useState('')
  const [bookingStatus, setBookingStatus] = useState('requested') // 'requested' | 'accepted' | 'on_the_way' | 'in_progress' | 'completed'

  // Mock Review Rating States
  const [reviewRating, setReviewRating] = useState(0)
  const [reviewHoverRating, setReviewHoverRating] = useState(0)
  const [reviewText, setReviewText] = useState('')
  const [reviewSubmitted, setReviewSubmitted] = useState(false)

  // Scroll References (Used inside home view)
  const homeAiSectionRef = useRef(null)
  const homeCategorySectionRef = useRef(null)
  const homeWorkerSectionRef = useRef(null)
  const homeJoinSectionRef = useRef(null)

  // Sync category filter from homepage navigation to Listing Page filter
  useEffect(() => {
    setFilterCategory(selectedCategoryFilter)
  }, [selectedCategoryFilter])

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [view, selectedWorkerId])

  const navigateToView = (targetView, catFilter = 'all', workerId = null) => {
    setSelectedCategoryFilter(catFilter)
    setFilterCategory(catFilter)
    setSelectedWorkerId(workerId)
    
    // Preset booking selection to the worker's details if navigating to profile or booking
    if (workerId) {
      const selectedWorkerObj = registeredWorkers.find(w => w.id === workerId)
      if (selectedWorkerObj) {
        setBookingWorker(selectedWorkerObj)
        setBookingCity(selectedWorkerObj.city)
        if (selectedWorkerObj.services && selectedWorkerObj.services.length > 0) {
          setBookingService(selectedWorkerObj.services[0].name)
          setBookingServicePrice(selectedWorkerObj.services[0].price)
        } else {
          setBookingService('General Diagnostic inspection')
          setBookingServicePrice(selectedWorkerObj.price)
        }
      }
    }
    
    if (targetView === 'profile' && workerId) {
      setActiveProfileTab('about')
      setBookingSuccessOpen(false)
    }
    
    setView(targetView)
    setMobileMenuOpen(false)
  }

  // Trigger Mock AI diagnosis
  const handleAiDiagnose = (textToDiagnose = aiInputText) => {
    if (!textToDiagnose.trim()) return
    setAiLoading(true)
    setAiResult(null)

    setTimeout(() => {
      // Find matching preset
      const presetMatches = [
        { key: "ac", category: "ac", urgency: "HIGH", cost: "Rs. 1,500 - Rs. 3,500", diagnosis: "Likely compressor capacitor defect or refrigerant pressure gas drop. Avoid continuous running." },
        { key: "sink", category: "plumber", urgency: "HIGH", cost: "Rs. 800 - Rs. 2,000", diagnosis: "Corroded mixer coupler or cracked PVC waste line assembly under bathroom/kitchen sink." },
        { key: "spark", category: "electrician", urgency: "CRITICAL", cost: "Rs. 1,000 - Rs. 2,500", diagnosis: "Electrical arcing inside main distribution panel or switch terminal. Severe hazard! Shut main MCB immediately." },
        { key: "lock", category: "carpenter", urgency: "MEDIUM", cost: "Rs. 800 - Rs. 1,500", diagnosis: "Brass cylinder pins friction lock or frame misalignment due to moisture swelling." }
      ]

      const matched = presetMatches.find(p => textToDiagnose.toLowerCase().includes(p.key))

      if (matched) {
        setAiResult(matched)
      } else {
        // Simple search heuristic
        let detected = 'electrician'
        if (textToDiagnose.toLowerCase().includes('leak') || textToDiagnose.toLowerCase().includes('pipe') || textToDiagnose.toLowerCase().includes('drain')) {
          detected = 'plumber'
        } else if (textToDiagnose.toLowerCase().includes('ac') || textToDiagnose.toLowerCase().includes('cooling') || textToDiagnose.toLowerCase().includes('cool')) {
          detected = 'ac'
        } else if (textToDiagnose.toLowerCase().includes('wood') || textToDiagnose.toLowerCase().includes('lock') || textToDiagnose.toLowerCase().includes('door') || textToDiagnose.toLowerCase().includes('cabinet')) {
          detected = 'carpenter'
        } else if (textToDiagnose.toLowerCase().includes('camera') || textToDiagnose.toLowerCase().includes('cctv') || textToDiagnose.toLowerCase().includes('security')) {
          detected = 'cctv'
        } else if (textToDiagnose.toLowerCase().includes('paint') || textToDiagnose.toLowerCase().includes('wall') || textToDiagnose.toLowerCase().includes('damp')) {
          detected = 'painter'
        } else if (textToDiagnose.toLowerCase().includes('clean') || textToDiagnose.toLowerCase().includes('sofa') || textToDiagnose.toLowerCase().includes('wash')) {
          detected = 'cleaning'
        } else if (textToDiagnose.toLowerCase().includes('fridge') || textToDiagnose.toLowerCase().includes('machine') || textToDiagnose.toLowerCase().includes('appliance')) {
          detected = 'appliance'
        }

        setAiResult({
          category: detected,
          urgency: "MEDIUM",
          cost: "Rs. 800 - Rs. 2,200",
          diagnosis: `System suggests booking a physical diagnostic inspection for ${detected} related repair. Match determined by keywords.`,
          summary: textToDiagnose
        })
      }
      setAiLoading(false)
    }, 1000)
  }

  const handlePartnerSubmit = (e) => {
    e.preventDefault()
    if (!partnerName || !partnerPhone) return
    setPartnerSubmitted(true)
  }

  const handleEmergencySubmit = (e) => {
    e.preventDefault()
    if (!emergencyPhone) return
    setEmergencySubmitted(true)
    setTimeout(() => {
      setEmergencyOpen(false)
      setEmergencySubmitted(false)
      setEmergencyPhone('')
    }, 3000)
  }

  const handleBookingSubmit = (e) => {
    e.preventDefault()
    if (!bookingDate || !bookingAddress || !bookingPhone) {
      alert("Please fill in all booking fields.")
      return
    }
    if (selectedWorker) {
      setBookingWorker(selectedWorker)
      setBookingCity(selectedWorker.city)
      const serviceObj = selectedWorker.services.find(s => s.name === bookingService)
      setBookingServicePrice(serviceObj ? serviceObj.price : selectedWorker.price)
    }
    setView('booking')
  }

  const handleCheckoutSubmit = (e) => {
    e.preventDefault()
    if (!bookingDate || !bookingAddress || !bookingPhone || !bookingName) {
      alert("Please fill in all required fields.")
      return
    }
    
    // Generate a mock booking ID
    const generatedId = `FK-${Math.floor(10000 + Math.random() * 90000)}`
    setBookingId(generatedId)
    
    // Reset review state
    setReviewRating(0)
    setReviewHoverRating(0)
    setReviewText('')
    setReviewSubmitted(false)
    
    // Set initial status to requested
    setBookingStatus('requested')

    // Append new booking to dynamic list
    const newBookingObj = {
      id: generatedId,
      workerId: bookingWorker ? bookingWorker.id : 1,
      workerName: bookingWorker ? bookingWorker.name : 'Ali Electric Works',
      service: bookingService || 'General Diagnostic inspection',
      price: bookingServicePrice || (bookingWorker ? bookingWorker.price : 600),
      date: bookingDate,
      timeSlot: bookingTime || '10:00 AM',
      status: 'requested',
      address: bookingAddress,
      city: bookingCity || 'Islamabad',
      phone: bookingPhone,
      notes: bookingNotes || '',
      paymentMethod: bookingPaymentMethod
    }
    setCustomerBookings([newBookingObj, ...customerBookings])
    
    // Navigate to Success Page
    setView('booking-success')
  }

  // Filter & Sort Logic for Listing Page
  const processedWorkers = registeredWorkers.filter((worker) => {
    // Search filter
    if (listingSearch.trim() !== '') {
      const term = listingSearch.toLowerCase()
      const matchName = worker.name.toLowerCase().includes(term)
      const matchOwner = worker.owner.toLowerCase().includes(term)
      const matchSkills = worker.skills.some(s => s.toLowerCase().includes(term))
      const matchDesc = worker.shortDesc.toLowerCase().includes(term)
      if (!matchName && !matchOwner && !matchSkills && !matchDesc) return false
    }

    // Category filter
    if (filterCategory !== 'all' && worker.category !== filterCategory) return false

    // City filter
    if (filterCity !== 'all' && worker.city !== filterCity) return false

    // Rating filter
    if (filterRating !== 'all') {
      if (worker.rating < parseFloat(filterRating)) return false
    }

    // Verified
    if (filterVerifiedOnly && !worker.verified) return false

    // Available now
    if (filterAvailableNow && !worker.availableNow) return false

    // Emergency available
    if (filterEmergencyOnly && !worker.emergency) return false

    // Visit Fee Max
    if (worker.price > filterMaxPrice) return false

    // Experience Min
    if (filterExperienceMin !== 'all') {
      const minYears = parseInt(filterExperienceMin)
      if (worker.experience < minYears) return false
    }

    return true
  }).sort((a, b) => {
    // Sort logic
    if (sortBy === 'top-rated') return b.rating - a.rating
    if (sortBy === 'lowest-fee') return a.price - b.price
    if (sortBy === 'experience') return b.experience - a.experience
    if (sortBy === 'response') {
      const getMins = (str) => parseInt(str.split(' ')[0]) || 99
      return getMins(a.responseTime) - getMins(b.responseTime)
    }
    return 0
  })

  // Selected Worker Object for Profile Page
  const selectedWorker = registeredWorkers.find(w => w.id === selectedWorkerId)

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Navbar (Common across all pages) */}
      <header className="header-sticky">
        <div className="container">
          <div className="navbar-wrapper">
            
            {/* Logo */}
            <button onClick={() => navigateToView('home')} className="navbar-brand">
              <span>Fix</span><span className="navbar-brand-accent">Kar</span>
            </button>

            {/* Navigation links */}
            <nav className="navbar-menu">
              <button onClick={() => navigateToView('home')} className={`navbar-link ${view === 'home' ? 'active' : ''}`}>
                Home
              </button>
              <button 
                onClick={() => {
                  navigateToView('listing', 'all')
                }} 
                className={`navbar-link ${view === 'listing' ? 'active' : ''}`}
              >
                Find Workers
              </button>
              <button 
                onClick={() => {
                  navigateToView('ai-diagnosis')
                }} 
                className={`navbar-link ${view === 'ai-diagnosis' ? 'active' : ''}`}
              >
                AI Diagnosis
              </button>
              <button 
                onClick={() => {
                  navigateToView('worker-onboarding')
                }} 
                className={`navbar-link ${view === 'worker-onboarding' ? 'active' : ''}`}
              >
                Become a Worker
              </button>
              <button 
                onClick={() => {
                  navigateToView('customer-dashboard')
                }} 
                className={`navbar-link ${view === 'customer-dashboard' ? 'active' : ''}`}
              >
                Client Portal
              </button>
              <button 
                onClick={() => {
                  navigateToView('worker-dashboard')
                }} 
                className={`navbar-link ${view === 'worker-dashboard' ? 'active' : ''}`}
              >
                Worker Portal
              </button>
            </nav>

            {/* Action buttons */}
            <div className="navbar-actions">
              <button 
                onClick={() => {
                  navigateToView('worker-onboarding')
                }} 
                className="btn btn-sm btn-secondary btn-become-worker"
              >
                Become Partner
              </button>
              <button onClick={() => navigateToView('listing', 'all')} className="btn btn-sm btn-primary">
                Book Service
              </button>
              
              {/* Hamburger drawer trigger */}
              <button className="navbar-toggle" onClick={() => setMobileMenuOpen(true)}>
                <Menu size={24} />
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Responsive mobile menu drawer */}
      <div className={`mobile-nav-overlay ${mobileMenuOpen ? 'open' : ''}`} onClick={() => setMobileMenuOpen(false)}>
        <div className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`} onClick={(e) => e.stopPropagation()}>
          <div className="mobile-nav-header">
            <span className="navbar-brand">Fix<span className="navbar-brand-accent">Kar</span></span>
            <button onClick={() => setMobileMenuOpen(false)} style={{ padding: 4 }}>
              <X size={24} />
            </button>
          </div>
          <div className="mobile-nav-links">
            <button className="mobile-nav-link" style={{ textAlign: 'left' }} onClick={() => navigateToView('home')}>Home</button>
            <button className="mobile-nav-link" style={{ textAlign: 'left' }} onClick={() => navigateToView('listing', 'all')}>Browse Workers</button>
            <button className="mobile-nav-link" style={{ textAlign: 'left' }} onClick={() => navigateToView('ai-diagnosis')}>AI Diagnosis</button>
            <button className="mobile-nav-link" style={{ textAlign: 'left' }} onClick={() => navigateToView('worker-onboarding')}>Become a Worker</button>
            <button className="mobile-nav-link" style={{ textAlign: 'left' }} onClick={() => navigateToView('customer-dashboard')}>Client Portal</button>
            <button className="mobile-nav-link" style={{ textAlign: 'left' }} onClick={() => navigateToView('worker-dashboard')}>Worker Portal</button>
          </div>
          <div className="mobile-nav-actions">
            <button onClick={() => navigateToView('worker-onboarding')} className="btn btn-secondary">Become Partner</button>
            <button onClick={() => navigateToView('listing', 'all')} className="btn btn-primary">Book Service</button>
          </div>
        </div>
      </div>


      {/* ==========================================================
         VIEW 1: HOMEPAGE (Conditioned)
         ========================================================== */}
      {view === 'home' && (
        <>
          {/* Hero Section */}
          <section className="hero-section">
            <div className="container">
              <div className="hero-grid">
                
                <div className="hero-content">
                  <div className="hero-tag">
                    <Shield size={16} className="trust-check-icon" style={{ color: 'var(--color-primary-light)' }} />
                    Pakistan's First Trust-First Home Services App
                  </div>
                  <h1 className="hero-title">
                    Book verified local <span>electricians, plumbers & tech experts</span> in minutes.
                  </h1>
                  <p className="hero-description">
                    Don't rely on random referrals. FixKar connects you with physically screened, background-verified professionals for your exact home repairs.
                  </p>
                  
                  <div className="hero-ctas">
                    <button onClick={() => navigateToView('listing', 'all')} className="btn btn-lg btn-primary">
                      Find a Professional
                      <ArrowRight size={18} />
                    </button>
                    <button 
                      onClick={() => homeJoinSectionRef.current?.scrollIntoView({ behavior: 'smooth' })} 
                      className="btn btn-lg btn-secondary"
                    >
                      Join as Partner
                    </button>
                  </div>

                  <div className="hero-stats">
                    <div className="hero-stat-item">
                      <span className="hero-stat-number">100%</span>
                      <span className="hero-stat-label">Verified Workers</span>
                    </div>
                    <div className="hero-stat-item">
                      <span className="hero-stat-number">40 Mins</span>
                      <span className="hero-stat-label">Avg. Response Time</span>
                    </div>
                    <div className="hero-stat-item">
                      <span className="hero-stat-number">15,000+</span>
                      <span className="hero-stat-label">Jobs Completed</span>
                    </div>
                  </div>
                </div>

                {/* AI diagnose terminal */}
                <div className="hero-visual">
                  <div className="ai-terminal" ref={homeAiSectionRef}>
                    <div className="ai-terminal-header">
                      <div className="ai-terminal-dots">
                        <span className="ai-terminal-dot"></span>
                        <span className="ai-terminal-dot"></span>
                        <span className="ai-terminal-dot"></span>
                      </div>
                      <div className="ai-terminal-title">FixKar Smart Diagnosis</div>
                      <Sparkles size={16} style={{ color: '#eab308' }} />
                    </div>
                    
                    <div className="ai-terminal-body">
                      <div className="ai-input-group">
                        <label className="ai-input-label">Describe your issue in plain words</label>
                        <textarea 
                          className="ai-textarea"
                          placeholder="e.g. My AC starts up but blows warm air and makes a clicking sound..."
                          value={aiInputText}
                          onChange={(e) => setAiInputText(e.target.value)}
                        />
                      </div>

                      {/* AI Presets */}
                      <div style={{ marginBottom: 20 }}>
                        <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-text-muted)', display: 'block', marginBottom: 8, textTransform: 'uppercase' }}>
                          Try Example Problems:
                        </span>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                          <button type="button" className="worker-skill-chip" onClick={() => handlePresetClick({ text: "AC starts but not cooling room" })}>AC runs but not cooling</button>
                          <button type="button" className="worker-skill-chip" onClick={() => handlePresetClick({ text: "Kitchen sink leaking under cupboard" })}>Kitchen sink leaking</button>
                          <button type="button" className="worker-skill-chip" onClick={() => handlePresetClick({ text: "Light flickering switchboard sparks" })}>Switchboard sparks</button>
                          <button type="button" className="worker-skill-chip" onClick={() => handlePresetClick({ text: "Wooden lock jammed locked inside" })}>Door lock jammed</button>
                        </div>
                      </div>

                      <button 
                        onClick={() => {
                          setShouldAutoDiagnose(true)
                          navigateToView('ai-diagnosis')
                        }} 
                        disabled={!aiInputText.trim()}
                        className="ai-diagnose-btn"
                      >
                        <Search size={16} />
                        Analyze Issue in AI Diagnosis Hub
                        <ArrowRight size={14} style={{ marginLeft: 'auto' }} />
                      </button>

                      {aiResult && (
                        <div className="ai-results-panel">
                          <div className="ai-results-header">
                            <span className="ai-results-category">
                              Category: {CATEGORIES.find(c => c.id === aiResult.category)?.name || aiResult.category}
                            </span>
                            <span className={`badge ${aiResult.urgency === 'CRITICAL' ? 'badge-urgent' : 'badge-primary'} ai-results-badge`}>
                              {aiResult.urgency} Urgency
                            </span>
                          </div>
                          
                          <div className="ai-results-meta">
                            <div className="ai-meta-item">
                              <span className="ai-meta-label">Est. Cost Range</span>
                              <span className="ai-meta-value">{aiResult.cost}</span>
                            </div>
                            <div className="ai-meta-item">
                              <span className="ai-meta-label">Match Speed</span>
                              <span className="ai-meta-value">Instant Vetting</span>
                            </div>
                          </div>

                          <div className="ai-results-summary">
                            <strong>AI Diagnostic: </strong>{aiResult.diagnosis}
                          </div>

                          <button 
                            onClick={() => {
                              setSelectedCategoryFilter(aiResult.category)
                              navigateToView('listing', aiResult.category)
                            }}
                            className="ai-results-btn"
                          >
                            Browse Matching {CATEGORIES.find(c => c.id === aiResult.category)?.name}s
                            <ChevronRight size={14} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* Categories Grid */}
          <section className="section-spacing" ref={homeCategorySectionRef}>
            <div className="container">
              <div className="section-header">
                <span className="section-subtitle">Hyperlocal Services</span>
                <h2 className="section-title">What repair do you need help with?</h2>
                <p className="section-description">
                  Select a category to view verified technicians servicing your location with flat inspection pricing.
                </p>
              </div>

              <div className="category-grid">
                {CATEGORIES.map((cat) => {
                  const IconComp = cat.icon
                  return (
                    <div key={cat.id} className="category-card">
                      <div>
                        <div className="category-icon-wrapper" style={{ backgroundColor: cat.bg, color: cat.color }}>
                          <IconComp size={24} />
                        </div>
                        <h3 className="category-title">{cat.name}</h3>
                        <p className="category-desc">{cat.desc}</p>
                      </div>
                      
                      <div className="category-footer">
                        <div className="category-price">
                          Visit fee <br />
                          <span>Rs. {cat.price}</span>
                        </div>
                        <button 
                          onClick={() => {
                            setSelectedCategoryFilter(cat.id)
                            navigateToView('listing', cat.id)
                          }}
                          className="category-link"
                        >
                          <ChevronRight size={18} />
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>

          {/* How It Works */}
          <section className="section-spacing how-it-works-bg">
            <div className="container">
              <div className="section-header">
                <span className="section-subtitle">Simple Workflow</span>
                <h2 className="section-title">How FixKar ensures a seamless job</h2>
                <p className="section-description">
                  We have eliminated the friction of local labor matching. Find, coordinate and close jobs in 4 structured steps.
                </p>
              </div>

              <div className="steps-grid">
                <div className="step-card">
                  <div className="step-num-container"><span className="step-number">1</span></div>
                  <h3 className="step-title">Describe the Problem</h3>
                  <p className="step-desc">Input details in our AI diagnosis bar to automatically detect category and estimate pricing.</p>
                </div>
                <div className="step-card">
                  <div className="step-num-container"><span className="step-number">2</span></div>
                  <h3 className="step-title">Select Vetted Partner</h3>
                  <p className="step-desc">Compare vetted nearby workers by real client ratings, historical job volume and distance.</p>
                </div>
                <div className="step-card">
                  <div className="step-num-container"><span className="step-number">3</span></div>
                  <h3 className="step-title">On-Site Dispatch</h3>
                  <p className="step-desc">The worker arrives in an official FixKar vest carrying verification ID cards for security.</p>
                </div>
                <div className="step-card">
                  <div className="step-num-container"><span className="step-number">4</span></div>
                  <h3 className="step-title">Inspected Pay</h3>
                  <p className="step-desc">Release payment only when you are 100% satisfied with the work. Rate your technician.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Why Choose Us */}
          <section className="section-spacing">
            <div className="container">
              <div className="section-header">
                <span className="section-subtitle">The FixKar Advantage</span>
                <h2 className="section-title">Why households trust our network</h2>
                <p className="section-description">
                  Unlike raw online classified directories, we stand by the quality and safety of our service providers.
                </p>
              </div>

              <div className="why-grid">
                <div className="why-card">
                  <div className="why-icon-box"><Shield size={22} /></div>
                  <div>
                    <h3 className="why-title">Biometric & CNIC Screening</h3>
                    <p className="why-desc">Every partner goes through a rigorous criminal background check and physical verification at our hub before getting dispatched.</p>
                  </div>
                </div>
                <div className="why-card">
                  <div className="why-icon-box"><Clock size={22} /></div>
                  <div>
                    <h3 className="why-title">45-Minute Emergency Response</h3>
                    <p className="why-desc">Got a major pipe burst or electric spark? Our local response team reaches Abbottabad, Islamabad & Lahore within 45 minutes.</p>
                  </div>
                </div>
                <div className="why-card">
                  <div className="why-icon-box"><Award size={22} /></div>
                  <div>
                    <h3 className="why-title">No-Overcharging Guarantee</h3>
                    <p className="why-desc">We verify service costs. You pay standard rates transparently based on standard pricing guidelines, avoiding local contractor hikes.</p>
                  </div>
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--color-border)', marginTop: 50, paddingTop: 30, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <h4 style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-text-title)', marginBottom: 20 }}>FixKar Trust & Protection Protocols</h4>
                <div className="trust-checklist">
                  <div className="trust-check-item"><Check size={16} className="trust-check-icon" /><span>CNIC Verified Government Identity Records</span></div>
                  <div className="trust-check-item"><Check size={16} className="trust-check-icon" /><span>FixKar Official Wear and Physical ID Card Check</span></div>
                  <div className="trust-check-item"><Check size={16} className="trust-check-icon" /><span>10-Day Service Guarantee Cover</span></div>
                  <div className="trust-check-item"><Check size={16} className="trust-check-icon" /><span>Digital Payment Receipts and Work Records</span></div>
                </div>
              </div>
            </div>
          </section>

          {/* Featured Workers */}
          <section className="section-spacing" style={{ backgroundColor: 'var(--color-bg-white)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }} ref={homeWorkerSectionRef}>
            <div className="container">
              <div className="section-header">
                <span className="section-subtitle">Top Vetted Specialists</span>
                <h2 className="section-title">Featured Service Providers</h2>
                <p className="section-description">
                  Book highly experienced professionals ranked by customer satisfaction, proximity, and promptness.
                </p>
              </div>

              <div className="workers-grid">
                {registeredWorkers.slice(0, 4).map((worker) => (
                  <div key={worker.id} className="worker-card">
                    <div className="worker-header">
                      <div className="worker-profile-img" style={{ background: worker.avatarBg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 24, fontWeight: '800', fontFamily: 'var(--font-title)' }}>
                        {worker.avatarLetter}
                      </div>
                      {worker.verified && (
                        <div className="worker-badge-container">
                          <span className="badge badge-verified">
                            <Check size={12} style={{ strokeWidth: 3 }} /> Verified
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="worker-body">
                      <h3 className="worker-name">{worker.name}</h3>
                      <div className="worker-role">{worker.role}</div>
                      
                      <div className="worker-rating-row">
                        <div style={{ display: 'flex', alignItems: 'center', color: 'var(--color-rating-yellow)', gap: 2 }}>
                          <Star size={14} fill="currentColor" />
                          <strong>{worker.rating}</strong>
                        </div>
                        <span className="worker-jobs">({worker.jobs} jobs completed)</span>
                      </div>

                      <div className="worker-location">
                        <MapPin size={14} />
                        <span>{worker.area}</span>
                      </div>

                      <div className="worker-skills">
                        {worker.skills.slice(0, 3).map((skill, index) => (
                          <span key={index} className="worker-skill-chip">{skill}</span>
                        ))}
                      </div>

                      <div className="worker-footer">
                        <div className="worker-price">
                          Visit Fee <br />
                          <span className="worker-price-val">Rs. {worker.price}</span>
                        </div>
                        <button onClick={() => navigateToView('profile', 'all', worker.id)} className="btn btn-sm btn-primary">
                          View Profile
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ textAlign: 'center' }}>
                <button onClick={() => navigateToView('listing', 'all')} className="btn btn-secondary">
                  Browse All Vetted Service Providers
                </button>
              </div>
            </div>
          </section>

          {/* Become a Partner */}
          <section className="section-spacing" ref={homeJoinSectionRef}>
            <div className="container">
              <div className="partner-section">
                <div className="partner-grid">
                  
                  <div className="partner-content">
                    <span className="badge badge-verified" style={{ backgroundColor: 'rgba(52, 211, 153, 0.15)', color: '#34d399', marginBottom: 16 }}>
                      Worker Dignity & Economic Opportunity
                    </span>
                    <h2 className="partner-title">Grow your local repair business with FixKar</h2>
                    <p className="partner-desc">
                      Are you a skilled electrician, plumber, AC repairman or painter? Join the platform that gives you professional identity, consistent jobs, transparent payouts and total respect.
                    </p>

                    <ul className="partner-benefits">
                      <li className="partner-benefit-item"><Check size={18} className="partner-benefit-icon" /><span>Professional identity with business listing</span></li>
                      <li className="partner-benefit-item"><Check size={18} className="partner-benefit-icon" /><span>Regular job requests directly in your localized hub</span></li>
                      <li className="partner-benefit-item"><Check size={18} className="partner-benefit-icon" /><span>Free professional uniforms and biometric security screening</span></li>
                      <li className="partner-benefit-item"><Check size={18} className="partner-benefit-icon" /><span>Guaranteed on-time direct bank/cash payouts</span></li>
                    </ul>
                  </div>

                  <div className="partner-visual">
                    <div className="onboard-form-card">
                      <h3 className="onboard-card-title">Apply as Service Provider</h3>
                      
                      {partnerSubmitted ? (
                        <div style={{ textAlign: 'center', padding: '30px 10px' }}>
                          <div style={{ width: 56, height: 56, borderRadius: '50%', backgroundColor: '#ecfdf5', color: '#10b981', display: 'flex', alignItems: 'center', justify: 'center', margin: '0 auto 16px auto' }}>
                            <Check size={28} />
                          </div>
                          <h4 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, color: 'var(--color-text-title)' }}>Application Received!</h4>
                          <p style={{ fontSize: 14, color: 'var(--color-text-muted)', lineHeight: 1.5 }}>
                            Assalam-o-Alaikum, {partnerName}! Our onboarding center has received your application. We will call you within 24 hours to schedule your physical interview and biometric CNIC verification.
                          </p>
                        </div>
                      ) : (
                        <form onSubmit={handlePartnerSubmit}>
                          <div className="form-group">
                            <label className="form-label">Full Name / پورا نام</label>
                            <input 
                              type="text" className="form-input" placeholder="e.g. Muhammad Usman" 
                              value={partnerName} onChange={(e) => setPartnerName(e.target.value)} required
                            />
                          </div>
                          <div className="form-group">
                            <label className="form-label">Phone Number / فون نمبر</label>
                            <input 
                              type="tel" className="form-input" placeholder="e.g. 03001234567" 
                              value={partnerPhone} onChange={(e) => setPartnerPhone(e.target.value)} required
                            />
                          </div>
                          <div className="form-group">
                            <label className="form-label">Primary Skill / بنیادی مہارت</label>
                            <select className="ai-dropdown" value={partnerCat} onChange={(e) => setPartnerCat(e.target.value)}>
                              {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                          </div>
                          <div className="form-group">
                            <label className="form-label">Experience / تجربہ</label>
                            <select className="ai-dropdown" value={partnerExp} onChange={(e) => setPartnerExp(e.target.value)}>
                              <option value="1">1-2 Years</option>
                              <option value="3">3-5 Years</option>
                              <option value="5">5-10 Years</option>
                              <option value="10">10+ Years</option>
                            </select>
                          </div>
                          <button type="submit" className="onboard-submit-btn">Apply & Schedule Screening</button>
                        </form>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </section>

          {/* Testimonials */}
          <section className="section-spacing" style={{ backgroundColor: 'var(--color-bg-white)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
            <div className="container">
              <div className="section-header">
                <span className="section-subtitle">Client Reviews</span>
                <h2 className="section-title">Tested by Pakistani households</h2>
                <p className="section-description">
                  See what families, professionals and landlords say about their service experiences with FixKar.
                </p>
              </div>

              <div className="testimonials-grid">
                <div className="testimonial-card">
                  <p className="testimonial-quote">
                    "Finding a reliable electrician in Abbottabad was always a struggle of asking neighbors. Used FixKar last week for a sparks issue. The worker Rehman was polite, explained the faults clearly, and charged the exact visit rate shown on my screen."
                  </p>
                  <div className="testimonial-author">
                    <div style={{ width: 40, height: 40, borderRadius: '50%', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'var(--color-primary-light)' }}>ZS</div>
                    <div>
                      <h4 className="testimonial-name">Zainab Siddiqui</h4>
                      <span className="testimonial-location">Supply Area, Abbottabad</span>
                    </div>
                  </div>
                </div>
                <div className="testimonial-card">
                  <p className="testimonial-quote">
                    "Our AC stopped cooling late on a hot Friday afternoon in Rawalpindi. Tried the AI diagnosis on the homepage, and it estimated Rs. 1500 for a capacitor change. Placed the book request and the technician arrived within 50 minutes with correct components."
                  </p>
                  <div className="testimonial-author">
                    <div style={{ width: 40, height: 40, borderRadius: '50%', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'var(--color-primary-light)' }}>AK</div>
                    <div>
                      <h4 className="testimonial-name">Ahsan Khan</h4>
                      <span className="testimonial-location">Bahria Town, Rawalpindi</span>
                    </div>
                  </div>
                </div>
                <div className="testimonial-card">
                  <p className="testimonial-quote">
                    "I was skeptical about home safety when booking workers. But the plumber Hamza arrived wearing a clean FixKar vest and presented a physical ID card with QR verification. Safe, professional, and very efficient."
                  </p>
                  <div className="testimonial-author">
                    <div style={{ width: 40, height: 40, borderRadius: '50%', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'var(--color-primary-light)' }}>MB</div>
                    <div>
                      <h4 className="testimonial-name">Mariam Bilal</h4>
                      <span className="testimonial-location">DHA Phase 5, Lahore</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Emergency dispatch */}
          <section className="section-spacing emergency-banner-bg">
            <div className="container">
              <div className="emergency-wrapper">
                
                <div className="emergency-info">
                  <div className="emergency-pulse-ring">
                    <AlertTriangle size={28} />
                  </div>
                  <div>
                    <h3 className="emergency-title">Active Repair Emergency?</h3>
                    <p className="emergency-desc">
                      Short circuits, active water pipe bursts, gas line smells, or jammed locks. Our specialized rapid dispatch squad is online 24/7.
                    </p>
                  </div>
                </div>

                <div className="emergency-actions">
                  <button onClick={() => setEmergencyOpen(true)} className="btn btn-urgent">
                    <Phone size={16} />
                    Deploy Emergency Squad
                  </button>
                  <a href="tel:03001111349" className="btn btn-secondary" style={{ backgroundColor: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.3)' }}>
                    Call Helpline: 0300-1111349
                  </a>
                </div>

              </div>
            </div>
          </section>
        </>
      )}


      {/* ==========================================================
         VIEW 2: WORKER LISTING / SEARCH RESULTS PAGE
         ========================================================== */}
      {view === 'listing' && (
        <section className="section-spacing" style={{ backgroundColor: 'var(--color-bg-base)', minHeight: 'calc(100vh - 80px)' }}>
          <div className="container">
            
            {/* Breadcrumbs */}
            <div className="breadcrumb-nav">
              <button onClick={() => navigateToView('home')} style={{ color: 'inherit' }}>Home</button>
              <ChevronRight size={12} />
              <span>Marketplace Listings</span>
              {filterCategory !== 'all' && (
                <>
                  <ChevronRight size={12} />
                  <span style={{ color: 'var(--color-text-title)', fontWeight: 600 }}>
                    {CATEGORIES.find(c => c.id === filterCategory)?.name}s
                  </span>
                </>
              )}
            </div>

            {/* Header and Search context */}
            <div style={{ textAlign: 'left', marginBottom: 32 }}>
              <h1 style={{ fontSize: 32, marginBottom: 8 }}>
                {filterCategory === 'all' ? 'All Verified Service Providers' : `Find Verified ${CATEGORIES.find(c => c.id === filterCategory)?.name}s`}
              </h1>
              <p style={{ color: 'var(--color-text-muted)', margin: 0 }}>
                Every professional in our network is physically vetted, background checked, and CNIC biometrically registered.
              </p>
            </div>

            {/* AI Diagnosis Marketplace Banner Callout */}
            <div className="marketplace-ai-banner" style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
              background: 'linear-gradient(135deg, var(--color-primary-bg) 0%, rgba(37,99,235,0.03) 100%)',
              border: '1px solid rgba(37, 99, 235, 0.15)',
              borderRadius: 'var(--radius-md)',
              padding: '20px 24px',
              marginBottom: 32,
              textAlign: 'left'
            }}>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                <div style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-bg-white)',
                  color: 'var(--color-primary-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 'var(--shadow-sm)',
                  flexShrink: 0
                }}>
                  <Sparkles size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 4px 0', color: 'var(--color-text-title)' }}>Unsure what service you need?</h4>
                  <p style={{ fontSize: 13, color: 'var(--color-text-muted)', margin: 0 }}>
                    Describe symptoms in plain words. Our AI assistant will automatically match the category, estimate labor cost range, and find nearby standby workers.
                  </p>
                </div>
              </div>
              <button 
                onClick={() => navigateToView('ai-diagnosis')} 
                className="btn btn-sm btn-primary"
                style={{ flexShrink: 0 }}
              >
                Diagnose with AI
                <ArrowRight size={14} />
              </button>
            </div>

            {/* Search Input Box */}
            <div style={{ display: 'flex', backgroundColor: 'var(--color-bg-white)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '6px 12px', marginBottom: 32, alignItems: 'center', boxShadow: 'var(--shadow-sm)' }}>
              <Search size={20} style={{ color: 'var(--color-text-light)', marginRight: 12 }} />
              <input 
                type="text" 
                placeholder="Search by worker name, location (e.g. F-10, Gulberg), or specific repair (e.g. short circuit, leak)..." 
                style={{ flexGrow: 1, border: 'none', padding: '12px 0', fontSize: 15, fontFamily: 'var(--font-body)', outline: 'none' }}
                value={listingSearch}
                onChange={(e) => setListingSearch(e.target.value)}
              />
              {listingSearch && (
                <button onClick={() => setListingSearch('')} style={{ padding: 4, marginRight: 8, color: 'var(--color-text-muted)' }}>
                  <X size={16} />
                </button>
              )}
              <button className="btn btn-sm btn-primary">Search</button>
            </div>

            {/* Grid Layout splits into Filter Sidebar and Results */}
            <div className="listing-layout">
              
              {/* Filter Sidebar */}
              <aside className="filters-sidebar">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, borderBottom: '1px solid var(--color-border)', paddingBottom: 12 }}>
                  <h3 style={{ fontSize: 16, margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <SlidersHorizontal size={16} /> Filters
                  </h3>
                  <button 
                    onClick={() => {
                      setFilterCategory('all'); setFilterCity('all'); setFilterRating('all');
                      setFilterVerifiedOnly(false); setFilterAvailableNow(false); setFilterEmergencyOnly(false);
                      setFilterMaxPrice(2000); setFilterExperienceMin('all'); setListingSearch('');
                    }}
                    style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-primary-light)' }}
                  >
                    Clear All
                  </button>
                </div>

                {/* Category filter */}
                <div className="filter-group">
                  <span className="filter-group-title">Service Category</span>
                  <div className="filter-options">
                    <label className="radio-label">
                      <input type="radio" name="category" checked={filterCategory === 'all'} onChange={() => setFilterCategory('all')} />
                      <span>All Services</span>
                    </label>
                    {CATEGORIES.map(cat => (
                      <label key={cat.id} className="radio-label">
                        <input type="radio" name="category" checked={filterCategory === cat.id} onChange={() => setFilterCategory(cat.id)} />
                        <span>{cat.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* City Location Filter */}
                <div className="filter-group">
                  <span className="filter-group-title">City Area</span>
                  <select className="ai-dropdown" style={{ padding: '8px 12px' }} value={filterCity} onChange={(e) => setFilterCity(e.target.value)}>
                    <option value="all">All Cities</option>
                    <option value="Islamabad">Islamabad</option>
                    <option value="Lahore">Lahore</option>
                    <option value="Rawalpindi">Rawalpindi</option>
                    <option value="Abbottabad">Abbottabad</option>
                  </select>
                </div>

                {/* Price visit fee slider */}
                <div className="filter-group">
                  <span className="filter-group-title">Max Visitation Fee</span>
                  <div className="range-slider-group">
                    <div className="range-values">
                      <span>Rs. 500</span>
                      <span>Rs. {filterMaxPrice}</span>
                    </div>
                    <input 
                      type="range" min="500" max="2000" step="100" 
                      className="range-slider" value={filterMaxPrice} 
                      onChange={(e) => setFilterMaxPrice(parseInt(e.target.value))} 
                    />
                  </div>
                </div>

                {/* Verification checkboxes */}
                <div className="filter-group">
                  <span className="filter-group-title">Trust & Badges</span>
                  <div className="filter-options">
                    <label className="checkbox-label">
                      <input type="checkbox" checked={filterVerifiedOnly} onChange={(e) => setFilterVerifiedOnly(e.target.checked)} />
                      <span>Verified Only</span>
                    </label>
                    <label className="checkbox-label">
                      <input type="checkbox" checked={filterAvailableNow} onChange={(e) => setFilterAvailableNow(e.target.checked)} />
                      <span>Available Now</span>
                    </label>
                    <label className="checkbox-label">
                      <input type="checkbox" checked={filterEmergencyOnly} onChange={(e) => setFilterEmergencyOnly(e.target.checked)} />
                      <span>Emergency Active</span>
                    </label>
                  </div>
                </div>

                {/* Min Experience */}
                <div className="filter-group">
                  <span className="filter-group-title">Minimum Experience</span>
                  <select className="ai-dropdown" style={{ padding: '8px 12px' }} value={filterExperienceMin} onChange={(e) => setFilterExperienceMin(e.target.value)}>
                    <option value="all">Any Experience</option>
                    <option value="5">5+ Years</option>
                    <option value="8">8+ Years</option>
                    <option value="10">10+ Years</option>
                  </select>
                </div>

              </aside>

              {/* Listing Results */}
              <div className="results-container">
                
                {/* Result header count and Sort */}
                <div className="results-header-row">
                  <div className="results-count">
                    Showing <strong>{processedWorkers.length}</strong> matching professionals
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 13, color: 'var(--color-text-muted)', fontWeight: 600 }}>SORT BY:</span>
                    <select className="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                      <option value="top-rated">Highest Rating</option>
                      <option value="lowest-fee">Lowest Visitation Fee</option>
                      <option value="experience">Years of Experience</option>
                      <option value="response">Fastest Response Time</option>
                    </select>
                  </div>
                </div>

                {/* Worker horizontal list */}
                <div className="worker-list">
                  {processedWorkers.map((worker) => (
                    <article key={worker.id} className="worker-card-horizontal">
                      
                      {/* Left Block (Avatar, Verification Badge) */}
                      <div className="worker-card-left">
                        <div className="worker-card-avatar" style={{ background: worker.avatarBg }}>
                          {worker.avatarLetter}
                        </div>
                        {worker.verified ? (
                          <span className="badge badge-verified" style={{ fontSize: 11, padding: '4px 8px' }}>
                            <Check size={10} style={{ strokeWidth: 3 }} /> Verified
                          </span>
                        ) : (
                          <span className="badge badge-primary" style={{ fontSize: 11, padding: '4px 8px', color: '#475569', backgroundColor: '#e2e8f0' }}> Vetted </span>
                        )}
                        
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 14, fontSize: 12, color: 'var(--color-text-muted)' }}>
                          <Clock size={12} />
                          <span>{worker.responseTime} response</span>
                        </div>
                      </div>

                      {/* Right Block (Details, Specs, Prices, CTAs) */}
                      <div className="worker-card-right">
                        
                        <div className="worker-card-details">
                          <div>
                            <div className="worker-card-title-row">
                              <h3 className="worker-card-name">{worker.name}</h3>
                            </div>
                            <div className="worker-card-owner">{worker.role} &bull; Joined by {worker.owner}</div>
                            
                            <div className="worker-card-meta">
                              <div className="worker-card-meta-item" style={{ color: 'var(--color-rating-yellow)', fontWeight: 700 }}>
                                <Star size={14} fill="currentColor" />
                                <span>{worker.rating}</span>
                              </div>
                              <div>&bull;</div>
                              <div className="worker-card-meta-item">
                                <Award size={14} />
                                <span>{worker.jobs} completed jobs</span>
                              </div>
                              <div>&bull;</div>
                              <div className="worker-card-meta-item">
                                <MapPin size={14} />
                                <span>{worker.area}</span>
                              </div>
                            </div>
                            
                            <p className="worker-card-desc">{worker.shortDesc}</p>
                          </div>

                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                            <span className="worker-skill-chip" style={{ fontWeight: 600, color: 'var(--color-primary-light)' }}>{worker.experience} yrs exp</span>
                            {worker.emergency && <span className="badge badge-urgent" style={{ fontSize: 10, padding: '3px 8px' }}>Emergency Dispatch</span>}
                            {worker.availableNow && <span className="badge badge-verified" style={{ fontSize: 10, padding: '3px 8px' }}>Available Now</span>}
                            {worker.skills.slice(0, 3).map((s, idx) => (
                              <span key={idx} className="worker-skill-chip">{s}</span>
                            ))}
                          </div>
                        </div>

                        {/* Cost Block and Action Buttons */}
                        <div className="worker-card-actions">
                          <div style={{ width: '100%' }}>
                            <div className="worker-card-fee-label">Visitation base fee</div>
                            <div className="worker-card-fee-value">Rs. {worker.price}</div>
                          </div>

                          <div className="worker-card-buttons">
                            <button onClick={() => navigateToView('profile', 'all', worker.id)} className="btn btn-sm btn-primary" style={{ width: '100%' }}>
                              View Profile
                            </button>
                            <button onClick={() => navigateToView('booking', 'all', worker.id)} className="btn btn-sm btn-secondary" style={{ width: '100%' }}>
                              Book Now
                            </button>
                          </div>
                        </div>

                      </div>
                    </article>
                  ))}

                  {processedWorkers.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '60px 20px', backgroundColor: 'var(--color-bg-white)', borderRadius: 'var(--radius-md)', border: '1px dashed var(--color-border)' }}>
                      <AlertTriangle size={48} style={{ color: 'var(--color-text-muted)', marginBottom: 16 }} />
                      <h3 style={{ fontSize: 18, marginBottom: 8 }}>No Service Providers Found</h3>
                      <p style={{ color: 'var(--color-text-muted)', maxWidth: 450, margin: '0 auto 20px auto', fontSize: 14 }}>
                        We couldn't find any professionals matching your search terms or selected filters. Try broadening your criteria or reset the filters.
                      </p>
                      <button 
                        onClick={() => {
                          setFilterCategory('all'); setFilterCity('all'); setFilterRating('all');
                          setFilterVerifiedOnly(false); setFilterAvailableNow(false); setFilterEmergencyOnly(false);
                          setFilterMaxPrice(2000); setFilterExperienceMin('all'); setListingSearch('');
                        }}
                        className="btn btn-secondary"
                      >
                        Reset All Filters
                      </button>
                    </div>
                  )}
                </div>

              </div>

            </div>

          </div>
        </section>
      )}


      {/* ==========================================================
         VIEW 3: INDIVIDUAL WORKER PROFILE PAGE
         ========================================================== */}
      {view === 'profile' && selectedWorker && (
        <section className="section-spacing" style={{ backgroundColor: 'var(--color-bg-base)', minHeight: 'calc(100vh - 80px)' }}>
          <div className="container">
            
            {/* Breadcrumb Back Button */}
            <div className="breadcrumb-nav">
              <button onClick={() => navigateToView('listing', selectedWorker.category)} className="breadcrumb-back-btn">
                <ArrowLeft size={16} /> Back to Listings
              </button>
            </div>

            {/* Profile split layout */}
            <div className="profile-layout">
              
              {/* Left Column: Bio, Rates, Portfolio, Reviews, Badges */}
              <div>
                
                {/* Profile Header Details block */}
                <div className="profile-card">
                  <div className="profile-header-flex">
                    <div className="profile-header-avatar" style={{ background: selectedWorker.avatarBg }}>
                      {selectedWorker.avatarLetter}
                    </div>
                    <div className="profile-header-details">
                      <div className="profile-header-name-row">
                        <h1 className="profile-header-name">{selectedWorker.name}</h1>
                        {selectedWorker.verified && (
                          <span className="badge badge-verified" style={{ fontSize: 12 }}>
                            <Check size={12} style={{ strokeWidth: 3 }} /> CNIC Verified
                          </span>
                        )}
                        {selectedWorker.emergency && (
                          <span className="badge badge-urgent" style={{ fontSize: 12 }}>Emergency Responder</span>
                        )}
                      </div>
                      <div className="profile-header-title">{selectedWorker.role} &bull; Direct Partner</div>
                      <div className="profile-header-meta">
                        <div className="worker-card-meta-item">
                          <MapPin size={14} />
                          <span>Servicing: {selectedWorker.area}</span>
                        </div>
                        <div>&bull;</div>
                        <div className="worker-card-meta-item">
                          <Clock size={14} />
                          <span>Responds in {selectedWorker.responseTime}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quick stats grid */}
                  <div className="profile-stats-grid">
                    <div className="profile-stat-box">
                      <span className="profile-stat-label">Worker Rating</span>
                      <span className="profile-stat-val" style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--color-rating-yellow)' }}>
                        <Star size={16} fill="currentColor" /> {selectedWorker.rating}
                      </span>
                    </div>
                    <div className="profile-stat-box">
                      <span className="profile-stat-label">Jobs Done</span>
                      <span className="profile-stat-val">{selectedWorker.jobs} Completed</span>
                    </div>
                    <div className="profile-stat-box">
                      <span className="profile-stat-label">Experience</span>
                      <span className="profile-stat-val">{selectedWorker.experience} Years</span>
                    </div>
                    <div className="profile-stat-box">
                      <span className="profile-stat-label">Safety Checked</span>
                      <span className="profile-stat-val" style={{ color: 'var(--color-accent-green)' }}>100% Passed</span>
                    </div>
                  </div>
                </div>

                {/* Navigation Tabs */}
                <div className="profile-tabs-bar">
                  <button onClick={() => setActiveProfileTab('about')} className={`profile-tab-link ${activeProfileTab === 'about' ? 'active' : ''}`}>About Bio</button>
                  <button onClick={() => setActiveProfileTab('services')} className={`profile-tab-link ${activeProfileTab === 'services' ? 'active' : ''}`}>Services & Prices</button>
                  <button onClick={() => setActiveProfileTab('portfolio')} className={`profile-tab-link ${activeProfileTab === 'portfolio' ? 'active' : ''}`}>Portfolio Work</button>
                  <button onClick={() => setActiveProfileTab('reviews')} className={`profile-tab-link ${activeProfileTab === 'reviews' ? 'active' : ''}`}>Client Reviews ({selectedWorker.reviews.length})</button>
                </div>

                {/* Tab: About */}
                {activeProfileTab === 'about' && (
                  <div className="profile-section-card">
                    <h3 className="profile-tab-title">Professional Background</h3>
                    <p className="profile-tab-bio">{selectedWorker.longBio}</p>
                    
                    <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>Core Specialties & Skills</h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
                      {selectedWorker.skills.map((skill, index) => (
                        <span key={index} className="worker-skill-chip" style={{ fontSize: 13, padding: '6px 12px' }}>{skill}</span>
                      ))}
                    </div>

                    <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>FixKar Platform Vetting & Vows</h4>
                    <div className="trust-checklist" style={{ marginTop: 0 }}>
                      <div className="trust-check-item">
                        <Check size={16} className="trust-check-icon" />
                        <span>Biometric CNIC Screening Registered</span>
                      </div>
                      <div className="trust-check-item">
                        <Check size={16} className="trust-check-icon" />
                        <span>Equipped with FixKar Official Toolkit & Vest</span>
                      </div>
                      <div className="trust-check-item">
                        <Check size={16} className="trust-check-icon" />
                        <span>Abides by the Fair Pricing Code</span>
                      </div>
                      <div className="trust-check-item">
                        <Check size={16} className="trust-check-icon" />
                        <span>Zero Criminal Record Clearance</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab: Services & Rates */}
                {activeProfileTab === 'services' && (
                  <div className="profile-section-card">
                    <h3 className="profile-tab-title">Offered Services & Pricing List</h3>
                    <p style={{ fontSize: 13, color: 'var(--color-text-muted)', marginBottom: 20 }}>
                      Choose the service needed. Visitation base fees cover on-site diagnosis and light adjustments. Parts prices are separate if replaced.
                    </p>
                    
                    <div className="profile-prices-list">
                      {selectedWorker.services.map((service, index) => (
                        <div key={index} className="profile-price-row">
                          <div>
                            <span className="profile-price-name">{service.name}</span>
                            <div className="profile-price-desc">{service.desc}</div>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                            <span className="profile-price-tag">Rs. {service.price}</span>
                            <button 
                              onClick={() => {
                                setBookingService(service.name)
                                alert(`Selected "${service.name}". Please complete coordinates on the right sidebar to book!`);
                              }}
                              className="btn btn-sm btn-secondary"
                              style={{ padding: '6px 12px', fontSize: 12 }}
                            >
                              Select
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tab: Portfolio */}
                {activeProfileTab === 'portfolio' && (
                  <div className="profile-section-card">
                    <h3 className="profile-tab-title">Recent Completed Jobs Gallery</h3>
                    <div className="portfolio-gallery-grid">
                      {selectedWorker.portfolio.map((item, index) => (
                        <div key={index} className="portfolio-gallery-item">
                          <div className="portfolio-img-box" style={{ background: `linear-gradient(45deg, ${item.color}, #1e293b)` }}>
                            <Wrench size={32} style={{ opacity: 0.3, marginBottom: 8 }} />
                            <span>{item.title}</span>
                            <span style={{ fontSize: 11, opacity: 0.7, marginTop: 4 }}>{item.category} Repair</span>
                          </div>
                          <div className="portfolio-gallery-overlay">
                            <span>Job Completed Successfully</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tab: Reviews */}
                {activeProfileTab === 'reviews' && (
                  <div className="profile-section-card">
                    <h3 className="profile-tab-title">Client Satisfaction Reviews</h3>
                    <div className="profile-reviews-list">
                      {selectedWorker.reviews.map((rev, index) => (
                        <div key={index} className="profile-review-card">
                          <div className="profile-review-user-row">
                            <div className="profile-review-user-left">
                              <div className="profile-review-avatar">{rev.initial}</div>
                              <div>
                                <span className="profile-review-username">{rev.reviewerName}</span>
                                <div className="profile-review-user-loc">{rev.location}</div>
                              </div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                              <div style={{ display: 'flex', alignItems: 'center', color: 'var(--color-rating-yellow)', gap: 2 }}>
                                {Array.from({ length: rev.rating }).map((_, i) => (
                                  <Star key={i} size={12} fill="currentColor" />
                                ))}
                              </div>
                              <span className="profile-review-date">{rev.date}</span>
                            </div>
                          </div>
                          <p className="profile-review-text">"{rev.text}"</p>
                          <span className="profile-review-service">Service: {rev.service}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>

              {/* Right Column: Sticky Booking Sidebar Card */}
              <aside className="booking-sticky-sidebar">
                <div className="booking-sidebar-header">
                  <div className="booking-sidebar-price-row">
                    <span className="booking-sidebar-price-label">Visit / Inspection</span>
                    <span className="booking-sidebar-price-val">Rs. {selectedWorker.price}</span>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 4 }}>
                    Standard visit charges applied directly by FixKar network.
                  </div>
                </div>

                <form className="booking-form-box" onSubmit={handleBookingSubmit}>
                  
                  {/* Service type selection */}
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Selected Task</label>
                    <select 
                      className="ai-dropdown" 
                      value={bookingService} 
                      onChange={(e) => setBookingService(e.target.value)}
                    >
                      {selectedWorker.services.map((s, idx) => (
                        <option key={idx} value={s.name}>{s.name} (Rs. {s.price})</option>
                      ))}
                    </select>
                  </div>

                  {/* Preferred Date */}
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Preferred Date</label>
                    <input 
                      type="date" className="form-input" required 
                      value={bookingDate} onChange={(e) => setBookingDate(e.target.value)}
                    />
                  </div>

                  {/* Time slots */}
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Time Slot</label>
                    <select 
                      className="ai-dropdown" 
                      value={bookingTime} onChange={(e) => setBookingTime(e.target.value)}
                    >
                      <option value="09:00 AM">Morning (09:00 AM - 12:00 PM)</option>
                      <option value="12:00 PM">Afternoon (12:00 PM - 03:00 PM)</option>
                      <option value="03:00 PM">Evening (03:00 PM - 06:00 PM)</option>
                      <option value="06:00 PM">Late Evening (06:00 PM - 09:00 PM)</option>
                    </select>
                  </div>

                  {/* Address coordinates */}
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Your Address</label>
                    <input 
                      type="text" className="form-input" 
                      placeholder="Street, House No, Sector / Area" required
                      value={bookingAddress} onChange={(e) => setBookingAddress(e.target.value)}
                    />
                  </div>

                  {/* Contact Number */}
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Contact Mobile Number</label>
                    <input 
                      type="tel" className="form-input" 
                      placeholder="e.g. 03001234567" required
                      value={bookingPhone} onChange={(e) => setBookingPhone(e.target.value)}
                    />
                  </div>

                  {/* Booking notes */}
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Instructions / Notes (Optional)</label>
                    <textarea 
                      className="form-input" style={{ resize: 'none', height: 60 }} 
                      placeholder="Describe detail (e.g. bring extra ladder)..."
                    />
                  </div>

                  {/* Action book buttons */}
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 8 }}>
                    Confirm Booking Schedule
                  </button>

                  {selectedWorker.emergency && (
                    <button 
                      type="button" 
                      onClick={() => {
                        setEmergencyOpen(true)
                        setEmergencyPhone(bookingPhone)
                      }} 
                      className="btn btn-urgent" 
                      style={{ width: '100%' }}
                    >
                      Deploy Emergency Now
                    </button>
                  )}

                </form>
              </aside>

            </div>

          </div>
        </section>
      )}


      {/* ==========================================================
         VIEW 4: BOOKING / CHECKOUT PAGE
         ========================================================== */}
      {view === 'booking' && (
        <section className="section-spacing" style={{ backgroundColor: 'var(--color-bg-base)', minHeight: 'calc(100vh - 80px)' }}>
          <div className="container">
            
            {/* Breadcrumbs */}
            <div className="breadcrumb-nav">
              <button onClick={() => navigateToView('home')} style={{ color: 'inherit' }}>Home</button>
              <ChevronRight size={12} />
              <button onClick={() => navigateToView('listing', 'all')} style={{ color: 'inherit' }}>Workers</button>
              {bookingWorker && (
                <>
                  <ChevronRight size={12} />
                  <button onClick={() => navigateToView('profile', 'all', bookingWorker.id)} style={{ color: 'inherit' }}>
                    {bookingWorker.name}
                  </button>
                </>
              )}
              <ChevronRight size={12} />
              <span style={{ color: 'var(--color-text-title)', fontWeight: 600 }}>Checkout</span>
            </div>

            {/* Header Area */}
            <div style={{ textAlign: 'left', marginBottom: 32 }}>
              <h1 style={{ fontSize: 32, marginBottom: 8 }}>Book Your Service</h1>
              <p style={{ color: 'var(--color-text-muted)', margin: 0 }}>
                Please review the service details, provide coordinates, and confirm your booking.
              </p>
            </div>

            {/* Main Checkout layout */}
            <div className="booking-checkout-layout">
              
              {/* Left Column: Form & Payment */}
              <div className="checkout-main">
                <form onSubmit={handleCheckoutSubmit}>
                  
                  {/* Service details Section */}
                  <div className="checkout-main-card" style={{ marginBottom: 24 }}>
                    <h3 className="checkout-section-title">
                      <Wrench size={18} /> Service Coordinates
                    </h3>
                    
                    <div className="checkout-form-grid">
                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label">Selected Service Type</label>
                        <select 
                          className="ai-dropdown" 
                          value={bookingService} 
                          onChange={(e) => {
                            const val = e.target.value
                            setBookingService(val)
                            const workerObj = bookingWorker || WORKERS_DB[0]
                            const sObj = workerObj.services.find(s => s.name === val)
                            setBookingServicePrice(sObj ? sObj.price : workerObj.price)
                          }}
                        >
                          {(bookingWorker || WORKERS_DB[0]).services.map((s, idx) => (
                            <option key={idx} value={s.name}>{s.name} (Rs. {s.price})</option>
                          ))}
                        </select>
                      </div>

                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label">Preferred Date</label>
                        <input 
                          type="date" className="form-input" required 
                          value={bookingDate} onChange={(e) => setBookingDate(e.target.value)}
                        />
                      </div>

                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label">Preferred Time Slot</label>
                        <select 
                          className="ai-dropdown" 
                          value={bookingTime} onChange={(e) => setBookingTime(e.target.value)}
                        >
                          <option value="09:00 AM">Morning (09:00 AM - 12:00 PM)</option>
                          <option value="12:00 PM">Afternoon (12:00 PM - 03:00 PM)</option>
                          <option value="03:00 PM">Evening (03:00 PM - 06:00 PM)</option>
                          <option value="06:00 PM">Late Evening (06:00 PM - 09:00 PM)</option>
                        </select>
                      </div>

                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label">Emergency Booking?</label>
                        <div style={{ display: 'flex', alignItems: 'center', height: '46px', gap: 10 }}>
                          <input 
                            type="checkbox" 
                            id="emergency-toggle" 
                            style={{ width: 18, height: 18, accentColor: 'var(--color-urgent-red)', cursor: 'pointer' }}
                            checked={bookingEmergency}
                            onChange={(e) => setBookingEmergency(e.target.checked)}
                          />
                          <label htmlFor="emergency-toggle" style={{ fontSize: 14, fontWeight: 600, color: bookingEmergency ? 'var(--color-urgent-red)' : 'var(--color-text-body)', cursor: 'pointer' }}>
                            {bookingEmergency ? '⚡ Yes, Flag as Urgent Dispatch' : 'No, Standard schedule'}
                          </label>
                        </div>
                      </div>
                    </div>

                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Additional Instructions / Problem Notes</label>
                      <textarea 
                        className="form-input" 
                        style={{ height: 90, resize: 'none', padding: '12px' }} 
                        placeholder="Write details e.g., AC is sparking near outlet / please bring double ladder..."
                        value={bookingNotes}
                        onChange={(e) => setBookingNotes(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Customer Information Card */}
                  <div className="checkout-main-card" style={{ marginBottom: 24 }}>
                    <h3 className="checkout-section-title">
                      <User size={18} /> Contact & Delivery Location
                    </h3>

                    <div className="checkout-form-grid">
                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label">Customer Name</label>
                        <input 
                          type="text" className="form-input" placeholder="e.g. Muhammad Bilal" required
                          value={bookingName} onChange={(e) => setBookingName(e.target.value)}
                        />
                      </div>

                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label">Phone Number</label>
                        <input 
                          type="tel" className="form-input" placeholder="e.g. 03001234567" required
                          value={bookingPhone} onChange={(e) => setBookingPhone(e.target.value)}
                        />
                      </div>

                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label">City Area</label>
                        <select 
                          className="ai-dropdown" 
                          value={bookingCity} onChange={(e) => setBookingCity(e.target.value)}
                        >
                          <option value="Islamabad">Islamabad</option>
                          <option value="Lahore">Lahore</option>
                          <option value="Rawalpindi">Rawalpindi</option>
                          <option value="Abbottabad">Abbottabad</option>
                        </select>
                      </div>

                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label">Complete Service Address</label>
                        <input 
                          type="text" className="form-input" placeholder="e.g. House 4-B, Street 18, F-10/2" required
                          value={bookingAddress} onChange={(e) => setBookingAddress(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Payment Section Card */}
                  <div className="checkout-main-card" style={{ marginBottom: 32 }}>
                    <h3 className="checkout-section-title">
                      <CreditCard size={18} /> Payment Selection
                    </h3>

                    <div className="payment-methods-grid">
                      <div 
                        className={`payment-method-card ${bookingPaymentMethod === 'cash' ? 'selected' : ''}`}
                        onClick={() => setBookingPaymentMethod('cash')}
                      >
                        <input 
                          type="radio" 
                          name="payment_method" 
                          checked={bookingPaymentMethod === 'cash'} 
                          onChange={() => setBookingPaymentMethod('cash')}
                        />
                        <div className="payment-card-details">
                          <span className="payment-card-title">Cash on Service</span>
                          <span className="payment-card-desc">Pay worker directly after satisfaction</span>
                        </div>
                        <Coins size={18} style={{ marginLeft: 'auto', color: 'var(--color-accent-green)' }} />
                      </div>

                      <div 
                        className={`payment-method-card ${bookingPaymentMethod === 'card' ? 'selected' : ''}`}
                        onClick={() => setBookingPaymentMethod('card')}
                      >
                        <input 
                          type="radio" 
                          name="payment_method" 
                          checked={bookingPaymentMethod === 'card'} 
                          onChange={() => setBookingPaymentMethod('card')}
                        />
                        <div className="payment-card-details">
                          <span className="payment-card-title">Credit / Debit Card</span>
                          <span className="payment-card-desc">Visa, Mastercard, PayPak placeholder</span>
                        </div>
                        <CreditCard size={18} style={{ marginLeft: 'auto', color: 'var(--color-primary-light)' }} />
                      </div>

                      <div 
                        className={`payment-method-card ${bookingPaymentMethod === 'wallet' ? 'selected' : ''}`}
                        onClick={() => setBookingPaymentMethod('wallet')}
                      >
                        <input 
                          type="radio" 
                          name="payment_method" 
                          checked={bookingPaymentMethod === 'wallet'} 
                          onChange={() => setBookingPaymentMethod('wallet')}
                        />
                        <div className="payment-card-details">
                          <span className="payment-card-title">Easypaisa / JazzCash</span>
                          <span className="payment-card-desc">Direct mobile wallet transfer</span>
                        </div>
                        <Wallet size={18} style={{ marginLeft: 'auto', color: '#ec4899' }} />
                      </div>
                    </div>

                    {bookingPaymentMethod === 'card' && (
                      <div style={{ marginTop: 20, padding: 16, backgroundColor: 'var(--color-bg-base)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', animation: 'slideUp 0.3s ease' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 12 }}>
                          <input type="text" className="form-input" placeholder="Card Number (Placeholder)" disabled style={{ fontSize: 13 }} />
                          <input type="text" className="form-input" placeholder="MM/YY" disabled style={{ fontSize: 13 }} />
                          <input type="text" className="form-input" placeholder="CVV" disabled style={{ fontSize: 13 }} />
                        </div>
                        <span style={{ fontSize: 11, color: 'var(--color-text-muted)', display: 'block', marginTop: 8 }}>
                          💳 Card payment is currently in sandbox mode. No real charge will occur.
                        </span>
                      </div>
                    )}

                    {bookingPaymentMethod === 'wallet' && (
                      <div style={{ marginTop: 20, padding: 16, backgroundColor: 'var(--color-bg-base)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', animation: 'slideUp 0.3s ease', fontSize: 13, color: 'var(--color-text-body)' }}>
                        📱 Please transfer visit fee to Easypaisa Till: <strong>89421 (FixKar Technologies)</strong> and share reference number with technician on arrival.
                      </div>
                    )}
                  </div>

                  <button type="submit" className="btn btn-lg btn-primary" style={{ width: '100%' }}>
                    Confirm & Place Service Request
                    <ArrowRight size={18} />
                  </button>

                </form>
              </div>

              {/* Right Column: Worker Summary & Price Breakdowns */}
              <div className="checkout-summary-sticky">
                
                {/* Worker Details Summary Card */}
                {bookingWorker && (
                  <div className="checkout-worker-card">
                    <div className="checkout-worker-card-header">
                      <div className="checkout-worker-avatar" style={{ background: bookingWorker.avatarBg }}>
                        {bookingWorker.avatarLetter}
                      </div>
                      <div className="checkout-worker-info">
                        <h4 className="checkout-worker-name">
                          {bookingWorker.name}
                          {bookingWorker.verified && (
                            <span className="badge badge-verified" style={{ padding: '2px 6px', fontSize: 9 }}>
                              <Check size={10} style={{ strokeWidth: 3 }} /> Vetted
                            </span>
                          )}
                        </h4>
                        <span className="checkout-worker-role">{bookingWorker.role}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4, fontSize: 12, color: 'var(--color-text-muted)' }}>
                          <Star size={12} fill="currentColor" style={{ color: 'var(--color-rating-yellow)' }} />
                          <strong>{bookingWorker.rating}</strong>
                          <span>({bookingWorker.jobs} jobs completed)</span>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13, color: 'var(--color-text-body)' }}>
                      <div style={{ display: 'flex', itemsCenter: 'center', gap: 8 }}>
                        <MapPin size={14} style={{ color: 'var(--color-text-muted)' }} />
                        <span>Coverage: {bookingWorker.area}</span>
                      </div>
                      <div style={{ display: 'flex', itemsCenter: 'center', gap: 8 }}>
                        <Clock size={14} style={{ color: 'var(--color-text-muted)' }} />
                        <span>Avg. response: {bookingWorker.responseTime}</span>
                      </div>
                      {bookingWorker.emergency && (
                        <div style={{ display: 'flex', itemsCenter: 'center', gap: 8, color: 'var(--color-urgent-red)', fontWeight: 600 }}>
                          <AlertTriangle size={14} />
                          <span>Emergency Squad Dispatch Active</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Detailed pricing Card */}
                <div className="order-summary-card">
                  <h3 className="order-summary-title">Order Cost Breakdown</h3>
                  
                  <div className="pricing-table">
                    <div className="pricing-row">
                      <span>Inspection/Visit Fee</span>
                      <span>Rs. {bookingServicePrice || (bookingWorker ? bookingWorker.price : 500)}</span>
                    </div>
                    <div className="pricing-row">
                      <span>Est. Labor Cost Range</span>
                      <span>Rs. {bookingServicePrice ? Math.round(bookingServicePrice * 0.8) : 400} - Rs. {bookingServicePrice ? Math.round(bookingServicePrice * 1.8) : 1000}</span>
                    </div>
                    <div className="pricing-row">
                      <span>Platform Service Fee</span>
                      <span>Rs. 50</span>
                    </div>
                    {bookingEmergency && (
                      <div className="pricing-row" style={{ color: 'var(--color-urgent-red)', fontWeight: 600 }}>
                        <span>Urgent Dispatch Premium</span>
                        <span>Rs. 200</span>
                      </div>
                    )}
                    <div className="pricing-row total">
                      <span>Estimated Total</span>
                      <span>Rs. {(bookingServicePrice || 500) + 50 + (bookingEmergency ? 200 : 0)} - Rs. {Math.round((bookingServicePrice || 500) * 1.8) + 50 + (bookingEmergency ? 200 : 0)}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 8, backgroundColor: 'var(--color-primary-bg)', padding: 12, borderRadius: 'var(--radius-sm)', border: '1px solid rgba(37,99,235,0.1)' }}>
                    <Shield size={16} style={{ color: 'var(--color-primary-light)', flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: 11, color: 'var(--color-text-body)', lineHeight: 1.4 }}>
                      <strong>FixKar Vow</strong>: Visit fee is fully adjusted in final labor billing. Standard rates apply. Zero risk of overcharging.
                    </span>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </section>
      )}


      {/* ==========================================================
         VIEW 5: BOOKING CONFIRMATION / SUCCESS PAGE
         ========================================================== */}
      {view === 'booking-success' && (
        <section className="section-spacing" style={{ backgroundColor: 'var(--color-bg-base)', minHeight: 'calc(100vh - 80px)' }}>
          <div className="success-container">
            
            {/* Core Success card */}
            <div className="success-hero">
              <div className="success-icon-badge">
                <Check size={36} style={{ strokeWidth: 3 }} />
              </div>
              <h1 className="success-title">Booking Confirmed!</h1>
              <p className="success-subtitle">
                Assalam-o-Alaikum, {bookingName}! Your service request has been transmitted successfully. Our local hub is assigning your technician.
              </p>

              {/* Summary of what they booked */}
              <div className="success-summary-card">
                <div className="success-summary-grid">
                  <div className="success-summary-item">
                    <span className="success-summary-label">Booking ID</span>
                    <span className="success-summary-value" style={{ color: 'var(--color-primary-light)', fontFamily: 'monospace', fontSize: 16 }}>{bookingId}</span>
                  </div>
                  <div className="success-summary-item">
                    <span className="success-summary-label">Technician</span>
                    <span className="success-summary-value">{(bookingWorker || WORKERS_DB[0]).name}</span>
                  </div>
                  <div className="success-summary-item">
                    <span className="success-summary-label">Selected Job</span>
                    <span className="success-summary-value">{bookingService}</span>
                  </div>
                  <div className="success-summary-item">
                    <span className="success-summary-label">Date & Time Slot</span>
                    <span className="success-summary-value">{bookingDate} @ {bookingTime}</span>
                  </div>
                  <div className="success-summary-item" style={{ gridColumn: 'span 2' }}>
                    <span className="success-summary-label">Address</span>
                    <span className="success-summary-value">{bookingAddress}, {bookingCity}</span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <button 
                  onClick={() => setView('booking-tracking')} 
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                >
                  Track Dispatch Status
                  <ChevronRight size={18} />
                </button>
                
                <div style={{ display: 'flex', gap: 12 }}>
                  <button 
                    onClick={() => navigateToView('home')} 
                    className="btn btn-secondary"
                    style={{ flex: 1 }}
                  >
                    Back to Home
                  </button>
                  <button 
                    onClick={() => navigateToView('listing', 'all')} 
                    className="btn btn-secondary"
                    style={{ flex: 1 }}
                  >
                    Book Another Job
                  </button>
                </div>
              </div>
            </div>

            {/* Next Steps walkthrough checklist */}
            <div className="success-pipeline-card">
              <h3 className="success-pipeline-title">What Happens Next?</h3>
              
              <div className="success-steps-list">
                <div className="success-step-item">
                  <div className="success-step-number">1</div>
                  <div className="success-step-details">
                    <span className="success-step-headline">Request Verification</span>
                    <span className="success-step-desc">{(bookingWorker || WORKERS_DB[0]).name} reviews the job scope and schedule capacity.</span>
                  </div>
                </div>

                <div className="success-step-item">
                  <div className="success-step-number">2</div>
                  <div className="success-step-details">
                    <span className="success-step-headline">Phone Confirmation</span>
                    <span className="success-step-desc">The technician calls you at <strong>{bookingPhone}</strong> to verify location details before departure.</span>
                  </div>
                </div>

                <div className="success-step-item">
                  <div className="success-step-number">3</div>
                  <div className="success-step-details">
                    <span className="success-step-headline">Official Uniform & CNIC Vetting</span>
                    <span className="success-step-desc">Worker arrives wearing a physical FixKar jacket, carrying verification cards for biometric security.</span>
                  </div>
                </div>

                <div className="success-step-item">
                  <div className="success-step-number">4</div>
                  <div className="success-step-details">
                    <span className="success-step-headline">Job Closure & Rating</span>
                    <span className="success-step-desc">Inspect the repair work, pay via {bookingPaymentMethod === 'cash' ? 'Cash' : 'Online transfer'}, and submit your rating on the dashboard.</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>
      )}


      {/* ==========================================================
         VIEW 6: BOOKING STATUS / TRACKING PAGE
         ========================================================== */}
      {view === 'booking-tracking' && (
        <section className="section-spacing" style={{ backgroundColor: 'var(--color-bg-base)', minHeight: 'calc(100vh - 80px)' }}>
          <div className="container">
            
            {/* Header context area */}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, gap: 16 }}>
              <div style={{ textAlign: 'left' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                  <h1 style={{ fontSize: 32, margin: 0 }}>Track Service Request</h1>
                  <span className={`badge ${
                    bookingStatus === 'completed' ? 'badge-verified' : 
                    bookingStatus === 'on_the_way' || bookingStatus === 'in_progress' ? 'badge-primary' : 
                    'badge-primary'
                  }`} style={{ textTransform: 'uppercase', padding: '4px 10px', fontSize: 11 }}>
                    {bookingStatus === 'requested' && 'Awaiting Acceptance'}
                    {bookingStatus === 'accepted' && 'Request Accepted'}
                    {bookingStatus === 'on_the_way' && 'Worker On The Way'}
                    {bookingStatus === 'in_progress' && 'Repair In Progress'}
                    {bookingStatus === 'completed' && 'Service Completed'}
                  </span>
                </div>
                <p style={{ color: 'var(--color-text-muted)', margin: 0 }}>
                  Booking ID: <span style={{ fontFamily: 'monospace', fontWeight: 700, color: 'var(--color-text-title)' }}>{bookingId || 'FK-89421'}</span> &bull; Placed on {bookingDate || 'Today'}
                </p>
              </div>

              <div style={{ display: 'flex', gap: 10 }}>
                <button 
                  onClick={() => navigateToView('customer-dashboard')} 
                  className="btn btn-secondary btn-sm"
                >
                  <User size={14} /> Go to Client Portal
                </button>
                <button 
                  onClick={() => navigateToView('home')} 
                  className="btn btn-secondary btn-sm"
                >
                  <ArrowLeft size={14} /> Back to Homepage
                </button>
              </div>
            </div>

            {/* DEMO CONTROL PANEL / SIMULATOR BANNER */}
            <div className="simulator-panel">
              <div className="simulator-header">
                <Sparkles size={16} /> Live Demo Status Simulator
              </div>
              <p style={{ fontSize: 12, color: 'var(--color-text-body)', margin: '0 0 16px 0', lineHeight: 1.4 }}>
                This is a demo control board. Step through the stages to simulate active worker tracking and update the user dashboard elements.
              </p>
              <div className="simulator-btn-row">
                <button 
                  className={`simulator-btn ${bookingStatus === 'requested' ? 'active' : ''}`}
                  onClick={() => setBookingStatus('requested')}
                >
                  1. Broadcast Request
                </button>
                <button 
                  className={`simulator-btn ${bookingStatus === 'accepted' ? 'active' : ''}`}
                  onClick={() => setBookingStatus('accepted')}
                >
                  2. Accept Job
                </button>
                <button 
                  className={`simulator-btn ${bookingStatus === 'on_the_way' ? 'active' : ''}`}
                  onClick={() => setBookingStatus('on_the_way')}
                >
                  3. Worker Dispatched
                </button>
                <button 
                  className={`simulator-btn ${bookingStatus === 'in_progress' ? 'active' : ''}`}
                  onClick={() => setBookingStatus('in_progress')}
                >
                  4. In Progress
                </button>
                <button 
                  className={`simulator-btn ${bookingStatus === 'completed' ? 'active' : ''}`}
                  onClick={() => setBookingStatus('completed')}
                >
                  5. Job Completed
                </button>
              </div>
            </div>

            {/* Tracking layout columns */}
            <div className="tracking-layout">
              
              {/* Left Column: Timeline, Coordinates & Pricing */}
              <div>
                
                {/* Timeline Card */}
                <div className="checkout-main-card" style={{ marginBottom: 24 }}>
                  <h3 className="checkout-section-title">
                    <TrendingUp size={18} /> Service Timeline
                  </h3>

                  <div className="tracking-timeline">
                    
                    {/* Step 1: Requested */}
                    <div className={`timeline-step ${['requested', 'accepted', 'on_the_way', 'in_progress', 'completed'].includes(bookingStatus) ? 'completed' : ''}`}>
                      <div className="timeline-dot">
                        <Check size={14} style={{ strokeWidth: 3 }} />
                      </div>
                      <div className="timeline-content">
                        <span className="timeline-headline">Service Request Transmitted</span>
                        <span className="timeline-desc">Your job profile for "{bookingService}" has been sent to {(bookingWorker || WORKERS_DB[0]).name}.</span>
                        <span className="timeline-time">{bookingDate || 'Today'} &bull; {bookingTime}</span>
                      </div>
                    </div>

                    {/* Step 2: Accepted */}
                    <div className={`timeline-step ${
                      ['accepted', 'on_the_way', 'in_progress', 'completed'].includes(bookingStatus) ? 'completed' : 
                      bookingStatus === 'requested' ? 'active' : ''
                    }`}>
                      <div className="timeline-dot">
                        {['accepted', 'on_the_way', 'in_progress', 'completed'].includes(bookingStatus) ? <Check size={14} style={{ strokeWidth: 3 }} /> : <Clock size={14} />}
                      </div>
                      <div className="timeline-content">
                        <span className="timeline-headline">Booking Request Accepted</span>
                        <span className="timeline-desc">
                          {['accepted', 'on_the_way', 'in_progress', 'completed'].includes(bookingStatus) 
                            ? `Accepted by ${(bookingWorker || WORKERS_DB[0]).owner}. Visitation base fee confirmed.`
                            : `Awaiting acceptance from ${(bookingWorker || WORKERS_DB[0]).name}.`}
                        </span>
                        {['accepted', 'on_the_way', 'in_progress', 'completed'].includes(bookingStatus) && (
                          <span className="timeline-time">Confirmed by coordinator</span>
                        )}
                      </div>
                    </div>

                    {/* Step 3: On The Way */}
                    <div className={`timeline-step ${
                      ['on_the_way', 'in_progress', 'completed'].includes(bookingStatus) ? 'completed' : 
                      bookingStatus === 'accepted' ? 'active' : ''
                    }`}>
                      <div className="timeline-dot">
                        {['on_the_way', 'in_progress', 'completed'].includes(bookingStatus) ? <Check size={14} style={{ strokeWidth: 3 }} /> : <MapPin size={14} />}
                      </div>
                      <div className="timeline-content">
                        <span className="timeline-headline">Technician On The Way</span>
                        <span className="timeline-desc">
                          {['on_the_way', 'in_progress', 'completed'].includes(bookingStatus)
                            ? `Muhammad Ali has left the regional hub. Traveling via bike with diagnostic kit.`
                            : `Pending worker departure schedule.`}
                        </span>
                        {bookingStatus === 'on_the_way' && (
                          <span className="timeline-time" style={{ color: 'var(--color-primary-light)', fontWeight: 'bold' }}>📍 Arriving in 15-20 minutes</span>
                        )}
                      </div>
                    </div>

                    {/* Step 4: In Progress */}
                    <div className={`timeline-step ${
                      ['in_progress', 'completed'].includes(bookingStatus) ? 'completed' : 
                      bookingStatus === 'on_the_way' ? 'active' : ''
                    }`}>
                      <div className="timeline-dot">
                        {['in_progress', 'completed'].includes(bookingStatus) ? <Check size={14} style={{ strokeWidth: 3 }} /> : <Wrench size={14} />}
                      </div>
                      <div className="timeline-content">
                        <span className="timeline-headline">Repair Job In Progress</span>
                        <span className="timeline-desc">
                          {['in_progress', 'completed'].includes(bookingStatus)
                            ? `Physical diagnostics complete. Technician is executing active repair.`
                            : `Waiting for technician arrival on-site.`}
                        </span>
                        {bookingStatus === 'in_progress' && (
                          <span className="timeline-time" style={{ color: 'var(--color-rating-yellow)', fontWeight: 'bold' }}>⚡ Active repair in progress</span>
                        )}
                      </div>
                    </div>

                    {/* Step 5: Completed */}
                    <div className={`timeline-step ${
                      bookingStatus === 'completed' ? 'completed' : 
                      bookingStatus === 'in_progress' ? 'active' : ''
                    }`}>
                      <div className="timeline-dot">
                        <CheckCircle size={14} />
                      </div>
                      <div className="timeline-content">
                        <span className="timeline-headline">Job Closed Successfully</span>
                        <span className="timeline-desc">
                          {bookingStatus === 'completed'
                            ? `Work inspected and released. Digital invoice generated and paid.`
                            : `Awaiting final repair verification.`}
                        </span>
                        {bookingStatus === 'completed' && (
                          <span className="timeline-time" style={{ color: 'var(--color-accent-green)', fontWeight: 'bold' }}>✅ Job closed & feedback submitted</span>
                        )}
                      </div>
                    </div>

                  </div>
                </div>

                {/* Booking Details Card */}
                <div className="checkout-main-card" style={{ marginBottom: 24 }}>
                  <h3 className="checkout-section-title">
                    <User size={18} /> Service Coordinates
                  </h3>

                  <div className="success-summary-grid">
                    <div className="success-summary-item">
                      <span className="success-summary-label">Category</span>
                      <span className="success-summary-value">{(bookingWorker || WORKERS_DB[0]).role}</span>
                    </div>
                    <div className="success-summary-item">
                      <span className="success-summary-label">Contact Client</span>
                      <span className="success-summary-value">{bookingName || 'Muhammad Bilal'} ({bookingPhone || '0300-1234567'})</span>
                    </div>
                    <div className="success-summary-item" style={{ gridColumn: 'span 2' }}>
                      <span className="success-summary-label">Service Location</span>
                      <span className="success-summary-value">{bookingAddress || 'House 4, Sector F-10'}, {bookingCity}</span>
                    </div>
                    {bookingNotes && (
                      <div className="success-summary-item" style={{ gridColumn: 'span 2' }}>
                        <span className="success-summary-label">Notes for worker</span>
                        <span className="success-summary-value" style={{ fontWeight: 'normal', color: 'var(--color-text-body)' }}>"{bookingNotes}"</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Pricing & Billing Details */}
                <div className="checkout-main-card">
                  <h3 className="checkout-section-title">
                    <DollarSign size={18} /> Payment & Billing
                  </h3>

                  <div className="pricing-table">
                    <div className="pricing-row">
                      <span>Inspection visitation Fee</span>
                      <span>Rs. {bookingServicePrice || 500}</span>
                    </div>
                    <div className="pricing-row">
                      <span>Estimated Labor Cost</span>
                      <span>Rs. {bookingServicePrice ? Math.round(bookingServicePrice * 0.8) : 400} - Rs. {bookingServicePrice ? Math.round(bookingServicePrice * 1.8) : 1000}</span>
                    </div>
                    <div className="pricing-row">
                      <span>Platform service fee</span>
                      <span>Rs. 50</span>
                    </div>
                    {bookingEmergency && (
                      <div className="pricing-row" style={{ color: 'var(--color-urgent-red)', fontWeight: 600 }}>
                        <span>Urgent Dispatch fee</span>
                        <span>Rs. 200</span>
                      </div>
                    )}
                    <div className="pricing-row total">
                      <span>Estimated Total</span>
                      <span>Rs. {(bookingServicePrice || 500) + 50 + (bookingEmergency ? 200 : 0)} - Rs. {Math.round((bookingServicePrice || 500) * 1.8) + 50 + (bookingEmergency ? 200 : 0)}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--color-border)', paddingTop: 16, marginTop: 12 }}>
                    <div>
                      <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-text-muted)', display: 'block', textTransform: 'uppercase' }}>Payment Method</span>
                      <strong style={{ fontSize: 14, color: 'var(--color-text-title)' }}>
                        {bookingPaymentMethod === 'cash' && 'Cash on Service'}
                        {bookingPaymentMethod === 'card' && 'Credit/Debit Card'}
                        {bookingPaymentMethod === 'wallet' && 'Easypaisa / JazzCash'}
                      </strong>
                    </div>

                    <span className={`badge ${bookingStatus === 'completed' ? 'badge-verified' : 'badge-primary'}`} style={{ textTransform: 'uppercase', padding: '4px 10px', fontSize: 11 }}>
                      {bookingStatus === 'completed' ? 'Paid / Settled' : 'Payment Pending'}
                    </span>
                  </div>
                </div>

              </div>

              {/* Right Column: Worker Dispatch Card & Review Card */}
              <div>
                
                {/* Worker Dispatch Status Card */}
                <div className="tracking-worker-card">
                  <div className="dispatch-badge-row">
                    <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-text-muted)' }}>ASSIGNED TECHNICIAN</span>
                    {bookingStatus === 'on_the_way' && (
                      <span style={{ color: 'var(--color-primary-light)', fontSize: 12, fontWeight: 800, animation: 'pulseBorder 1.5s infinite ease-in-out' }}>
                        &bull; DISPATCHED
                      </span>
                    )}
                  </div>

                  <div className="checkout-worker-card-header">
                    <div className="checkout-worker-avatar" style={{ background: (bookingWorker || WORKERS_DB[0]).avatarBg }}>
                      {(bookingWorker || WORKERS_DB[0]).avatarLetter}
                    </div>
                    <div className="checkout-worker-info">
                      <h4 className="checkout-worker-name">
                        {(bookingWorker || WORKERS_DB[0]).name}
                        <span className="badge badge-verified" style={{ padding: '2px 6px', fontSize: 9 }}>Vetted</span>
                      </h4>
                      <span className="checkout-worker-role">{(bookingWorker || WORKERS_DB[0]).role}</span>
                    </div>
                  </div>

                  {/* Dispatch message */}
                  <div className={`worker-dispatch-status ${bookingStatus === 'completed' ? 'completed' : ''}`}>
                    <Clock size={16} />
                    <span>
                      {bookingStatus === 'requested' && 'Finding nearby dispatch vehicle...'}
                      {bookingStatus === 'accepted' && 'Dispatch scheduled on request date.'}
                      {bookingStatus === 'on_the_way' && 'En route: arriving in ~15 mins.'}
                      {bookingStatus === 'in_progress' && 'Arrived at site & repair active.'}
                      {bookingStatus === 'completed' && 'Service session closed successfully.'}
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13, color: 'var(--color-text-body)', borderBottom: '1px solid var(--color-border)', paddingBottom: 16, marginBottom: 16 }}>
                    <div style={{ display: 'flex', justifyBetween: 'space-between', width: '100%' }}>
                      <span style={{ color: 'var(--color-text-muted)' }}>Response:</span>
                      <strong style={{ marginLeft: 'auto' }}>{(bookingWorker || WORKERS_DB[0]).responseTime}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyBetween: 'space-between', width: '100%' }}>
                      <span style={{ color: 'var(--color-text-muted)' }}>Rating:</span>
                      <strong style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Star size={12} fill="currentColor" style={{ color: 'var(--color-rating-yellow)' }} />
                        {(bookingWorker || WORKERS_DB[0]).rating}
                      </strong>
                    </div>
                    <div style={{ display: 'flex', justifyBetween: 'space-between', width: '100%' }}>
                      <span style={{ color: 'var(--color-text-muted)' }}>Mobile Phone:</span>
                      <strong style={{ marginLeft: 'auto' }}>0300-8493012</strong>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 10 }}>
                    <button 
                      onClick={() => alert(`Dialing technician 0300-8493012... Please confirm calling from your mobile.`)} 
                      className="btn btn-secondary btn-sm" 
                      style={{ flex: 1 }}
                    >
                      <Phone size={14} /> Call Technician
                    </button>
                    <button 
                      onClick={() => alert(`Direct chat with technician is offline. Please call directly or use support help.`)} 
                      className="btn btn-secondary btn-sm" 
                      style={{ flex: 1 }}
                    >
                      <MessageSquare size={14} /> Message
                    </button>
                  </div>
                </div>

                {/* Actions / Help Section */}
                <div className="checkout-worker-card" style={{ marginBottom: 24 }}>
                  <h4 style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-text-title)', marginBottom: 14 }}>Actions</h4>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {bookingStatus !== 'completed' && (
                      <>
                        <button 
                          onClick={() => alert('Please contact FixKar Helpline 0300-1111349 to reschedule your request.')} 
                          className="btn btn-secondary btn-sm" 
                          style={{ justifyContent: 'flex-start', textAlign: 'left' }}
                        >
                          Reschedule Appointment
                        </button>
                        <button 
                          onClick={() => {
                            if (confirm('Are you sure you want to cancel this booking? Visit charges will be waived.')) {
                              alert('Booking cancelled successfully.');
                              navigateToView('home');
                            }
                          }} 
                          className="btn btn-secondary btn-sm" 
                          style={{ justifyContent: 'flex-start', textAlign: 'left', color: 'var(--color-urgent-red)' }}
                        >
                          Cancel Booking Request
                        </button>
                      </>
                    )}
                    <button 
                      onClick={() => alert('Connecting with FixKar help center... A support ticket was logged.')} 
                      className="btn btn-secondary btn-sm" 
                      style={{ justifyContent: 'flex-start', textAlign: 'left' }}
                    >
                      <HelpCircle size={14} /> Contact Customer Support
                    </button>
                  </div>
                </div>

                {/* Interactive Rating & Review Panel (ONLY visible if status === 'completed') */}
                {bookingStatus === 'completed' && (
                  <div style={{ animation: 'slideUp 0.4s ease' }}>
                    {reviewSubmitted ? (
                      <div className="review-success-feedback">
                        <div className="review-success-badge">
                          <Check size={20} style={{ strokeWidth: 3 }} />
                        </div>
                        <h4 style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-text-title)', marginBottom: 8 }}>Feedback Submitted!</h4>
                        <p style={{ fontSize: 12, color: 'var(--color-text-muted)', lineHeight: 1.5, margin: 0 }}>
                          JazakAllah! Your rating has been recorded for {(bookingWorker || WORKERS_DB[0]).name}. This helps maintain platform safety standards.
                        </p>
                      </div>
                    ) : (
                      <div className="review-submit-card">
                        <h4 style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-text-title)', margin: 0 }}>Rate the Technician</h4>
                        <p style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 4, marginBottom: 0 }}>
                          Please rate the diagnostic accuracy and behavior of {(bookingWorker || WORKERS_DB[0]).owner}.
                        </p>

                        {/* Interactive stars */}
                        <div className="review-stars-row">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star 
                              key={star} 
                              size={28} 
                              className={`interactive-star ${(reviewHoverRating || reviewRating) >= star ? 'active' : ''}`}
                              fill={(reviewHoverRating || reviewRating) >= star ? 'currentColor' : 'none'}
                              onMouseEnter={() => setReviewHoverRating(star)}
                              onMouseLeave={() => setReviewHoverRating(0)}
                              onClick={() => setReviewRating(star)}
                            />
                          ))}
                          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-text-title)', marginLeft: 8 }}>
                            {reviewRating > 0 ? `${reviewRating} / 5` : 'Choose'}
                          </span>
                        </div>

                        <div className="form-group">
                          <label className="form-label" style={{ fontSize: 11 }}>Review Comment (Optional)</label>
                          <textarea 
                            className="form-input" 
                            style={{ height: 60, resize: 'none', padding: 8, fontSize: 13 }}
                            placeholder="Write your experience e.g. clean repair, arrived exactly on schedule..."
                            value={reviewText}
                            onChange={(e) => setReviewText(e.target.value)}
                          />
                        </div>

                        <button 
                          onClick={() => {
                            if (reviewRating === 0) {
                              alert('Please choose a star rating.');
                              return;
                            }
                            setReviewSubmitted(true);
                          }}
                          className="btn btn-sm btn-primary" 
                          style={{ width: '100%', marginTop: 8 }}
                        >
                          Submit Verification Rating
                        </button>
                      </div>
                    )}
                  </div>
                )}

              </div>

            </div>

          </div>
        </section>
      )}


      {/* ==========================================================
         VIEW 6.5: AI ISSUE DIAGNOSIS PAGE
         ========================================================== */}
      {view === 'ai-diagnosis' && (
        <AiDiagnosis
          setView={setView}
          navigateToView={navigateToView}
          registeredWorkers={registeredWorkers}
          CATEGORIES={CATEGORIES}
          setBookingWorker={setBookingWorker}
          setBookingCity={setBookingCity}
          setBookingService={setBookingService}
          setBookingServicePrice={setBookingServicePrice}
          setBookingDate={setBookingDate}
          setBookingTime={setBookingTime}
          setBookingAddress={setBookingAddress}
          setBookingPhone={setBookingPhone}
          setBookingNotes={setBookingNotes}
          setBookingEmergency={setBookingEmergency}
          aiInputText={aiInputText}
          setAiInputText={setAiInputText}
          shouldAutoDiagnose={shouldAutoDiagnose}
          setShouldAutoDiagnose={setShouldAutoDiagnose}
        />
      )}


      {/* ==========================================================
         VIEW 7: CUSTOMER DASHBOARD
         ========================================================== */}
      {view === 'customer-dashboard' && (
        <CustomerDashboard
          setView={setView}
          navigateToView={navigateToView}
          customerBookings={customerBookings}
          setCustomerBookings={setCustomerBookings}
          savedWorkers={savedWorkers}
          setSavedWorkers={setSavedWorkers}
          workersDb={registeredWorkers}
          setEmergencyOpen={setEmergencyOpen}
          setBookingId={setBookingId}
          setBookingWorker={setBookingWorker}
          setBookingService={setBookingService}
          setBookingServicePrice={setBookingServicePrice}
          setBookingDate={setBookingDate}
          setBookingTime={setBookingTime}
          setBookingAddress={setBookingAddress}
          setBookingCity={setBookingCity}
          setBookingPhone={setBookingPhone}
          setBookingNotes={setBookingNotes}
          setBookingEmergency={setBookingEmergency}
          setBookingPaymentMethod={setBookingPaymentMethod}
          setBookingStatus={setBookingStatus}
          bookingName={bookingName}
          setBookingName={setBookingName}
        />
      )}

      {/* ==========================================================
         VIEW 8: WORKER ONBOARDING
         ========================================================== */}
      {view === 'worker-onboarding' && (
        <WorkerOnboarding
          setView={setView}
          registeredWorkers={registeredWorkers}
          setRegisteredWorkers={setRegisteredWorkers}
          setDashboardWorkerId={setDashboardWorkerId}
          CATEGORIES={CATEGORIES}
        />
      )}

      {/* ==========================================================
         VIEW 9: WORKER DASHBOARD
         ========================================================== */}
      {view === 'worker-dashboard' && (
        <WorkerDashboard
          setView={setView}
          dashboardWorkerId={dashboardWorkerId}
          setDashboardWorkerId={setDashboardWorkerId}
          isWorkerOnline={isWorkerOnline}
          setIsWorkerOnline={setIsWorkerOnline}
          customerBookings={customerBookings}
          setCustomerBookings={setCustomerBookings}
          registeredWorkers={registeredWorkers}
          setRegisteredWorkers={setRegisteredWorkers}
        />
      )}


      {/* EMERGENCY PANEL (MODAL STATE) */}
      {emergencyOpen && (
        <div className="mobile-nav-overlay open" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
          <div className="onboard-form-card" style={{ maxWidth: 450 }} onClick={(e) => e.stopPropagation()}>
            <div className="mobile-nav-header" style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--color-urgent-red)' }}>
                <BadgeAlert size={24} />
                <h3 style={{ margin: 0, fontSize: 20 }}>Rapid Emergency Dispatch</h3>
              </div>
              <button onClick={() => setEmergencyOpen(false)} style={{ padding: 4 }}>
                <X size={20} />
              </button>
            </div>

            {emergencySubmitted ? (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <div style={{ width: 50, height: 50, borderRadius: '50%', backgroundColor: 'var(--color-urgent-red-light)', color: 'var(--color-urgent-red)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px auto' }}>
                  <Clock size={24} style={{ color: 'var(--color-urgent-red)' }} />
                </div>
                <h4 style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-text-title)', marginBottom: 8 }}>Locating Standby Units...</h4>
                <p style={{ fontSize: 13, color: 'var(--color-text-muted)', lineHeight: 1.5 }}>
                  Emergency matching sequence triggered. We are tracking nearby mobile technicians. A FixKar support agent will call you in 3 minutes.
                </p>
              </div>
            ) : (
              <form onSubmit={handleEmergencySubmit}>
                <p style={{ fontSize: 13, color: 'var(--color-text-muted)', marginBottom: 16 }}>
                  Emergency dispatch has a flat diagnostic visitation tariff of <strong>Rs. 1,000</strong>. Technicians arrive fully equipped for rapid repairs.
                </p>
                <div className="form-group">
                  <label className="form-label">Phone Number for Immediate Callback</label>
                  <input 
                    type="tel" className="form-input" placeholder="e.g. 03001234567" 
                    value={emergencyPhone} onChange={(e) => setEmergencyPhone(e.target.value)} required 
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Emergency Fault Category</label>
                  <select className="ai-dropdown">
                    <option value="electrical">Short Circuit / Fuse Sparking</option>
                    <option value="plumbing">Burst Water Pipe / Bathroom Flooding</option>
                    <option value="locks">Main Door Locked / Keys Misplaced</option>
                    <option value="ac">AC Water Leaking on Distribution Board</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Current Address</label>
                  <input type="text" className="form-input" placeholder="e.g. House 4, Street 12, G-9 Islamabad" required />
                </div>
                <button type="submit" className="btn btn-urgent" style={{ width: '100%' }}>
                  Request Emergency Technician Now
                </button>
              </form>
            )}
          </div>
        </div>
      )}


      {/* BOOKING CONFIRMATION SUCCESS MODAL */}
      {bookingSuccessOpen && selectedWorker && (
        <div className="mobile-nav-overlay open" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
          <div className="onboard-form-card" style={{ maxWidth: 480, textAlign: 'center' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ width: 64, height: 64, borderRadius: '50%', backgroundColor: 'var(--color-accent-green-light)', color: 'var(--color-accent-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px auto' }}>
              <Check size={32} style={{ strokeWidth: 3 }} />
            </div>
            <h3 style={{ fontSize: 22, fontWeight: 800, color: 'var(--color-text-title)', marginBottom: 12 }}>Booking Request Received!</h3>
            
            <div style={{ backgroundColor: 'var(--color-bg-base)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', padding: 16, marginBottom: 20, textAlign: 'left', fontSize: 14 }}>
              <div style={{ borderBottom: '1px dashed var(--color-border)', paddingBottom: 8, marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
                <strong>Provider:</strong> <span>{selectedWorker.name} ({selectedWorker.owner})</span>
              </div>
              <div style={{ borderBottom: '1px dashed var(--color-border)', paddingBottom: 8, marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
                <strong>Selected Service:</strong> <span>{bookingService}</span>
              </div>
              <div style={{ borderBottom: '1px dashed var(--color-border)', paddingBottom: 8, marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
                <strong>Scheduled Date:</strong> <span>{bookingDate}</span>
              </div>
              <div style={{ borderBottom: '1px dashed var(--color-border)', paddingBottom: 8, marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
                <strong>Scheduled Time:</strong> <span>{bookingTime}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <strong>Address:</strong> <span style={{ textAlign: 'right', maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{bookingAddress}</span>
              </div>
            </div>

            <p style={{ fontSize: 13, color: 'var(--color-text-muted)', lineHeight: 1.5, marginBottom: 24 }}>
              Assalam-o-Alaikum! We have sent your service request to <strong>{selectedWorker.name}</strong>. The provider will call you shortly at <strong>{bookingPhone}</strong> to confirm dispatch details.
            </p>

            <div style={{ display: 'flex', gap: 12 }}>
              <button 
                onClick={() => {
                  setBookingSuccessOpen(false)
                  navigateToView('home')
                }} 
                className="btn btn-secondary" 
                style={{ flex: 1 }}
              >
                Go to Home
              </button>
              <button 
                onClick={() => {
                  setBookingSuccessOpen(false)
                  navigateToView('listing', selectedWorker.category)
                }} 
                className="btn btn-primary" 
                style={{ flex: 1 }}
              >
                Browse Listings
              </button>
            </div>
          </div>
        </div>
      )}


      {/* Footer (Common across all pages) */}
      <footer className="footer-main" id="about">
        <div className="container">
          <div className="footer-grid">
            
            <div className="footer-logo-col">
              <button onClick={() => navigateToView('home')} className="footer-logo">
                Fix<span style={{ color: 'var(--color-accent-green)' }}>Kar</span>
              </button>
              <p className="footer-desc">
                Pakistan's premium hyperlocal services platform for real-world verified skilled workers. Built for household safety and worker prosperity.
              </p>
              <div className="footer-socials">
                <a href="#" className="footer-social-link"><Bolt size={18} /></a>
                <a href="#" className="footer-social-link"><Droplet size={18} /></a>
                <a href="#" className="footer-social-link"><Wind size={18} /></a>
                <a href="#" className="footer-social-link"><Shield size={18} /></a>
              </div>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">Core Services</h4>
              <ul className="footer-links">
                <li className="footer-link-item"><button onClick={() => navigateToView('listing', 'electrician')} style={{ color: '#94a3b8' }}>Electricians</button></li>
                <li className="footer-link-item"><button onClick={() => navigateToView('listing', 'plumber')} style={{ color: '#94a3b8' }}>Plumbers</button></li>
                <li className="footer-link-item"><button onClick={() => navigateToView('listing', 'ac')} style={{ color: '#94a3b8' }}>AC Technicians</button></li>
                <li className="footer-link-item"><button onClick={() => navigateToView('listing', 'carpenter')} style={{ color: '#94a3b8' }}>Carpenters</button></li>
                <li className="footer-link-item"><button onClick={() => navigateToView('listing', 'painter')} style={{ color: '#94a3b8' }}>Professional Painters</button></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">FixKar Platform</h4>
              <ul className="footer-links">
                <li className="footer-link-item"><a href="#">How it Works</a></li>
                <li className="footer-link-item"><button onClick={() => { navigateToView('home'); setTimeout(() => homeJoinSectionRef.current?.scrollIntoView({ behavior: 'smooth' }), 100); }} style={{ color: '#94a3b8' }}>Become a Partner</button></li>
                <li className="footer-link-item"><a href="#">Verified Trust System</a></li>
                <li className="footer-link-item"><a href="#">Help & FAQs</a></li>
                <li className="footer-link-item"><a href="#">Social Impact Goals</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">Coverage Cities</h4>
              <ul className="footer-links">
                <li className="footer-link-item"><span>Abbottabad (Mandian, Supply)</span></li>
                <li className="footer-link-item"><span>Islamabad (G-9, F-10, DHA)</span></li>
                <li className="footer-link-item"><span>Rawalpindi (Saddar, Westridge)</span></li>
                <li className="footer-link-item"><span>Lahore (Gulberg, Johar Town)</span></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">Stay Connected</h4>
              <p className="footer-newsletter-desc">Subscribe to get seasonal home maintenance tips and worker spotlights.</p>
              <form className="footer-newsletter-form" onSubmit={(e) => { e.preventDefault(); alert('Subscribed to maintenance newsletters!'); }}>
                <input type="email" placeholder="Your Email" className="footer-newsletter-input" required />
                <button type="submit" className="footer-newsletter-btn">Join</button>
              </form>
            </div>

          </div>

          <div className="footer-bottom">
            <span>&copy; {new Date().getFullYear()} FixKar Technologies. All rights reserved. Registered under SECP Pakistan.</span>
            <div className="footer-bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms & Conditions</a>
              <a href="#">Worker Code of Conduct</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  )
}

export default App
