import React, { useState } from 'react';
import {
  Shield, Check, Coins, Users, Clock, Award,
  Upload, Sparkles, ArrowRight, BookOpen, AlertTriangle
} from 'lucide-react';

export default function WorkerOnboarding({
  setView,
  registeredWorkers,
  setRegisteredWorkers,
  setDashboardWorkerId,
  CATEGORIES
}) {
  // Form fields states
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [cnic, setCnic] = useState('');
  const [city, setCity] = useState('Islamabad');
  const [area, setArea] = useState('');
  const [category, setCategory] = useState('electrician');
  const [experience, setExperience] = useState('5');
  const [visitFee, setVisitFee] = useState('600');
  const [servicesOffered, setServicesOffered] = useState('General Fault Diagnostics, Power Wiring Repair, Switchboard Replacement');
  const [bio, setBio] = useState('');
  const [availability, setAvailability] = useState('9:00 AM - 7:00 PM (Monday to Saturday)');
  const [emergencyAvailable, setEmergencyAvailable] = useState(true);
  
  // Mock file uploads states
  const [cnicUploaded, setCnicUploaded] = useState(false);
  const [portfolioUploaded, setPortfolioUploaded] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName || !phone || !cnic) {
      alert("Please fill in the required fields (Name, Phone, and CNIC number).");
      return;
    }

    // Create a new mock worker object
    const newWorkerId = registeredWorkers.length + 1;
    const avatarBgColors = [
      'linear-gradient(135deg, #fbbf24, #d97706)',
      'linear-gradient(135deg, #3b82f6, #1d4ed8)',
      'linear-gradient(135deg, #0ea5e9, #0369a1)',
      'linear-gradient(135deg, #f97316, #c2410c)',
      'linear-gradient(135deg, #a855f7, #7e22ce)',
      'linear-gradient(135deg, #10b981, #047857)'
    ];
    const randomBg = avatarBgColors[newWorkerId % avatarBgColors.length];

    const servicesList = servicesOffered.split(',').map(s => s.trim()).filter(s => s.length > 0);
    const servicesObjects = servicesList.map((s, idx) => ({
      name: s,
      desc: `Professional custom ${category} service: ${s}.`,
      price: parseInt(visitFee) + (idx * 200)
    }));

    const newWorker = {
      id: newWorkerId,
      name: `${fullName} & Co`,
      owner: fullName,
      role: `Senior ${CATEGORIES.find(c => c.id === category)?.name || 'Technician'}`,
      category: category,
      rating: 5.0, // Brand new worker rating starts clean!
      jobs: 0,
      price: parseInt(visitFee),
      area: area || `${city} Main Sector`,
      city: city,
      experience: parseInt(experience),
      responseTime: 'Instant',
      availableNow: true,
      emergency: emergencyAvailable,
      avatarLetter: fullName.charAt(0).toUpperCase(),
      avatarBg: randomBg,
      skills: servicesList.slice(0, 4),
      verified: true, // Auto-verified for dashboard demonstration purposes
      shortDesc: bio || `Dedicated local specialist in residential and commercial ${category} solutions.`,
      longBio: `Assalam-o-Alaikum! I am ${fullName}, a vetted technician on FixKar. ${bio || `I have over ${experience} years of hands-on experience in residential repairs.`} I aim to provide tidy, safe, and transparent services.`,
      services: servicesObjects.length > 0 ? servicesObjects : [
        { name: 'Standard Inspection & Diagnostics', desc: 'Troubleshooting electrical or plumbing fault line issues.', price: parseInt(visitFee) }
      ],
      portfolio: [
        { title: 'Standard Service Kit Setup', category: 'General', color: '#6366f1' }
      ],
      reviews: []
    };

    // Update database and login context
    setRegisteredWorkers([newWorker, ...registeredWorkers]);
    setDashboardWorkerId(newWorkerId);
    
    alert(`Mubarak! You are registered. Transitioning directly to your Worker Dashboard under ${fullName}.`);
    
    // Redirect to worker dashboard
    setView('worker-dashboard');
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section" style={{ padding: '80px 0' }}>
        <div className="container">
          <div className="hero-grid" style={{ gridTemplateColumns: '1.2fr 0.8fr' }}>
            <div className="hero-content">
              <span className="hero-tag">
                <Sparkles size={14} style={{ color: 'var(--color-primary-light)' }} />
                Empowering Local Skilled Labor In Pakistan
              </span>
              <h1 className="hero-title" style={{ fontSize: 44 }}>
                Become a verified <span>FixKar Service Partner</span>. Earn more with respect.
              </h1>
              <p className="hero-description" style={{ fontSize: 16 }}>
                Build a professional digital profile, get discovered by premium customers, and secure steady jobs in your city. Say goodbye to unpredictable referrals.
              </p>
              
              <div style={{ display: 'flex', gap: 16, marginTop: 24 }}>
                <a href="#apply-form" className="btn btn-primary btn-lg">Apply As Service Partner</a>
                <a href="#why-join" className="btn btn-secondary btn-lg">Learn How It Works</a>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div className="onboard-form-card" style={{ padding: 24, textAlign: 'left', border: '1px solid var(--color-primary-light)', backgroundColor: 'var(--color-primary-bg)', boxShadow: 'var(--shadow-premium)' }}>
                <div style={{ display: 'flex', gap: 10, color: 'var(--color-primary-light)', marginBottom: 12 }}>
                  <Award size={24} />
                  <h4 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Vetted Safety Promise</h4>
                </div>
                <p style={{ fontSize: 13, color: 'var(--color-text-body)', lineHeight: 1.5, margin: 0 }}>
                  FixKar is Pakistan's trust-first marketplace. We ensure all workers carry verifiable profiles. Customers pay premium visit tariffs because they trust our physical screening, security vetting, and standardized rates.
                </p>
                <div style={{ borderTop: '1px dashed var(--color-border)', marginTop: 16, paddingTop: 16, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 12 }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <Check size={14} style={{ color: 'var(--color-accent-green)' }} />
                    <span>Free Professional Training & Vests</span>
                  </div>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <Check size={14} style={{ color: 'var(--color-accent-green)' }} />
                    <span>No Commission on first 10 bookings</span>
                  </div>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <Check size={14} style={{ color: 'var(--color-accent-green)' }} />
                    <span>Instant payouts via Easypaisa or Cash</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Join Section */}
      <section className="section-spacing" id="why-join" style={{ backgroundColor: 'var(--color-bg-white)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Partner Benefits</span>
            <h2 className="section-title">Why skilled professionals choose FixKar</h2>
            <p className="section-description">
              We help local plumbers, electricians, and AC technicians transition from informal, low-paying daily labor to respected, certified business owners.
            </p>
          </div>

          <div className="category-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
            <div className="why-card" style={{ padding: 24, border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
              <div className="why-icon-box" style={{ backgroundColor: 'var(--color-primary-bg)', color: 'var(--color-primary-light)', marginBottom: 16 }}><Coins size={20} /></div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>Secure Higher Income</h3>
              <p style={{ fontSize: 13, color: 'var(--color-text-muted)', margin: 0, lineHeight: 1.5 }}>
                FixKar sets standard, higher inspection tariffs. Keep up to 90% of your earnings. Take jobs near you to save fuel and time.
              </p>
            </div>
            
            <div className="why-card" style={{ padding: 24, border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
              <div className="why-icon-box" style={{ backgroundColor: 'var(--color-accent-green-light)', color: 'var(--color-accent-green)', marginBottom: 16 }}><Users size={20} /></div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>Build a Professional Identity</h3>
              <p style={{ fontSize: 13, color: 'var(--color-text-muted)', margin: 0, lineHeight: 1.5 }}>
                Get an online profile with your owner name, photo, work history, and client reviews. Be respected as a certified technician.
              </p>
            </div>
            
            <div className="why-card" style={{ padding: 24, border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
              <div className="why-icon-box" style={{ backgroundColor: '#fff7ed', color: '#ea580c', marginBottom: 16 }}><Clock size={20} /></div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>Vetted Job Dispatches</h3>
              <p style={{ fontSize: 13, color: 'var(--color-text-muted)', margin: 0, lineHeight: 1.5 }}>
                Get direct bookings with detailed descriptions of customer faults. No more haggling with clients on the street.
              </p>
            </div>

            <div className="why-card" style={{ padding: 24, border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
              <div className="why-icon-box" style={{ backgroundColor: '#fff1f2', color: 'var(--color-urgent-red)', marginBottom: 16 }}><Shield size={20} /></div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>Community Vetting & Trust</h3>
              <p style={{ fontSize: 13, color: 'var(--color-text-muted)', margin: 0, lineHeight: 1.5 }}>
                We stand with our partners. We verify client addresses and blacklist abusive users to guarantee your safety on-site.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Verification Explanation */}
      <section className="section-spacing" style={{ backgroundColor: 'var(--color-bg-base)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Vetting Workflow</span>
            <h2 className="section-title">How worker verification works</h2>
            <p className="section-description">
              We require a clean background to maintain platform safety. The registration process has 4 steps.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, textAlign: 'left' }}>
            <div style={{ backgroundColor: 'var(--color-bg-white)', padding: 20, borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--color-primary-light)', marginBottom: 8 }}>01</div>
              <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Submit Form</h4>
              <p style={{ fontSize: 12, color: 'var(--color-text-muted)', margin: 0, lineHeight: 1.4 }}>Fill your contact, skills, and CNIC details below to schedule an interview.</p>
            </div>
            <div style={{ backgroundColor: 'var(--color-bg-white)', padding: 20, borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--color-primary-light)', marginBottom: 8 }}>02</div>
              <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>CNIC Verification</h4>
              <p style={{ fontSize: 12, color: 'var(--color-text-muted)', margin: 0, lineHeight: 1.4 }}>We verify identity details via NADRA records to confirm background clearance.</p>
            </div>
            <div style={{ backgroundColor: 'var(--color-bg-white)', padding: 20, borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--color-primary-light)', marginBottom: 8 }}>03</div>
              <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Physical Check</h4>
              <p style={{ fontSize: 12, color: 'var(--color-text-muted)', margin: 0, lineHeight: 1.4 }}>Attend a 30-minute skills review at our local city hub. Receive your official kit.</p>
            </div>
            <div style={{ backgroundColor: 'var(--color-bg-white)', padding: 20, borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--color-primary-light)', marginBottom: 8 }}>04</div>
              <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Profile Online</h4>
              <p style={{ fontSize: 12, color: 'var(--color-text-muted)', margin: 0, lineHeight: 1.4 }}>Your verification badge turns green and you start receiving live bookings nearby.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Onboarding Form */}
      <section className="section-spacing" id="apply-form" style={{ backgroundColor: 'var(--color-bg-white)' }}>
        <div className="container" style={{ maxWidth: 800 }}>
          <div className="checkout-main-card" style={{ padding: 40 }}>
            
            <div style={{ textAlign: 'center', marginBottom: 32 }}>
              <h2 style={{ fontSize: 28, margin: '0 0 8px 0' }}>Apply as Service Partner</h2>
              <p style={{ color: 'var(--color-text-muted)', margin: 0, fontSize: 14 }}>
                Enter your details to create your profile and schedule screening. Fields marked * are mandatory.
              </p>
            </div>

            <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
              
              {/* SECTION 1: Personal Details */}
              <div className="form-section-headline">1. Personal Profile / ذاتی معلومات</div>
              <div className="checkout-form-grid" style={{ marginBottom: 16 }}>
                <div className="form-group">
                  <label className="form-label">Full Name / پورا نام *</label>
                  <input 
                    type="text" className="form-input" placeholder="e.g. Muhammad Ali" 
                    value={fullName} onChange={(e) => setFullName(e.target.value)} required 
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Mobile Phone / موبائل نمبر *</label>
                  <input 
                    type="tel" className="form-input" placeholder="e.g. 03008493012" 
                    value={phone} onChange={(e) => setPhone(e.target.value)} required 
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address (Optional)</label>
                  <input 
                    type="email" className="form-input" placeholder="e.g. ali.works@gmail.com" 
                    value={email} onChange={(e) => setEmail(e.target.value)} 
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">CNIC / ID Card Number *</label>
                  <input 
                    type="text" className="form-input" placeholder="e.g. 37405-1234567-1" 
                    value={cnic} onChange={(e) => setCnic(e.target.value)} required 
                  />
                </div>
              </div>

              <div className="checkout-form-grid" style={{ marginBottom: 24 }}>
                <div className="form-group">
                  <label className="form-label">Primary Service City *</label>
                  <select className="ai-dropdown" value={city} onChange={(e) => setCity(e.target.value)}>
                    <option value="Islamabad">Islamabad</option>
                    <option value="Rawalpindi">Rawalpindi</option>
                    <option value="Lahore">Lahore</option>
                    <option value="Abbottabad">Abbottabad</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Specific Coverage Area *</label>
                  <input 
                    type="text" className="form-input" placeholder="e.g. G-9, Gulberg, Saddar, Mandian" 
                    value={area} onChange={(e) => setArea(e.target.value)} required 
                  />
                </div>
              </div>

              {/* SECTION 2: Skills & Experience */}
              <div className="form-section-headline">2. Profession & Pricing / مہارت اور فیس</div>
              <div className="checkout-form-grid" style={{ marginBottom: 16 }}>
                <div className="form-group">
                  <label className="form-label">Primary Service Category *</label>
                  <select className="ai-dropdown" value={category} onChange={(e) => setCategory(e.target.value)}>
                    {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Years of Experience *</label>
                  <select className="ai-dropdown" value={experience} onChange={(e) => setExperience(e.target.value)}>
                    <option value="1">1-2 Years</option>
                    <option value="3">3-4 Years</option>
                    <option value="5">5-7 Years</option>
                    <option value="8">8-10 Years</option>
                    <option value="10">10+ Years</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Inspection Visit Fee (PKR) *</label>
                  <input 
                    type="number" className="form-input" min="300" max="2500" step="50"
                    value={visitFee} onChange={(e) => setVisitFee(e.target.value)} required 
                  />
                </div>
                <div className="form-group" style={{ display: 'flex', alignItems: 'center', marginTop: 32 }}>
                  <label className="checkbox-label" style={{ fontWeight: 600 }}>
                    <input 
                      type="checkbox" checked={emergencyAvailable} 
                      onChange={(e) => setEmergencyAvailable(e.target.checked)} 
                    />
                    <span>Active Emergency Squad responder (+Rs. 200 fee)</span>
                  </label>
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: 24 }}>
                <label className="form-label">Specific Services Offered (Comma separated) *</label>
                <input 
                  type="text" className="form-input" 
                  value={servicesOffered} onChange={(e) => setServicesOffered(e.target.value)} required 
                />
                <span style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 4, display: 'block' }}>
                  Write standard jobs you can do, separated by commas (e.g. DB Box repair, Switchboard installation, Fan installation).
                </span>
              </div>

              {/* SECTION 3: Bio & Availability */}
              <div className="form-section-headline">3. Profile Bio & Availability / تعارف اور وقت</div>
              <div className="form-group" style={{ marginBottom: 16 }}>
                <label className="form-label">Professional Bio / تعارف (Short bio for clients)</label>
                <textarea 
                  className="form-input" style={{ height: 90, padding: 12, resize: 'none' }}
                  placeholder="e.g. Assalam-o-Alaikum! I have spent 5 years resolving electrical short circuits and wiring issues. I focus on quality work and transparent pricing..."
                  value={bio} onChange={(e) => setBio(e.target.value)}
                />
              </div>

              <div className="checkout-form-grid" style={{ marginBottom: 24 }}>
                <div className="form-group">
                  <label className="form-label">Availability Schedule *</label>
                  <input 
                    type="text" className="form-input" 
                    value={availability} onChange={(e) => setAvailability(e.target.value)} required 
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Default Support Language</label>
                  <select className="ai-dropdown">
                    <option value="urdu">Urdu / اردو</option>
                    <option value="punjabi">Punjabi / پنجابی</option>
                    <option value="pushto">Pushto / پښتو</option>
                    <option value="english">English</option>
                  </select>
                </div>
              </div>

              {/* SECTION 4: Uploads */}
              <div className="form-section-headline">4. Credentials Upload / شناختی کارڈ اور پورٹ فولیو</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 32 }}>
                <div className="mock-upload-zone" onClick={() => setCnicUploaded(true)}>
                  <Upload size={22} style={{ color: cnicUploaded ? 'var(--color-accent-green)' : 'var(--color-text-muted)' }} />
                  <div>
                    <span className="mock-upload-title">{cnicUploaded ? 'CNIC Scan Uploaded' : 'Upload CNIC Front & Back'}</span>
                    <span className="mock-upload-desc">{cnicUploaded ? 'Verification file ready' : 'PDF or JPEG format, Max 5MB'}</span>
                  </div>
                  {cnicUploaded && <span className="badge badge-verified" style={{ fontSize: 9, padding: '1px 6px' }}>Uploaded</span>}
                </div>
                
                <div className="mock-upload-zone" onClick={() => setPortfolioUploaded(true)}>
                  <Upload size={22} style={{ color: portfolioUploaded ? 'var(--color-accent-green)' : 'var(--color-text-muted)' }} />
                  <div>
                    <span className="mock-upload-title">{portfolioUploaded ? 'Work Photos Uploaded' : 'Upload Past Work Photos'}</span>
                    <span className="mock-upload-desc">{portfolioUploaded ? '3 images processed' : 'Optional. Show your neat cabling/fixtures'}</span>
                  </div>
                  {portfolioUploaded && <span className="badge badge-verified" style={{ fontSize: 9, padding: '1px 6px' }}>Uploaded</span>}
                </div>
              </div>

              {/* Safety/Legal Checkbox */}
              <div style={{ backgroundColor: 'var(--color-bg-base)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', padding: 16, marginBottom: 32 }}>
                <label className="checkbox-label" style={{ fontSize: 13, alignItems: 'flex-start' }} required>
                  <input type="checkbox" defaultChecked required style={{ marginTop: 4 }} />
                  <span style={{ lineHeight: 1.4, color: 'var(--color-text-body)' }}>
                    I hereby certify that my CNIC details are authentic, I carry zero criminal records, and I pledge to adhere to the <strong>FixKar Code of Conduct</strong> (honoring upfront pricing, maintaining safety guidelines, and presenting ID card on request).
                  </span>
                </label>
              </div>

              {/* Submit Action */}
              <button type="submit" className="btn btn-lg btn-primary" style={{ width: '100%' }}>
                Submit Application & Log In
                <ArrowRight size={18} />
              </button>

            </form>
          </div>
        </div>
      </section>

      {/* Dignity/Dutiful Section */}
      <section className="section-spacing" style={{ backgroundColor: 'var(--color-bg-base)', borderTop: '1px solid var(--color-border)' }}>
        <div className="container">
          <div className="partner-grid" style={{ gridTemplateColumns: '0.8fr 1.2fr', alignItems: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div style={{ width: 120, height: 120, borderRadius: '50%', backgroundColor: 'var(--color-primary-bg)', color: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <BookOpen size={48} />
              </div>
            </div>
            
            <div style={{ textAlign: 'left' }}>
              <h3 style={{ fontSize: 22, fontWeight: 800, color: 'var(--color-text-title)', marginBottom: 12 }}>
                A Commitment to Dignity, Quality, and Growth
              </h3>
              <p style={{ fontSize: 14, color: 'var(--color-text-body)', lineHeight: 1.6, margin: 0 }}>
                In Pakistan, local skilled workers have traditionally operated in an informal setup, relying on daily street presence or contractor referrals that take heavy commissions. FixKar changes this dynamic. We provide you with respect, regular customers, direct contact, and the tools to grow from an independent laborer into a high-rated, trusted home service business owner.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
