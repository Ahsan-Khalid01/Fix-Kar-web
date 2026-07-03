import React, { useState, useEffect } from 'react';
import {
  Sparkles, Wrench, Shield, AlertTriangle, ArrowRight,
  Upload, Check, Calendar, Clock, Star, MapPin, User, ChevronRight
} from 'lucide-react';
import { diagnoseServiceIssue } from '../utils/aiService';

export default function AiDiagnosis({
  setView,
  navigateToView,
  registeredWorkers,
  CATEGORIES,
  setBookingWorker,
  setBookingCity,
  setBookingService,
  setBookingServicePrice,
  setBookingDate,
  setBookingTime,
  setBookingAddress,
  setBookingPhone,
  setBookingNotes,
  setBookingEmergency,
  aiInputText,
  setAiInputText,
  shouldAutoDiagnose,
  setShouldAutoDiagnose
}) {
  // Input form states
  const [description, setDescription] = useState(aiInputText || '');
  const [selectedCategory, setSelectedCategory] = useState('auto'); // 'auto' or specific category
  const [urgency, setUrgency] = useState('MEDIUM');
  const [city, setCity] = useState('Islamabad');
  const [area, setArea] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('10:00 AM');
  const [needUrgentHelp, setNeedUrgentHelp] = useState(false);
  const [imageUploaded, setImageUploaded] = useState(false);

  // Flow states
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [result, setResult] = useState(null);

  // Sample quick diagnostics presets to help demo
  const samplePresets = [
    { text: "My AC is running but blowing warm air and clicking.", category: "ac" },
    { text: "Kitchen mixer tap is leaking and floor trap is blocked.", category: "plumber" },
    { text: "Main switch sparks when I turn on the lounge fans.", category: "electrician" },
    { text: "Smart lock cylinder is jammed and door is stuck.", category: "carpenter" }
  ];

  const handleApplyPreset = (preset) => {
    setDescription(preset.text);
    setAiInputText(preset.text);
    setSelectedCategory(preset.category);
  };

  const runAiDiagnosis = async (textToDiagnose) => {
    if (!textToDiagnose.trim()) return;

    setLoading(true);
    setResult(null);
    setLoadingStep(0);

    const steps = [
      "Connecting to FixKar AI engine...",
      "Parsing problem description using natural language indicators...",
      "Analyzing electrical load, pressure values, and fixture context...",
      "Matching issue patterns against historical database reports...",
      "Retrieving matching certified professionals in your area..."
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length - 1) {
        currentStep++;
        setLoadingStep(currentStep);
      }
    }, 200);

    try {
      // Call decoupled AI Service
      const response = await diagnoseServiceIssue(textToDiagnose, city, area);
      clearInterval(interval);

      const categoryObj = CATEGORIES.find(c => c.id === response.category) || CATEGORIES[0];
      
      // Match workers by category and city
      let matches = registeredWorkers.filter(w => w.category === response.category && w.city === city);
      if (matches.length === 0) {
        matches = registeredWorkers.filter(w => w.category === response.category);
      }

      setResult({
        category: categoryObj,
        urgency: response.urgency,
        faultAnalysis: response.faultAnalysis,
        priceRange: response.costRange,
        structuredRequest: response.structuredRequest,
        safetyWarning: response.safetyWarning,
        matchedWorkers: matches
      });
    } catch (error) {
      clearInterval(interval);
      console.error("AI Diagnosis failed:", error);
      alert("AI Diagnostic system encountered an error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDiagnose = (e) => {
    if (e) e.preventDefault();
    runAiDiagnosis(description);
  };

  // Sync redirect searches from Homepage terminal
  useEffect(() => {
    if (shouldAutoDiagnose && aiInputText) {
      setDescription(aiInputText);
      runAiDiagnosis(aiInputText);
      setShouldAutoDiagnose(false);
    }
  }, [shouldAutoDiagnose, aiInputText]);

  const handleBookWorker = (worker) => {
    // Pre-fill states inside App.jsx parent context
    setBookingWorker(worker);
    setBookingCity(worker.city);
    
    // Auto-select first service or general visit
    if (worker.services && worker.services.length > 0) {
      setBookingService(worker.services[0].name);
      setBookingServicePrice(worker.services[0].price);
    } else {
      setBookingService(`General Diagnostic inspection`);
      setBookingServicePrice(worker.price);
    }

    setBookingDate(date || new Date().toISOString().split('T')[0]);
    setBookingTime(timeSlot);
    setBookingAddress(area || worker.area);
    setBookingPhone("0300-1234567"); // Placeholder callback
    setBookingNotes(`AI DIAGNOSED REQUEST: ${result?.faultAnalysis}`);
    setBookingEmergency(result?.urgency.includes('CRITICAL'));

    // Move to checkout view
    setView('booking');
  };

  return (
    <section className="section-spacing" style={{ backgroundColor: 'var(--color-bg-base)', minHeight: 'calc(100vh - 80px)' }}>
      <div className="container" style={{ maxWidth: 1000 }}>
        
        {/* Page Hero */}
        <div style={{ textAlign: 'left', marginBottom: 40 }}>
          <span className="section-subtitle">FixKar Smart Assistance</span>
          <h1 style={{ fontSize: 36, margin: '4px 0 8px 0' }}>AI-Powered Issue Diagnosis</h1>
          <p style={{ color: 'var(--color-text-muted)', margin: 0, fontSize: 16, maxWidth: 700 }}>
            Describe your repair issue in simple words. Our local diagnostic assistant will identify the correct service category, estimate local costs, check safety risks, and match available vetted technicians.
          </p>
        </div>

        {/* Core Layout Split */}
        <div style={{ display: 'grid', gridTemplateColumns: result ? '1fr' : '1.2fr 0.8fr', gap: 32, alignItems: 'start' }}>
          
          {/* LEFT BLOCK: Diagnosis Form */}
          <div className="checkout-main-card">
            <h3 className="checkout-section-title">
              <Sparkles size={18} style={{ color: 'var(--color-primary-light)' }} /> Describe the Issue
            </h3>

            {/* Presets row */}
            <div style={{ marginBottom: 24, textAlign: 'left' }}>
              <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)', display: 'block', marginBottom: 8 }}>
                Or select an example problem:
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {samplePresets.map((p, idx) => (
                  <button 
                    key={idx} 
                    type="button" 
                    className="worker-skill-chip" 
                    style={{ cursor: 'pointer', padding: '6px 12px', fontSize: 12 }}
                    onClick={() => handleApplyPreset(p)}
                  >
                    {p.text}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleDiagnose} style={{ textAlign: 'left' }}>
              <div className="form-group">
                <label className="form-label" style={{ fontWeight: 700 }}>What is wrong? Describe details in plain language *</label>
                <textarea 
                  className="form-input" 
                  style={{ height: 120, padding: 14, resize: 'none', fontSize: 14 }}
                  placeholder="e.g. My AC starts up but makes a clicking sound and blows warm air..."
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    setAiInputText(e.target.value);
                  }}
                  required
                />
                <span style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 4, display: 'block' }}>
                  Tip: Mention indicators like clicking sounds, water dripping, flickering, or sparks for better diagnostic match.
                </span>
              </div>

              <div className="checkout-form-grid" style={{ marginBottom: 16 }}>
                <div className="form-group">
                  <label className="form-label">Category (Optional override)</label>
                  <select 
                    className="ai-dropdown" 
                    value={selectedCategory} 
                    onChange={(e) => setSelectedCategory(e.target.value)}
                  >
                    <option value="auto">Let AI Auto-Detect</option>
                    {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                
                <div className="form-group">
                  <label className="form-label">Default Urgency</label>
                  <select 
                    className="ai-dropdown" 
                    value={urgency} 
                    onChange={(e) => setUrgency(e.target.value)}
                  >
                    <option value="LOW">Low (Reschedule slot)</option>
                    <option value="MEDIUM">Medium (Within 24 hours)</option>
                    <option value="HIGH">High (Same day visit)</option>
                    <option value="EMERGENCY">Emergency (Immediate dispatch)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">City *</label>
                  <select 
                    className="ai-dropdown" 
                    value={city} 
                    onChange={(e) => setCity(e.target.value)}
                  >
                    <option value="Islamabad">Islamabad</option>
                    <option value="Rawalpindi">Rawalpindi</option>
                    <option value="Lahore">Lahore</option>
                    <option value="Abbottabad">Abbottabad</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Service Area Sector *</label>
                  <input 
                    type="text" className="form-input" 
                    placeholder="e.g. Sector G-9, Gulberg, Saddar, Mandian" 
                    value={area} onChange={(e) => setArea(e.target.value)} required
                  />
                </div>
              </div>

              <div className="checkout-form-grid" style={{ marginBottom: 24 }}>
                <div className="form-group">
                  <label className="form-label">Preferred Date slot</label>
                  <input 
                    type="date" className="form-input" 
                    value={date} onChange={(e) => setDate(e.target.value)}
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label">Preferred Time slot</label>
                  <select 
                    className="ai-dropdown" 
                    value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)}
                  >
                    <option value="09:00 AM">Morning (09:00 AM - 12:00 PM)</option>
                    <option value="12:00 PM">Afternoon (12:00 PM - 03:00 PM)</option>
                    <option value="03:00 PM">Evening (03:00 PM - 06:00 PM)</option>
                    <option value="06:00 PM">Late Evening (06:00 PM - 09:00 PM)</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
                <div className="mock-upload-zone" onClick={() => setImageUploaded(true)} style={{ padding: '16px 8px' }}>
                  <Upload size={18} style={{ color: imageUploaded ? 'var(--color-accent-green)' : 'var(--color-text-muted)' }} />
                  <div>
                    <span className="mock-upload-title" style={{ fontSize: 12 }}>{imageUploaded ? 'Fault Photo Attached' : 'Attach Photo (Optional)'}</span>
                    <span className="mock-upload-desc" style={{ fontSize: 10 }}>Helps technician prepare repair tools</span>
                  </div>
                </div>

                <div style={{ border: '1px solid var(--color-border)', padding: 12, borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center' }}>
                  <label className="checkbox-label" style={{ fontWeight: 600, margin: 0 }}>
                    <input 
                      type="checkbox" checked={needUrgentHelp} 
                      onChange={(e) => setNeedUrgentHelp(e.target.checked)} 
                    />
                    <span style={{ color: 'var(--color-urgent-red)' }}>Request Rapid Emergency Squad</span>
                  </label>
                </div>
              </div>

              <button type="submit" disabled={loading} className="btn btn-lg btn-primary" style={{ width: '100%' }}>
                {loading ? "AI Parsing Engine Processing..." : "Diagnose Fault & Match Service"}
                <ArrowRight size={18} />
              </button>

            </form>
          </div>

          {/* RIGHT BLOCK: Form Sidebar Context (Visible only if no diagnosis result yet) */}
          {!result && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              
              {/* How AI assist works */}
              <div className="checkout-worker-card" style={{ backgroundColor: 'var(--color-primary-bg)', border: '1px solid rgba(37,99,235,0.1)' }}>
                <h4 style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-primary-light)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6, textAlign: 'left' }}>
                  <Sparkles size={16} /> How FixKar AI Assistant works
                </h4>
                <ol style={{ fontSize: 12, color: 'var(--color-text-body)', lineHeight: 1.5, margin: 0, paddingLeft: 16, textAlign: 'left' }}>
                  <li style={{ marginBottom: 6 }}>You input symptoms in natural language.</li>
                  <li style={{ marginBottom: 6 }}>The engine scans fault indicators, calculates estimated parts prices, and tags safety alerts.</li>
                  <li style={{ marginBottom: 6 }}>Vetted matching professionals are sorted and filtered by your exact sector location.</li>
                </ol>
              </div>

              {/* Safety/Risk notice */}
              <div className="checkout-worker-card">
                <h4 style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-text-title)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6, textAlign: 'left' }}>
                  <Shield size={16} /> Vetted Safety Standards
                </h4>
                <p style={{ fontSize: 12, color: 'var(--color-text-muted)', lineHeight: 1.5, margin: 0, textAlign: 'left' }}>
                  FixKar screens all local service technicians. If the AI detects spark hazards or flooding issues, it triggers emergency dispatcher checks to guarantee safe resolution on-site.
                </p>
              </div>

            </div>
          )}

        </div>

        {/* LOADING ANIMATED STATE OVERLAY */}
        {loading && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 20px', backgroundColor: 'var(--color-bg-white)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-md)', marginTop: 24 }}>
            <div style={{ position: 'relative', width: 64, height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '4px solid var(--color-primary-bg)', borderTopColor: 'var(--color-primary-light)', animation: 'spin 1s linear infinite' }}></div>
              <Sparkles size={24} style={{ color: 'var(--color-primary-light)' }} />
            </div>
            <h4 style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-text-title)', marginTop: 16, marginBottom: 8 }}>FixKar AI Diagnosis Engine Analyzing...</h4>
            <p style={{ fontSize: 13, color: 'var(--color-text-muted)', margin: 0 }}>
              {["Parsing problem description...", "Detecting service keywords...", "Verifying safety and urgency indicators...", "Calculating pricing guidelines...", "Filtering technicians..."][loadingStep]}
            </p>
            
            {/* Spinning keyframes placeholder in css style block */}
            <style>{`
              @keyframes spin {
                to { transform: rotate(360deg); }
              }
            `}</style>
          </div>
        )}

        {/* RESULTS AND RECOMMENDATION STATE (Visible only after diagnosis completes) */}
        {result && !loading && (
          <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 32, animation: 'slideUp 0.4s ease' }}>
            
            {/* 1. Diagnostic Card Details */}
            <div className="checkout-main-card" style={{ borderLeft: '4px solid var(--color-primary-light)' }}>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--color-border)', paddingBottom: 16, marginBottom: 20, gap: 12 }}>
                <div style={{ textAlign: 'left' }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-primary-light)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>DIAGNOSTIC REPORT</span>
                  <h3 style={{ fontSize: 22, margin: '2px 0 0 0', fontWeight: 800 }}>We analyzed your issue</h3>
                </div>
                
                <div style={{ display: 'flex', gap: 8 }}>
                  <button 
                    onClick={() => { setResult(null); setDescription(''); }}
                    className="btn btn-sm btn-secondary"
                  >
                    Reset & Diagnose New Issue
                  </button>
                </div>
              </div>

              {/* Grid: Diagnosis results data */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20, textAlign: 'left', marginBottom: 24 }}>
                
                <div>
                  <span style={{ fontSize: 11, color: 'var(--color-text-muted)', display: 'block', fontWeight: 700, textTransform: 'uppercase' }}>Detected Category</span>
                  <strong style={{ fontSize: 16, color: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                    <Wrench size={16} /> {result.category.name}
                  </strong>
                </div>

                <div>
                  <span style={{ fontSize: 11, color: 'var(--color-text-muted)', display: 'block', fontWeight: 700, textTransform: 'uppercase' }}>Urgency Level</span>
                  <span 
                    className={`badge ${result.urgency.includes('CRITICAL') ? 'badge-urgent' : 'badge-primary'}`} 
                    style={{ fontSize: 11, padding: '4px 10px', marginTop: 4, display: 'inline-flex' }}
                  >
                    {result.urgency}
                  </span>
                </div>

                <div>
                  <span style={{ fontSize: 11, color: 'var(--color-text-muted)', display: 'block', fontWeight: 700, textTransform: 'uppercase' }}>Est. Cost range</span>
                  <strong style={{ fontSize: 16, color: 'var(--color-text-title)', display: 'block', marginTop: 4 }}>
                    {result.priceRange}
                  </strong>
                </div>

                <div>
                  <span style={{ fontSize: 11, color: 'var(--color-text-muted)', display: 'block', fontWeight: 700, textTransform: 'uppercase' }}>Safety Clearance</span>
                  <strong style={{ fontSize: 14, color: result.urgency.includes('CRITICAL') ? 'var(--color-urgent-red)' : 'var(--color-accent-green)', display: 'block', marginTop: 4 }}>
                    {result.urgency.includes('CRITICAL') ? "⚠️ Emergency Check Active" : "✅ Standard Safe Clearance"}
                  </strong>
                </div>

              </div>

              {/* Dynamic safety warning note from Gemini output */}
              {result.safetyWarning && (
                <div style={{ display: 'flex', gap: 12, backgroundColor: '#fff1f2', border: '1px solid rgba(225, 29, 72, 0.3)', padding: 16, borderRadius: 'var(--radius-sm)', marginBottom: 20, textAlign: 'left' }}>
                  <AlertTriangle size={20} style={{ color: 'var(--color-urgent-red)', flexShrink: 0, marginTop: 2 }} />
                  <span style={{ fontSize: 13, color: 'var(--color-text-body)', lineHeight: 1.5 }}>
                    <strong style={{ color: 'var(--color-urgent-red)', display: 'block', marginBottom: 4 }}>SAFETY ALERT / حفاظتی انتباہ</strong>
                    {result.safetyWarning}
                  </span>
                </div>
              )}

              {/* Fault Analysis Details */}
              <div style={{ backgroundColor: 'var(--color-bg-base)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', padding: 16, textAlign: 'left', marginBottom: 20 }}>
                <h4 style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', marginBottom: 6 }}>Likely Fault Analysis</h4>
                <p style={{ fontSize: 14, color: 'var(--color-text-body)', lineHeight: 1.5, margin: 0 }}>
                  {result.faultAnalysis}
                </p>
              </div>

              {/* Structured Request details */}
              <div style={{ backgroundColor: 'var(--color-bg-base)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', padding: 16, textAlign: 'left' }}>
                <h4 style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', marginBottom: 6 }}>Structured Service Request Summary</h4>
                <p style={{ fontSize: 13, color: 'var(--color-text-body)', fontFamily: 'monospace', lineHeight: 1.5, margin: 0, backgroundColor: 'rgba(255, 255, 255, 0.7)', padding: 10, borderRadius: 6, borderLeft: '3px solid var(--color-primary-light)' }}>
                  {result.structuredRequest}
                </p>
              </div>

            </div>

            {/* 2. Recommended Matched Workers Grid */}
            <div>
              <div style={{ textAlign: 'left', marginBottom: 20 }}>
                <h3 style={{ fontSize: 20, fontWeight: 800, color: 'var(--color-text-title)' }}>
                  Smart Matched Available Professionals
                </h3>
                <p style={{ fontSize: 13, color: 'var(--color-text-muted)', margin: '2px 0 0 0' }}>
                  These vetted technicians specialize in <strong>{result.category.name}</strong> services and cover <strong>{city}</strong> area sectors.
                </p>
              </div>

              {result.matchedWorkers.length > 0 ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
                  {result.matchedWorkers.map(worker => (
                    <div key={worker.id} className="category-card" style={{ height: 'auto', padding: 24, textAlign: 'left', border: '1px solid var(--color-border)', position: 'relative' }}>
                      
                      {/* Vetted badge */}
                      {worker.verified && (
                        <span className="badge badge-verified" style={{ position: 'absolute', top: 16, right: 16, padding: '2px 6px', fontSize: 9 }}>
                          <Check size={10} style={{ strokeWidth: 3 }} /> Vetted
                        </span>
                      )}

                      <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 16 }}>
                        <div className="checkout-worker-avatar" style={{ background: worker.avatarBg, width: 48, height: 48, fontSize: 18 }}>
                          {worker.avatarLetter}
                        </div>
                        <div>
                          <h4 style={{ fontSize: 15, fontWeight: 700, margin: 0, color: 'var(--color-text-title)' }}>{worker.name}</h4>
                          <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{worker.role}</span>
                        </div>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13, color: 'var(--color-text-body)', borderBottom: '1px solid var(--color-border)', paddingBottom: 16, marginBottom: 16 }}>
                        <div style={{ display: 'flex', itemsCenter: 'center', gap: 4 }}>
                          <Star size={14} fill="currentColor" style={{ color: 'var(--color-rating-yellow)', flexShrink: 0 }} />
                          <strong>{worker.rating}</strong> <span>({worker.jobs} completed jobs)</span>
                        </div>
                        <div style={{ display: 'flex', itemsCenter: 'center', gap: 4 }}>
                          <MapPin size={14} style={{ color: 'var(--color-text-muted)', flexShrink: 0 }} />
                          <span>Coverage: {worker.area}</span>
                        </div>
                        <div style={{ display: 'flex', itemsCenter: 'center', gap: 4 }}>
                          <Clock size={14} style={{ color: 'var(--color-text-muted)', flexShrink: 0 }} />
                          <span>Avg. Response: {worker.responseTime}</span>
                        </div>
                        {worker.emergency && (
                          <div style={{ display: 'flex', itemsCenter: 'center', gap: 4, color: 'var(--color-urgent-red)', fontWeight: 600 }}>
                            <AlertTriangle size={14} style={{ flexShrink: 0 }} />
                            <span>Emergency Squad Responder</span>
                          </div>
                        )}
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <span style={{ fontSize: 10, color: 'var(--color-text-muted)', display: 'block', textTransform: 'uppercase' }}>Visit Fee</span>
                          <strong style={{ fontSize: 16, color: 'var(--color-text-title)' }}>Rs. {worker.price}</strong>
                        </div>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button 
                            onClick={() => navigateToView('profile', 'all', worker.id)}
                            className="btn btn-sm btn-secondary" 
                            style={{ padding: '6px 10px', fontSize: 12 }}
                          >
                            Profile
                          </button>
                          <button 
                            onClick={() => handleBookWorker(worker)}
                            className="btn btn-sm btn-primary"
                            style={{ padding: '6px 12px', fontSize: 12 }}
                          >
                            Book Now
                          </button>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '40px 10px', backgroundColor: 'var(--color-bg-white)', border: '1px dashed var(--color-border)', borderRadius: 'var(--radius-md)' }}>
                  <User size={32} style={{ color: 'var(--color-text-muted)', marginBottom: 8 }} />
                  <h4 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 4px 0' }}>No Standby Workers in Sector</h4>
                  <p style={{ fontSize: 12, color: 'var(--color-text-muted)', margin: 0 }}>
                    Our local diagnostic dispatch squad will manually assign a technician from our nearest regional hub. You can book an override technician now.
                  </p>
                  <button 
                    onClick={() => handleBookWorker(registeredWorkers.find(w => w.category === result.category.id) || registeredWorkers[0])}
                    className="btn btn-sm btn-primary" 
                    style={{ marginTop: 12 }}
                  >
                    Proceed with Dispatch Match
                  </button>
                </div>
              )}

            </div>

          </div>
        )}

      </div>
    </section>
  );
}
