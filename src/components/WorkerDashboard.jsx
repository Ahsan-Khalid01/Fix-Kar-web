import React, { useState } from 'react';
import {
  Shield, Check, Clock, DollarSign, Star, MapPin,
  AlertTriangle, Wrench, Calendar, ChevronRight, User,
  Plus, MessageSquare, Briefcase, Power, CheckCircle, ArrowRight
} from 'lucide-react';

export default function WorkerDashboard({
  setView,
  dashboardWorkerId,
  setDashboardWorkerId,
  isWorkerOnline,
  setIsWorkerOnline,
  customerBookings,
  setCustomerBookings,
  registeredWorkers,
  setRegisteredWorkers
}) {
  // Modal states for completing a job
  const [completeJobModalOpen, setCompleteJobModalOpen] = useState(false);
  const [activeCompletingBooking, setActiveCompletingBooking] = useState(null);
  const [laborCharge, setLaborCharge] = useState('1200');
  const [partsCharge, setPartsCharge] = useState('0');
  const [workerReviewText, setWorkerReviewText] = useState('Excellent client, clear scope, cooperative.');

  // Find active worker details
  const activeWorker = registeredWorkers.find(w => w.id === dashboardWorkerId) || registeredWorkers[0];

  // Derive booking states for this worker
  const myBookings = customerBookings.filter(b => b.workerId === activeWorker.id);
  const incomingRequests = myBookings.filter(b => b.status === 'requested');
  const activeJobs = myBookings.filter(b => ['accepted', 'on_the_way', 'in_progress'].includes(b.status));
  const completedJobs = myBookings.filter(b => b.status === 'completed');

  // Earnings calculations
  const visitFeeEarnings = completedJobs.reduce((acc, curr) => acc + curr.price, 0);
  // Calculate labor earnings (mocking for initial bookings that don't have labor charges, e.g. Rs. 1500 average)
  const laborEarnings = completedJobs.reduce((acc, curr) => acc + (curr.laborPrice || 1500), 0);
  const totalEarnings = visitFeeEarnings + laborEarnings;

  const handleStatusUpdate = (bookingId, nextStatus) => {
    const updated = customerBookings.map(b => {
      if (b.id === bookingId) {
        return { ...b, status: nextStatus };
      }
      return b;
    });
    setCustomerBookings(updated);
  };

  const handleOpenCompleteModal = (booking) => {
    setActiveCompletingBooking(booking);
    setCompleteJobModalOpen(true);
  };

  const handleCompleteJobSubmit = (e) => {
    e.preventDefault();
    if (!activeCompletingBooking) return;

    const laborVal = parseInt(laborCharge) || 0;
    const partsVal = parseInt(partsCharge) || 0;
    const finalBill = activeCompletingBooking.price + laborVal + partsVal;

    // Update the booking details in state
    const updated = customerBookings.map(b => {
      if (b.id === activeCompletingBooking.id) {
        return {
          ...b,
          status: 'completed',
          laborPrice: laborVal,
          partsPrice: partsVal,
          totalPrice: finalBill,
          rating: 5.0, // Pre-assign a 5-star review from the simulated client
          review: `Simulated Client: ${workerReviewText || 'Smooth service. Work is completed successfully.'}`
        };
      }
      return b;
    });

    setCustomerBookings(updated);
    
    // Add review to worker profile as well
    const updatedWorkers = registeredWorkers.map(w => {
      if (w.id === activeWorker.id) {
        const clientName = activeCompletingBooking.phone ? 'Muhammad Bilal' : 'Ahsan Khan';
        const newReview = {
          reviewerName: clientName,
          initial: clientName.charAt(0),
          rating: 5,
          date: 'Just now',
          location: activeCompletingBooking.city,
          service: activeCompletingBooking.service,
          text: workerReviewText || 'Smooth service. Work is completed successfully.'
        };
        return {
          ...w,
          jobs: w.jobs + 1,
          reviews: [newReview, ...(w.reviews || [])]
        };
      }
      return w;
    });
    setRegisteredWorkers(updatedWorkers);

    setCompleteJobModalOpen(false);
    setActiveCompletingBooking(null);
    alert(`Success! Job ${activeCompletingBooking.id} completed. Added Rs. ${laborVal} labor + Rs. ${activeCompletingBooking.price} visit fee to your earnings ledger.`);
  };

  const handleDeclineRequest = (bookingId) => {
    if (confirm("Are you sure you want to decline this service request? This client will be routed back to the dispatcher queue.")) {
      // Remove or reassign booking
      const updated = customerBookings.filter(b => b.id !== bookingId);
      setCustomerBookings(updated);
    }
  };

  return (
    <section className="section-spacing" style={{ backgroundColor: 'var(--color-bg-base)', minHeight: 'calc(100vh - 80px)' }}>
      <div className="container">
        
        {/* Dynamic Identity Switcher Banner (Hackathon evaluator cheat code!) */}
        <div style={{ backgroundColor: 'var(--color-primary-bg)', border: '1px solid rgba(37,99,235,0.15)', borderRadius: 'var(--radius-md)', padding: '12px 20px', marginBottom: 24, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, textAlign: 'left' }}>
            <span className="badge badge-primary" style={{ padding: '2px 8px', fontSize: 10 }}>Demo Control</span>
            <span style={{ fontSize: 13, color: 'var(--color-text-body)', fontWeight: 600 }}>Active Worker Identity Switcher:</span>
          </div>
          <div>
            <select 
              className="sort-select" 
              style={{ padding: '6px 12px', fontSize: 13, fontWeight: 700 }}
              value={dashboardWorkerId}
              onChange={(e) => setDashboardWorkerId(parseInt(e.target.value))}
            >
              {registeredWorkers.map(w => (
                <option key={w.id} value={w.id}>
                  {w.owner} ({w.role} - {w.city})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Worker Header Card */}
        <div className="checkout-main-card" style={{ padding: 24, marginBottom: 32 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, justifyContent: 'space-between', alignItems: 'center' }}>
            
            <div style={{ display: 'flex', gap: 16, alignItems: 'center', textAlign: 'left' }}>
              <div className="checkout-worker-avatar" style={{ background: activeWorker.avatarBg, width: 64, height: 64, fontSize: 24 }}>
                {activeWorker.avatarLetter}
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <h1 style={{ fontSize: 24, margin: 0, fontWeight: 800 }}>{activeWorker.owner}</h1>
                  {activeWorker.verified && (
                    <span className="badge badge-verified" style={{ padding: '2px 8px', fontSize: 9 }}>
                      <Shield size={10} style={{ strokeWidth: 3 }} /> CNIC Vetted
                    </span>
                  )}
                  <span className="badge badge-primary" style={{ padding: '2px 8px', fontSize: 9 }}>
                    Profile {activeWorker.jobs > 0 ? '100%' : '85%'} Complete
                  </span>
                </div>
                <span style={{ fontSize: 14, color: 'var(--color-primary-light)', fontWeight: 600, display: 'block', marginTop: 2 }}>
                  {activeWorker.role} &bull; {activeWorker.name}
                </span>
                <span style={{ fontSize: 12, color: 'var(--color-text-muted)', display: 'block', marginTop: 4 }}>
                  Coverage: <strong>{activeWorker.area}, {activeWorker.city}</strong>
                </span>
              </div>
            </div>

            {/* Toggle Availability Switch */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, backgroundColor: 'var(--color-bg-base)', border: '1px solid var(--color-border)', padding: '12px 18px', borderRadius: 'var(--radius-md)' }}>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: 11, color: 'var(--color-text-muted)', display: 'block', textTransform: 'uppercase', fontWeight: 700 }}>Dispatch Status</span>
                <strong style={{ fontSize: 14, color: isWorkerOnline ? 'var(--color-accent-green)' : 'var(--color-text-muted)' }}>
                  {isWorkerOnline ? 'Online (Accepting Jobs)' : 'Offline (On Break)'}
                </strong>
              </div>
              <button 
                onClick={() => setIsWorkerOnline(!isWorkerOnline)}
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  backgroundColor: isWorkerOnline ? 'var(--color-accent-green-light)' : '#fee2e2',
                  color: isWorkerOnline ? 'var(--color-accent-green)' : 'var(--color-urgent-red)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 'var(--shadow-sm)'
                }}
                title={isWorkerOnline ? "Go Offline" : "Go Online"}
              >
                <Power size={20} />
              </button>
            </div>

          </div>
        </div>

        {/* Worker Summary Widgets */}
        <div className="dashboard-metrics-grid" style={{ marginBottom: 32 }}>
          <div className="dashboard-metric-card">
            <div className="dashboard-metric-icon" style={{ backgroundColor: '#fff7ed', color: '#ea580c' }}>
              <Calendar size={22} />
            </div>
            <div className="dashboard-metric-details">
              <span className="dashboard-metric-value">{incomingRequests.length}</span>
              <span className="dashboard-metric-label">New Requests</span>
            </div>
          </div>

          <div className="dashboard-metric-card">
            <div className="dashboard-metric-icon" style={{ backgroundColor: 'var(--color-primary-bg)', color: 'var(--color-primary-light)' }}>
              <Clock size={22} />
            </div>
            <div className="dashboard-metric-details">
              <span className="dashboard-metric-value">{activeJobs.length}</span>
              <span className="dashboard-metric-label">Active Schedule</span>
            </div>
          </div>

          <div className="dashboard-metric-card">
            <div className="dashboard-metric-icon" style={{ backgroundColor: 'var(--color-accent-green-light)', color: 'var(--color-accent-green)' }}>
              <DollarSign size={22} />
            </div>
            <div className="dashboard-metric-details">
              <span className="dashboard-metric-value">Rs. {totalEarnings.toLocaleString()}</span>
              <span className="dashboard-metric-label">Total Earnings</span>
            </div>
          </div>

          <div className="dashboard-metric-card">
            <div className="dashboard-metric-icon" style={{ backgroundColor: '#fef3c7', color: 'var(--color-rating-yellow)' }}>
              <Star size={22} fill="currentColor" style={{ color: 'var(--color-rating-yellow)' }} />
            </div>
            <div className="dashboard-metric-details">
              <span className="dashboard-metric-value">{activeWorker.rating}</span>
              <span className="dashboard-metric-label">Rating ({activeWorker.reviews?.length || 0} reviews)</span>
            </div>
          </div>
        </div>

        {/* Main Split Grid */}
        <div className="dashboard-layout-grid">
          
          {/* Left Column: Requests, Schedule, and Ledger */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            
            {/* INCOMING JOB REQUESTS */}
            <div className="checkout-main-card">
              <h3 className="checkout-section-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <AlertTriangle size={18} style={{ color: incomingRequests.length > 0 ? '#ea580c' : 'var(--color-text-muted)' }} /> Incoming Job Broadcasts
                </span>
                <span className="badge badge-primary" style={{ textTransform: 'none', fontSize: 11 }}>
                  Nearby Sector Radius
                </span>
              </h3>
              
              {!isWorkerOnline ? (
                <div style={{ textAlign: 'center', padding: '30px 10px', backgroundColor: 'var(--color-bg-base)', borderRadius: 'var(--radius-sm)' }}>
                  <Power size={24} style={{ color: 'var(--color-text-muted)', marginBottom: 8 }} />
                  <p style={{ fontSize: 13, color: 'var(--color-text-muted)', margin: 0 }}>
                    You are currently <strong>Offline</strong>. Switch status to Online in header to listen for nearby broadcasts.
                  </p>
                </div>
              ) : incomingRequests.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {incomingRequests.map(req => (
                    <div key={req.id} style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'space-between', alignItems: 'center', padding: 20, backgroundColor: 'var(--color-bg-base)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
                      <div style={{ textAlign: 'left' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                          <span style={{ fontSize: 12, fontFamily: 'monospace', fontWeight: 700, color: 'var(--color-primary-light)' }}>{req.id}</span>
                          <span className={`badge ${req.price > 1000 ? 'badge-urgent' : 'badge-primary'}`} style={{ fontSize: 9, padding: '2px 6px' }}>
                            {req.price > 1000 ? 'High Scope' : 'Standard'}
                          </span>
                        </div>
                        <h4 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 6px 0', color: 'var(--color-text-title)' }}>{req.service}</h4>
                        <div style={{ fontSize: 13, color: 'var(--color-text-body)', display: 'flex', flexDirection: 'column', gap: 4 }}>
                          <span>Client: <strong>{req.phone ? 'Muhammad Bilal' : 'Ahsan Khan'}</strong></span>
                          <span>Address: <strong>{req.address}, {req.city}</strong></span>
                          <span>Scheduled Time: <strong>{req.date} @ {req.timeSlot}</strong></span>
                          {req.notes && <span style={{ fontStyle: 'italic', fontSize: 12, color: 'var(--color-text-muted)' }}>"Notes: {req.notes}"</span>}
                        </div>
                      </div>
                      
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end', marginLeft: 'auto' }}>
                        <div style={{ textAlign: 'right', marginBottom: 4 }}>
                          <span style={{ fontSize: 10, color: 'var(--color-text-muted)', display: 'block' }}>Upfront Visit Fee</span>
                          <strong style={{ fontSize: 16, color: 'var(--color-accent-green)' }}>Rs. {req.price}</strong>
                        </div>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <button 
                            onClick={() => handleStatusUpdate(req.id, 'accepted')} 
                            className="btn btn-sm btn-primary"
                          >
                            Accept Job
                          </button>
                          <button 
                            onClick={() => handleDeclineRequest(req.id)} 
                            className="btn btn-sm btn-secondary"
                            style={{ color: 'var(--color-urgent-red)' }}
                          >
                            Decline
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '40px 10px', backgroundColor: 'var(--color-bg-base)', border: '1px dashed var(--color-border)', borderRadius: 'var(--radius-sm)' }}>
                  <Wrench size={32} style={{ color: 'var(--color-text-muted)', marginBottom: 8 }} />
                  <p style={{ fontSize: 14, color: 'var(--color-text-muted)', margin: 0 }}>No new job broadcasts in your sector right now.</p>
                  <span style={{ fontSize: 11, color: 'var(--color-text-muted)', display: 'block', marginTop: 4 }}>
                    New requests submitted in the booking flow will appear here.
                  </span>
                </div>
              )}
            </div>

            {/* ACTIVE SCHEDULE */}
            <div className="checkout-main-card">
              <h3 className="checkout-section-title">
                <Clock size={18} /> Active Schedule & Dispatch Management
              </h3>
              
              {activeJobs.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {activeJobs.map(job => (
                    <div key={job.id} style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: 20, textAlign: 'left', backgroundColor: job.status === 'in_progress' ? 'var(--color-primary-bg)' : 'var(--color-bg-base)' }}>
                      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px dashed var(--color-border)', paddingBottom: 12, marginBottom: 12, gap: 12 }}>
                        <div>
                          <span style={{ fontSize: 11, fontFamily: 'monospace', fontWeight: 700, color: 'var(--color-text-muted)' }}>{job.id}</span>
                          <strong style={{ display: 'block', fontSize: 16, color: 'var(--color-text-title)', marginTop: 2 }}>{job.service}</strong>
                          <span style={{ fontSize: 12, color: 'var(--color-text-muted)', display: 'block', marginTop: 2 }}>
                            Scheduled: {job.date} @ {job.timeSlot}
                          </span>
                        </div>
                        <div>
                          <span className={`badge ${
                            job.status === 'in_progress' ? 'badge-verified' : 
                            job.status === 'on_the_way' ? 'badge-primary' : 'badge-primary'
                          }`} style={{ fontSize: 9 }}>
                            {job.status === 'accepted' && 'Awaiting Dispatch'}
                            {job.status === 'on_the_way' && 'Technician Traveling'}
                            {job.status === 'in_progress' && 'Active Repair Session'}
                          </span>
                        </div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, fontSize: 13, marginBottom: 16 }}>
                        <div>
                          <span style={{ color: 'var(--color-text-muted)', display: 'block' }}>Customer Contact</span>
                          <strong style={{ color: 'var(--color-text-title)' }}>{job.phone ? 'Muhammad Bilal' : 'Ahsan Khan'}</strong>
                          <span style={{ color: 'var(--color-text-muted)', display: 'block', fontSize: 11 }}>Cell: {job.phone || '0300-1234567'}</span>
                        </div>
                        <div>
                          <span style={{ color: 'var(--color-text-muted)', display: 'block' }}>Job Location Address</span>
                          <strong style={{ color: 'var(--color-text-title)' }}>{job.address}, {job.city}</strong>
                        </div>
                        <div>
                          <span style={{ color: 'var(--color-text-muted)', display: 'block' }}>Visitation Tariff</span>
                          <strong style={{ color: 'var(--color-accent-green)' }}>Rs. {job.price} (Visit Base)</strong>
                        </div>
                      </div>

                      {/* Simulation Stepper Actions */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, borderTop: '1px solid var(--color-border)', paddingTop: 12 }}>
                        {job.status === 'accepted' && (
                          <button 
                            onClick={() => handleStatusUpdate(job.id, 'on_the_way')}
                            className="btn btn-sm btn-primary"
                          >
                            Confirm Dispatch & Travel
                          </button>
                        )}
                        {job.status === 'on_the_way' && (
                          <button 
                            onClick={() => handleStatusUpdate(job.id, 'in_progress')}
                            className="btn btn-sm btn-primary"
                          >
                            Mark Arrived & Begin Repair
                          </button>
                        )}
                        {job.status === 'in_progress' && (
                          <button 
                            onClick={() => handleOpenCompleteModal(job)}
                            className="btn btn-sm btn-primary"
                            style={{ backgroundColor: 'var(--color-accent-green)' }}
                          >
                            <CheckCircle size={14} /> Close Job & Request Settlement
                          </button>
                        )}
                        
                        <button 
                          onClick={() => alert(`Opening navigation pipeline to ${job.address}...`)}
                          className="btn btn-sm btn-secondary"
                        >
                          Show Route Map
                        </button>
                        
                        <button 
                          onClick={() => alert(`Calling client at ${job.phone || '0300-1234567'}...`)}
                          className="btn btn-sm btn-secondary"
                        >
                          Call Client
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '30px 10px', backgroundColor: 'var(--color-bg-base)', border: '1px dashed var(--color-border)', borderRadius: 'var(--radius-sm)' }}>
                  <Calendar size={24} style={{ color: 'var(--color-text-muted)', marginBottom: 8 }} />
                  <p style={{ fontSize: 13, color: 'var(--color-text-muted)', margin: 0 }}>No active scheduled bookings.</p>
                </div>
              )}
            </div>

            {/* EARNINGS LEDGER */}
            <div className="checkout-main-card">
              <h3 className="checkout-section-title">
                <DollarSign size={18} /> Earnings Ledger & Payout Settlement History
              </h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 20 }}>
                <div style={{ backgroundColor: 'var(--color-bg-base)', padding: 16, borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', textAlign: 'left' }}>
                  <span style={{ fontSize: 11, color: 'var(--color-text-muted)', display: 'block', fontWeight: 700 }}>VISIT FEE REVENUE</span>
                  <strong style={{ fontSize: 18, color: 'var(--color-text-title)' }}>Rs. {visitFeeEarnings}</strong>
                </div>
                <div style={{ backgroundColor: 'var(--color-bg-base)', padding: 16, borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', textAlign: 'left' }}>
                  <span style={{ fontSize: 11, color: 'var(--color-text-muted)', display: 'block', fontWeight: 700 }}>LABOR & PARTS CHARGES</span>
                  <strong style={{ fontSize: 18, color: 'var(--color-text-title)' }}>Rs. {laborEarnings}</strong>
                </div>
                <div style={{ backgroundColor: 'var(--color-primary-bg)', padding: 16, borderRadius: 'var(--radius-sm)', border: '1px solid rgba(37,99,235,0.15)', textAlign: 'left' }}>
                  <span style={{ fontSize: 11, color: 'var(--color-primary-light)', display: 'block', fontWeight: 700 }}>COMMISSION (10% COMING SOON)</span>
                  <strong style={{ fontSize: 18, color: 'var(--color-primary-light)' }}>Rs. 0 (Promo Active)</strong>
                </div>
              </div>

              {completedJobs.length > 0 ? (
                <div className="earnings-table-container">
                  <table className="earnings-table">
                    <thead>
                      <tr>
                        <th>Job details</th>
                        <th>Location</th>
                        <th>Visit Fee</th>
                        <th>Labor Charge</th>
                        <th>Total Settlement</th>
                        <th>Date Closed</th>
                      </tr>
                    </thead>
                    <tbody>
                      {completedJobs.map(job => (
                        <tr key={job.id}>
                          <td>
                            <div style={{ textAlign: 'left' }}>
                              <span style={{ fontSize: 10, fontFamily: 'monospace', fontWeight: 700, color: 'var(--color-text-muted)' }}>{job.id}</span>
                              <strong style={{ display: 'block', fontSize: 13, color: 'var(--color-text-title)' }}>{job.service}</strong>
                            </div>
                          </td>
                          <td>{job.city}</td>
                          <td>Rs. {job.price}</td>
                          <td>Rs. {job.laborPrice || 1500}</td>
                          <td>
                            <strong style={{ color: 'var(--color-accent-green)' }}>Rs. {job.totalPrice || (job.price + (job.laborPrice || 1500))}</strong>
                          </td>
                          <td>{job.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '30px 10px', backgroundColor: 'var(--color-bg-base)', border: '1px dashed var(--color-border)', borderRadius: 'var(--radius-sm)' }}>
                  <p style={{ fontSize: 13, color: 'var(--color-text-muted)', margin: 0 }}>No completed paid jobs recorded in payout history.</p>
                </div>
              )}
            </div>

          </div>

          {/* Right Column: Settings, Profile Summary, and Reviews */}
          <div>
            
            {/* Quick Profile Panel */}
            <div className="checkout-worker-card">
              <h3 className="checkout-section-title" style={{ borderBottom: 'none', paddingBottom: 0, marginBottom: 16 }}>
                <Briefcase size={18} /> Quick Profile Actions
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <button 
                  onClick={() => navigateToView('profile', 'all', activeWorker.id)} 
                  className="btn btn-sm btn-secondary" 
                  style={{ justifyContent: 'flex-start', textAlign: 'left' }}
                >
                  <User size={14} /> View Public Digital Profile
                </button>
                <button 
                  onClick={() => alert(`Pricing configurations: Visit Fee is currently Rs. ${activeWorker.price}. Contact dispatcher to request updates.`)} 
                  className="btn btn-sm btn-secondary" 
                  style={{ justifyContent: 'flex-start', textAlign: 'left' }}
                >
                  <DollarSign size={14} /> Configure Pricing Rates
                </button>
                <button 
                  onClick={() => alert('Photo gallery upload details: Vetted workers upload project photos via customer dashboard app closures. This feature is in simulation mode.')} 
                  className="btn btn-sm btn-secondary" 
                  style={{ justifyContent: 'flex-start', textAlign: 'left' }}
                >
                  <Plus size={14} /> Upload Past Work Photos
                </button>
                <button 
                  onClick={() => alert(`Service details: You currently offer: ${activeWorker.skills?.join(', ')}. Contact support to edit.`)} 
                  className="btn btn-sm btn-secondary" 
                  style={{ justifyContent: 'flex-start', textAlign: 'left' }}
                >
                  <Wrench size={14} /> Edit Offered Skills list
                </button>
              </div>
            </div>

            {/* RECENT REVIEWS FEED */}
            <div className="checkout-worker-card" style={{ marginTop: 24 }}>
              <h3 className="checkout-section-title">
                <MessageSquare size={18} /> Customer Review Feed
              </h3>
              
              {activeWorker.reviews && activeWorker.reviews.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16, textAlign: 'left' }}>
                  {activeWorker.reviews.map((rev, idx) => (
                    <div key={idx} style={{ borderBottom: idx < activeWorker.reviews.length - 1 ? '1px dashed var(--color-border)' : 'none', paddingBottom: idx < activeWorker.reviews.length - 1 ? 16 : 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{ width: 28, height: 28, borderRadius: '50%', backgroundColor: 'var(--color-primary-bg)', color: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: 11 }}>
                            {rev.initial}
                          </div>
                          <div>
                            <strong style={{ fontSize: 13, color: 'var(--color-text-title)' }}>{rev.reviewerName}</strong>
                            <span style={{ fontSize: 11, color: 'var(--color-text-muted)', display: 'block' }}>{rev.location} &bull; {rev.service}</span>
                          </div>
                        </div>
                        
                        <div style={{ display: 'flex', alignItems: 'center', gap: 2, color: 'var(--color-rating-yellow)', fontSize: 12 }}>
                          <Star size={12} fill="currentColor" />
                          <strong>{rev.rating}</strong>
                        </div>
                      </div>
                      
                      <p style={{ fontSize: 12, color: 'var(--color-text-body)', lineHeight: 1.4, margin: '6px 0 0 0', fontStyle: 'italic' }}>
                        "{rev.text}"
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '20px 10px', color: 'var(--color-text-muted)', fontSize: 13 }}>
                  No customer reviews logged on this profile yet.
                </div>
              )}
            </div>

          </div>

        </div>

      </div>

      {/* JOB COMPLETION INVOICE POPUP MODAL */}
      {completeJobModalOpen && activeCompletingBooking && (
        <div className="mobile-nav-overlay open" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
          <div className="onboard-form-card" style={{ maxWidth: 460, textAlign: 'left' }} onClick={(e) => e.stopPropagation()}>
            <div className="mobile-nav-header" style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--color-accent-green)' }}>
                <CheckCircle size={22} />
                <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Invoice & Job Closure</h3>
              </div>
              <button onClick={() => setCompleteJobModalOpen(false)} style={{ padding: 4 }}>
                <Power size={18} style={{ transform: 'rotate(45deg)' }} />
              </button>
            </div>

            <form onSubmit={handleCompleteJobSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <p style={{ fontSize: 13, color: 'var(--color-text-muted)', lineHeight: 1.5, margin: 0 }}>
                Job closure compiles the visitation fee and adds your additional service labor / hardware charges. The client will be requested to pay the total balance.
              </p>

              <div style={{ backgroundColor: 'var(--color-bg-base)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', padding: 12, fontSize: 13 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span>Visit base fee:</span>
                  <strong>Rs. {activeCompletingBooking.price}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Selected Service:</span>
                  <span>{activeCompletingBooking.service}</span>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" style={{ fontSize: 11 }}>Service Labor Charge (PKR) *</label>
                <input 
                  type="number" className="form-input" style={{ padding: 8, fontSize: 13 }}
                  value={laborCharge} onChange={(e) => setLaborCharge(e.target.value)} required 
                />
              </div>

              <div className="form-group">
                <label className="form-label" style={{ fontSize: 11 }}>Hardware Material Costs (PKR - Optional)</label>
                <input 
                  type="number" className="form-input" style={{ padding: 8, fontSize: 13 }}
                  value={partsCharge} onChange={(e) => setPartsCharge(e.target.value)} 
                />
              </div>

              <div className="form-group">
                <label className="form-label" style={{ fontSize: 11 }}>Customer Feedback Notes (Simulated Client response)</label>
                <input 
                  type="text" className="form-input" style={{ padding: 8, fontSize: 13 }}
                  value={workerReviewText} onChange={(e) => setWorkerReviewText(e.target.value)} required 
                />
              </div>

              <div style={{ display: 'flex', justifyBetween: 'space-between', alignItems: 'center', borderTop: '1px solid var(--color-border)', paddingTop: 12, marginTop: 4 }}>
                <div>
                  <span style={{ fontSize: 11, color: 'var(--color-text-muted)', display: 'block' }}>TOTAL INVOICE BILL</span>
                  <strong style={{ fontSize: 18, color: 'var(--color-accent-green)' }}>
                    Rs. {(activeCompletingBooking.price + (parseInt(laborCharge) || 0) + (parseInt(partsCharge) || 0)).toLocaleString()}
                  </strong>
                </div>
                <button type="submit" className="btn btn-primary btn-sm" style={{ backgroundColor: 'var(--color-accent-green)' }}>
                  Submit Invoice & Close
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </section>
  );
}
