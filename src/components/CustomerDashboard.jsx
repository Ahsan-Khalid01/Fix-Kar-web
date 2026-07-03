import React, { useState } from 'react';
import {
  Calendar, Check, Clock, DollarSign,
  MapPin, Phone, Shield, Star, Wrench,
  AlertTriangle, ArrowRight, User, Settings,
  ChevronRight, Heart, HeartOff, UserCheck, Sparkles
} from 'lucide-react';

export default function CustomerDashboard({
  setView,
  navigateToView,
  customerBookings,
  setCustomerBookings,
  savedWorkers,
  setSavedWorkers,
  workersDb,
  setEmergencyOpen,
  setBookingId,
  setBookingWorker,
  setBookingService,
  setBookingServicePrice,
  setBookingDate,
  setBookingTime,
  setBookingAddress,
  setBookingCity,
  setBookingPhone,
  setBookingNotes,
  setBookingEmergency,
  setBookingPaymentMethod,
  setBookingStatus,
  bookingName,
  setBookingName
}) {
  const [profileName, setProfileName] = useState(bookingName || 'Ahsan Khan');
  const [profilePhone, setProfilePhone] = useState('0300-1234567');
  const [profileEmail, setProfileEmail] = useState('ahsan.khan@gmail.com');
  const [profileAddress, setProfileAddress] = useState('House 4, Street 12, Sector G-9/2');
  const [profileCity, setProfileCity] = useState('Islamabad');
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  // Stats derivation
  const upcomingBookings = customerBookings.filter(b => b.status !== 'completed');
  const completedBookings = customerBookings.filter(b => b.status === 'completed');

  const handleTrackBooking = (booking) => {
    // Set all tracking states in parent App
    setBookingId(booking.id);
    const workerObj = workersDb.find(w => w.id === booking.workerId) || workersDb[0];
    setBookingWorker(workerObj);
    setBookingService(booking.service);
    setBookingServicePrice(booking.price);
    setBookingDate(booking.date);
    setBookingTime(booking.timeSlot);
    setBookingAddress(booking.address);
    setBookingCity(booking.city);
    setBookingPhone(booking.phone);
    setBookingNotes(booking.notes || '');
    setBookingEmergency(booking.status === 'requested' && booking.price > 1200);
    setBookingPaymentMethod(booking.paymentMethod || 'cash');
    setBookingStatus(booking.status);
    
    // Navigate to tracking
    setView('booking-tracking');
  };

  const handleRebook = (workerId) => {
    navigateToView('profile', 'all', workerId);
  };

  const handleRemoveFavorite = (workerId, e) => {
    e.stopPropagation();
    setSavedWorkers(savedWorkers.filter(id => id !== workerId));
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setBookingName(profileName);
    setIsEditingProfile(false);
  };

  return (
    <section className="section-spacing" style={{ backgroundColor: 'var(--color-bg-base)', minHeight: 'calc(100vh - 80px)' }}>
      <div className="container">
        
        {/* Welcome Header */}
        <div style={{ textAlign: 'left', marginBottom: 32, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
          <div>
            <span className="section-subtitle">Customer Portal</span>
            <h1 style={{ fontSize: 32, margin: 0 }}>Assalam-o-Alaikum, {profileName}!</h1>
            <p style={{ color: 'var(--color-text-muted)', margin: '4px 0 0 0' }}>
              Manage your active service bookings, track dispatches, and hire saved local partners.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={() => setEmergencyOpen(true)} className="btn btn-sm btn-urgent">
              <AlertTriangle size={14} /> Emergency Squad
            </button>
            <button onClick={() => navigateToView('listing', 'all')} className="btn btn-sm btn-primary">
              Find a Worker
            </button>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="dashboard-metrics-grid">
          <div className="dashboard-metric-card">
            <div className="dashboard-metric-icon" style={{ backgroundColor: 'var(--color-primary-bg)', color: 'var(--color-primary-light)' }}>
              <Calendar size={22} />
            </div>
            <div className="dashboard-metric-details">
              <span className="dashboard-metric-value">{upcomingBookings.length}</span>
              <span className="dashboard-metric-label">Active Bookings</span>
            </div>
          </div>

          <div className="dashboard-metric-card">
            <div className="dashboard-metric-icon" style={{ backgroundColor: 'var(--color-accent-green-light)', color: 'var(--color-accent-green)' }}>
              <Wrench size={22} />
            </div>
            <div className="dashboard-metric-details">
              <span className="dashboard-metric-value">{completedBookings.length}</span>
              <span className="dashboard-metric-label">Completed Jobs</span>
            </div>
          </div>

          <div className="dashboard-metric-card">
            <div className="dashboard-metric-icon" style={{ backgroundColor: '#fff7ed', color: '#ea580c' }}>
              <Heart size={22} fill="#ea580c" style={{ color: '#ea580c' }} />
            </div>
            <div className="dashboard-metric-details">
              <span className="dashboard-metric-value">{savedWorkers.length}</span>
              <span className="dashboard-metric-label">Saved Favorites</span>
            </div>
          </div>

          <div className="dashboard-metric-card">
            <div className="dashboard-metric-icon" style={{ backgroundColor: '#fff1f2', color: 'var(--color-urgent-red)' }}>
              <Shield size={22} />
            </div>
            <div className="dashboard-metric-details">
              <span className="dashboard-metric-value">100%</span>
              <span className="dashboard-metric-label">Safety Rating</span>
            </div>
          </div>
        </div>

        {/* AI Diagnostics Callout Banner */}
        <div className="marketplace-ai-banner" style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          background: 'linear-gradient(135deg, var(--color-primary-bg) 0%, rgba(37,99,235,0.03) 100%)',
          border: '1px solid rgba(37, 99, 235, 0.15)',
          borderRadius: 'var(--radius-md)',
          padding: '20px 24px',
          margin: '24px 0 32px 0',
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
              <Sparkles size={20} style={{ color: 'var(--color-primary-light)' }} />
            </div>
            <div>
              <h4 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 4px 0', color: 'var(--color-text-title)' }}>Troubleshooting a Home Fault?</h4>
              <p style={{ fontSize: 13, color: 'var(--color-text-muted)', margin: 0 }}>
                Describe symptoms in plain words. Our AI diagnostics assistant will help detect the cause, estimate parts costs, check security warnings, and match local specialists instantly.
              </p>
            </div>
          </div>
          <button 
            onClick={() => navigateToView('ai-diagnosis')} 
            className="btn btn-sm btn-primary"
            style={{ flexShrink: 0 }}
          >
            Run AI Diagnosis
            <ArrowRight size={14} />
          </button>
        </div>

        {/* Quick Actions Shortcuts */}
        <div style={{ textAlign: 'left', marginBottom: 12 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)', letterSpacing: '0.05em' }}>
            Quick Service Request Shortcuts
          </h3>
        </div>
        <div className="action-shortcuts-grid">
          <div className="action-shortcut-card" onClick={() => navigateToView('listing', 'electrician')}>
            <div className="action-shortcut-icon" style={{ backgroundColor: '#fef3c7', color: '#d97706' }}>
              <Wrench size={18} />
            </div>
            <span className="action-shortcut-label">Electrician</span>
          </div>
          <div className="action-shortcut-card" onClick={() => navigateToView('listing', 'plumber')}>
            <div className="action-shortcut-icon" style={{ backgroundColor: '#dbeafe', color: '#1d4ed8' }}>
              <Wrench size={18} />
            </div>
            <span className="action-shortcut-label">Plumber</span>
          </div>
          <div className="action-shortcut-card" onClick={() => navigateToView('listing', 'ac')}>
            <div className="action-shortcut-icon" style={{ backgroundColor: '#e0f2fe', color: '#0369a1' }}>
              <Wrench size={18} />
            </div>
            <span className="action-shortcut-label">AC Tech</span>
          </div>
          <div className="action-shortcut-card" onClick={() => navigateToView('listing', 'carpenter')}>
            <div className="action-shortcut-icon" style={{ backgroundColor: '#ffedd5', color: '#c2410c' }}>
              <Wrench size={18} />
            </div>
            <span className="action-shortcut-label">Carpenter</span>
          </div>
          <div className="action-shortcut-card" onClick={() => navigateToView('listing', 'painter')}>
            <div className="action-shortcut-icon" style={{ backgroundColor: '#f3e8ff', color: '#7e22ce' }}>
              <Wrench size={18} />
            </div>
            <span className="action-shortcut-label">Painter</span>
          </div>
          <div className="action-shortcut-card" onClick={() => setEmergencyOpen(true)}>
            <div className="action-shortcut-icon" style={{ backgroundColor: '#fee2e2', color: 'var(--color-urgent-red)' }}>
              <AlertTriangle size={18} />
            </div>
            <span className="action-shortcut-label" style={{ color: 'var(--color-urgent-red)' }}>Emergency</span>
          </div>
        </div>

        {/* Dashboard Core Layout */}
        <div className="dashboard-layout-grid">
          
          {/* Left Column: Bookings & Saved Workers */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            
            {/* Active / Upcoming Bookings */}
            <div className="checkout-main-card">
              <h3 className="checkout-section-title">
                <Calendar size={18} /> Upcoming & Active Service Bookings
              </h3>
              {upcomingBookings.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {upcomingBookings.map(booking => {
                    return (
                      <div key={booking.id} style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'space-between', alignItems: 'center', padding: 20, backgroundColor: 'var(--color-bg-base)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', transition: 'var(--transition-normal)' }}>
                        <div style={{ textAlign: 'left' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                            <span style={{ fontSize: 13, fontFamily: 'monospace', fontWeight: 700, color: 'var(--color-text-muted)' }}>{booking.id}</span>
                            <span className="badge badge-primary" style={{ fontSize: 10, padding: '2px 8px' }}>
                              {booking.status === 'requested' && 'Awaiting Acceptance'}
                              {booking.status === 'accepted' && 'Confirmed'}
                              {booking.status === 'on_the_way' && 'En Route'}
                              {booking.status === 'in_progress' && 'In Progress'}
                            </span>
                          </div>
                          <h4 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 4px 0', color: 'var(--color-text-title)' }}>{booking.service}</h4>
                          <div style={{ fontSize: 13, color: 'var(--color-text-body)', display: 'flex', flexWrap: 'wrap', gap: '8px 16px', marginTop: 8 }}>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><User size={13} style={{ color: 'var(--color-text-muted)' }} />{booking.workerName}</span>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Clock size={13} style={{ color: 'var(--color-text-muted)' }} />{booking.date} &bull; {booking.timeSlot}</span>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><MapPin size={13} style={{ color: 'var(--color-text-muted)' }} />{booking.city}</span>
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginLeft: 'auto' }}>
                          <div style={{ textAlign: 'right', marginRight: 8 }}>
                            <span style={{ fontSize: 11, color: 'var(--color-text-muted)', display: 'block' }}>Visit Fee</span>
                            <strong style={{ fontSize: 15, color: 'var(--color-text-title)' }}>Rs. {booking.price}</strong>
                          </div>
                          <button onClick={() => handleTrackBooking(booking)} className="btn btn-sm btn-primary">
                            Track Dispatch
                            <ChevronRight size={14} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '30px 10px', backgroundColor: 'var(--color-bg-base)', border: '1px dashed var(--color-border)', borderRadius: 'var(--radius-sm)' }}>
                  <Calendar size={32} style={{ color: 'var(--color-text-muted)', marginBottom: 8 }} />
                  <p style={{ fontSize: 14, color: 'var(--color-text-muted)', margin: 0 }}>No active upcoming bookings.</p>
                  <button onClick={() => navigateToView('listing', 'all')} className="btn btn-sm btn-secondary" style={{ marginTop: 12 }}>Book a Service Now</button>
                </div>
              )}
            </div>

            {/* Past Booking History */}
            <div className="checkout-main-card">
              <h3 className="checkout-section-title">
                <Clock size={18} /> Recent Service History
              </h3>
              {completedBookings.length > 0 ? (
                <div className="earnings-table-container">
                  <table className="earnings-table">
                    <thead>
                      <tr>
                        <th>Booking Details</th>
                        <th>Technician</th>
                        <th>Date & Time</th>
                        <th>Billing / Status</th>
                        <th>Feedback</th>
                      </tr>
                    </thead>
                    <tbody>
                      {completedBookings.map(booking => (
                        <tr key={booking.id}>
                          <td>
                            <div style={{ textAlign: 'left' }}>
                              <span style={{ fontSize: 11, fontFamily: 'monospace', fontWeight: 700, color: 'var(--color-text-muted)' }}>{booking.id}</span>
                              <strong style={{ display: 'block', fontSize: 14, color: 'var(--color-text-title)', marginTop: 2 }}>{booking.service}</strong>
                            </div>
                          </td>
                          <td>
                            <div style={{ textAlign: 'left' }}>
                              <span style={{ fontWeight: 600, display: 'block' }}>{booking.workerName}</span>
                              <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Vetted Partner</span>
                            </div>
                          </td>
                          <td>
                            <div style={{ textAlign: 'left' }}>
                              <span>{booking.date}</span>
                              <span style={{ fontSize: 12, color: 'var(--color-text-muted)', display: 'block' }}>{booking.timeSlot}</span>
                            </div>
                          </td>
                          <td>
                            <div style={{ textAlign: 'left' }}>
                              <strong style={{ color: 'var(--color-text-title)' }}>Rs. {booking.price}</strong>
                              <span className="badge badge-verified" style={{ fontSize: 9, padding: '1px 6px', display: 'block', width: 'fit-content', marginTop: 4 }}>Paid</span>
                            </div>
                          </td>
                          <td>
                            {booking.rating ? (
                              <div style={{ display: 'flex', alignItems: 'center', gap: 2, color: 'var(--color-rating-yellow)', fontSize: 13 }}>
                                <Star size={14} fill="currentColor" />
                                <strong>{booking.rating} / 5</strong>
                              </div>
                            ) : (
                              <button 
                                onClick={() => handleTrackBooking(booking)}
                                className="btn btn-sm btn-secondary" 
                                style={{ padding: '4px 8px', fontSize: 12 }}
                              >
                                Leave Review
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '30px 10px', backgroundColor: 'var(--color-bg-base)', border: '1px dashed var(--color-border)', borderRadius: 'var(--radius-sm)' }}>
                  <p style={{ fontSize: 14, color: 'var(--color-text-muted)', margin: 0 }}>No past booking records.</p>
                </div>
              )}
            </div>

            {/* Saved Workers / Favorites */}
            <div className="checkout-main-card">
              <h3 className="checkout-section-title">
                <Heart size={18} fill="currentColor" style={{ color: 'var(--color-urgent-red)', stroke: 'var(--color-urgent-red)' }} /> Saved Local Professionals
              </h3>
              {savedWorkers.length > 0 ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
                  {savedWorkers.map(id => {
                    const worker = workersDb.find(w => w.id === id);
                    if (!worker) return null;
                    return (
                      <div key={worker.id} className="category-card" style={{ height: 'auto', padding: 20, cursor: 'pointer' }} onClick={() => handleRebook(worker.id)}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                          <div className="checkout-worker-avatar" style={{ background: worker.avatarBg, width: 44, height: 44, fontSize: 16 }}>
                            {worker.avatarLetter}
                          </div>
                          <button onClick={(e) => handleRemoveFavorite(worker.id, e)} style={{ color: 'var(--color-text-muted)', padding: 4 }} title="Remove favorite">
                            <HeartOff size={16} />
                          </button>
                        </div>
                        <div style={{ textAlign: 'left' }}>
                          <h4 style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-text-title)', margin: '0 0 2px 0' }}>{worker.name}</h4>
                          <span style={{ fontSize: 12, color: 'var(--color-primary-light)', fontWeight: 600, display: 'block', marginBottom: 6 }}>{worker.role}</span>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--color-text-muted)' }}>
                            <Star size={12} fill="currentColor" style={{ color: 'var(--color-rating-yellow)' }} />
                            <strong>{worker.rating}</strong>
                            <span>({worker.jobs} jobs)</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--color-text-muted)', marginTop: 4 }}>
                            <MapPin size={12} />
                            <span>{worker.area}</span>
                          </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--color-border)', paddingTop: 12, marginTop: 12 }}>
                          <div style={{ textAlign: 'left' }}>
                            <span style={{ fontSize: 10, color: 'var(--color-text-muted)', display: 'block' }}>Fee</span>
                            <span style={{ fontWeight: 700, fontSize: 13, color: 'var(--color-text-title)' }}>Rs. {worker.price}</span>
                          </div>
                          <span style={{ color: 'var(--color-primary-light)', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 2 }}>
                            Book Again <ArrowRight size={12} />
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '30px 10px', backgroundColor: 'var(--color-bg-base)', border: '1px dashed var(--color-border)', borderRadius: 'var(--radius-sm)' }}>
                  <p style={{ fontSize: 14, color: 'var(--color-text-muted)', margin: 0 }}>No favorited technicians saved.</p>
                </div>
              )}
            </div>

          </div>

          {/* Right Column: Profile Summary Sidebar */}
          <div>
            <div className="checkout-worker-card">
              <h3 className="checkout-section-title" style={{ borderBottom: 'none', paddingBottom: 0, marginBottom: 16 }}>
                <User size={18} /> Client Profile Context
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingBottom: 20, borderBottom: '1px solid var(--color-border)', marginBottom: 20 }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', backgroundColor: 'var(--color-primary-light)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 800, fontFamily: 'var(--font-title)', marginBottom: 12 }}>
                  {profileName.charAt(0)}
                </div>
                <h4 style={{ fontSize: 18, fontWeight: 800, margin: '0 0 2px 0', color: 'var(--color-text-title)' }}>{profileName}</h4>
                <span className="badge badge-verified" style={{ padding: '2px 8px', fontSize: 9 }}>
                  <UserCheck size={10} /> Verified Account
                </span>
              </div>

              {isEditingProfile ? (
                <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: 12, textAlign: 'left' }}>
                  <div className="form-group">
                    <label className="form-label" style={{ fontSize: 11 }}>Full Name</label>
                    <input type="text" className="form-input" style={{ padding: 8, fontSize: 13 }} value={profileName} onChange={(e) => setProfileName(e.target.value)} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label" style={{ fontSize: 11 }}>Phone Number</label>
                    <input type="tel" className="form-input" style={{ padding: 8, fontSize: 13 }} value={profilePhone} onChange={(e) => setProfilePhone(e.target.value)} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label" style={{ fontSize: 11 }}>Email Address</label>
                    <input type="email" className="form-input" style={{ padding: 8, fontSize: 13 }} value={profileEmail} onChange={(e) => setProfileEmail(e.target.value)} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label" style={{ fontSize: 11 }}>Default Address</label>
                    <input type="text" className="form-input" style={{ padding: 8, fontSize: 13 }} value={profileAddress} onChange={(e) => setProfileAddress(e.target.value)} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label" style={{ fontSize: 11 }}>City Area</label>
                    <select className="ai-dropdown" style={{ padding: 8, fontSize: 13 }} value={profileCity} onChange={(e) => setProfileCity(e.target.value)}>
                      <option value="Islamabad">Islamabad</option>
                      <option value="Rawalpindi">Rawalpindi</option>
                      <option value="Lahore">Lahore</option>
                      <option value="Abbottabad">Abbottabad</option>
                    </select>
                  </div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                    <button type="submit" className="btn btn-sm btn-primary" style={{ flex: 1 }}>Save Changes</button>
                    <button type="button" onClick={() => setIsEditingProfile(false)} className="btn btn-sm btn-secondary" style={{ flex: 1 }}>Cancel</button>
                  </div>
                </form>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14, fontSize: 13, color: 'var(--color-text-body)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', borderBottom: '1px dashed var(--color-border)', paddingBottom: 8 }}>
                    <span style={{ color: 'var(--color-text-muted)', textAlign: 'left' }}>Mobile:</span>
                    <strong style={{ marginLeft: 'auto' }}>{profilePhone}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', borderBottom: '1px dashed var(--color-border)', paddingBottom: 8 }}>
                    <span style={{ color: 'var(--color-text-muted)', textAlign: 'left' }}>Email:</span>
                    <strong style={{ marginLeft: 'auto' }}>{profileEmail}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', borderBottom: '1px dashed var(--color-border)', paddingBottom: 8 }}>
                    <span style={{ color: 'var(--color-text-muted)', textAlign: 'left' }}>City:</span>
                    <strong style={{ marginLeft: 'auto' }}>{profileCity}</strong>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', width: '100%', borderBottom: '1px dashed var(--color-border)', paddingBottom: 8 }}>
                    <span style={{ color: 'var(--color-text-muted)', marginBottom: 2 }}>Home Address:</span>
                    <strong style={{ textAlign: 'left', lineHeight: 1.4 }}>{profileAddress}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                    <span style={{ color: 'var(--color-text-muted)', textAlign: 'left' }}>Region Coverage:</span>
                    <strong style={{ marginLeft: 'auto' }}>G-9 Sector Hub</strong>
                  </div>

                  <button onClick={() => setIsEditingProfile(true)} className="btn btn-sm btn-secondary" style={{ width: '100%', marginTop: 8 }}>
                    <Settings size={14} /> Update Contact Info
                  </button>
                </div>
              )}
            </div>

            {/* Quick Safety Guideline Sidebar Card */}
            <div className="checkout-worker-card" style={{ marginTop: 24, backgroundColor: 'var(--color-primary-bg)', border: '1px solid rgba(37,99,235,0.1)' }}>
              <h4 style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-primary-light)', marginBottom: 8, textAlign: 'left', display: 'flex', alignItems: 'center', gap: 6 }}>
                <Shield size={16} /> FixKar Safety Protocols
              </h4>
              <p style={{ fontSize: 12, color: 'var(--color-text-body)', lineHeight: 1.5, margin: 0, textAlign: 'left' }}>
                All partners present a biometric CNIC card upon arrival. Verify their picture and details against the tracking code before allowing access to your residence. Rescheduling or cancellation is free.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
