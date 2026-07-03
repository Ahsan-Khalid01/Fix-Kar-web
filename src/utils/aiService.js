// FixKar Gemini-Ready AI Diagnostics Service
//
// To configure real Gemini API:
// 1. Install Google Gen AI SDK: `npm install @google/generative-ai`
// 2. Import GoogleGenAI: `import { GoogleGenAI } from "@google/generative-ai";`
// 3. Initialize: `const ai = new GoogleGenAI({ apiKey: "YOUR_API_KEY" });`
// 4. Change `USE_SIMULATOR = false` below and configure the model call.

const USE_SIMULATOR = true;

/**
 * Diagnoses a service issue based on a natural language description.
 * 
 * @param {string} description Symptom description (e.g., "AC is blowing warm air")
 * @param {string} city User's city for matching workers
 * @param {string} area User's service sector/area
 * @returns {Promise<{
 *   category: string,
 *   urgency: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL',
 *   costRange: string,
 *   faultAnalysis: string,
 *   structuredRequest: string,
 *   safetyWarning?: string
 * }>}
 */
export async function diagnoseServiceIssue(description, city, area) {
  // Mock artificial delay to simulate network roundtrip (e.g. 1200ms)
  await new Promise(resolve => setTimeout(resolve, 1200));

  if (!USE_SIMULATOR) {
    // Drop-in placeholder code for real Gemini API integration:
    /*
    try {
      const response = await fetch('/api/diagnose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description, city, area })
      });
      if (!response.ok) throw new Error('API request failed');
      return await response.json();
    } catch (error) {
      console.error("Gemini API call failed, falling back to local diagnostics:", error);
      // Fall back to local parsing...
    }
    */
  }

  // Local Parser Heuristics (Simulator)
  const text = description.toLowerCase();
  let category = 'electrician';
  let urgency = 'MEDIUM';
  let costRange = 'Rs. 800 - Rs. 2,200';
  let faultAnalysis = 'General diagnostics recommended. Technician will inspect on-site.';
  let safetyWarning = '';

  if (text.includes('ac') || text.includes('cool') || text.includes('gas') || text.includes('compressor') || text.includes('split') || text.includes('heating')) {
    category = 'ac';
    urgency = text.includes('leak') ? 'HIGH' : 'MEDIUM';
    costRange = 'Rs. 1,500 - Rs. 3,500';
    faultAnalysis = 'Potential compressor capacitor failure, low refrigerant (R410a/R22) pressure due to copper line micro-leaks, or outdoor fan motor blockage.';
    if (text.includes('spark') || text.includes('board') || text.includes('fire')) {
      urgency = 'CRITICAL';
      safetyWarning = 'Avoid turning the AC unit on. Possible wiring circuit overload or terminal arcing.';
    }
  } else if (text.includes('pipe') || text.includes('leak') || text.includes('drain') || text.includes('clog') || text.includes('sink') || text.includes('water') || text.includes('tap') || text.includes('toilet') || text.includes('geyser') || text.includes('flush')) {
    category = 'plumber';
    urgency = (text.includes('burst') || text.includes('flood') || text.includes('heavy') || text.includes('bursting')) ? 'CRITICAL' : 'HIGH';
    costRange = 'Rs. 800 - Rs. 2,000';
    faultAnalysis = 'Corroded pipe joints, worn-out rubber mixer washers, or blockage in bathroom/kitchen floor trap. Immediate water gate isolation recommended.';
    if (urgency === 'CRITICAL') {
      safetyWarning = 'Please shut off your home\'s main water valve immediately to prevent structural floor damage.';
    }
  } else if (text.includes('spark') || text.includes('fuse') || text.includes('wiring') || text.includes('light') || text.includes('board') || text.includes('switch') || text.includes('breaker') || text.includes('electric') || text.includes('short') || text.includes('shock')) {
    category = 'electrician';
    urgency = 'CRITICAL';
    costRange = 'Rs. 1,000 - Rs. 2,500';
    faultAnalysis = 'Electrical terminal arcing inside the distribution board or socket switch. Extreme fire hazard from loose neutral or overloaded breakers.';
    safetyWarning = 'WARNING: Shut down the main DB electrical breaker immediately. Do not touch exposed switch terminals.';
  } else if (text.includes('lock') || text.includes('door') || text.includes('wood') || text.includes('cabinet') || text.includes('hinge') || text.includes('handle') || text.includes('drawer') || text.includes('key')) {
    category = 'carpenter';
    urgency = text.includes('jammed') || text.includes('locked') ? 'HIGH' : 'MEDIUM';
    costRange = 'Rs. 800 - Rs. 1,500';
    faultAnalysis = 'Brass cylinder locking pins friction build-up, warped door frame caused by seasonal swelling, or loose hydraulic cabinet hinges.';
  } else if (text.includes('paint') || text.includes('wall') || text.includes('scrape') || text.includes('damp') || text.includes('seem') || text.includes('plaster')) {
    category = 'painter';
    urgency = 'LOW';
    costRange = 'Rs. 2,500 - Rs. 6,000';
    faultAnalysis = 'Sub-surface moisture accumulation (seem dampness) causing paint peeling. Requires anti-damp chemical base coat before plaster putty.';
  } else if (text.includes('clean') || text.includes('sofa') || text.includes('carpet') || text.includes('wash') || text.includes('floor') || text.includes('vacuum')) {
    category = 'cleaning';
    urgency = 'LOW';
    costRange = 'Rs. 1,500 - Rs. 4,000';
    faultAnalysis = 'Deep tissue grease, dust mite accumulation, or water stains. High-pressure shampoo extraction and vacuum sanitation is recommended.';
  } else if (text.includes('camera') || text.includes('cctv') || text.includes('security') || text.includes('dvr') || text.includes('nvr')) {
    category = 'cctv';
    urgency = 'MEDIUM';
    costRange = 'Rs. 1,200 - Rs. 2,800';
    faultAnalysis = 'Coaxial BNC connector failure, IP router gateway configuration issue, or DVR power adaptor voltage drop causing video signal loss.';
  } else if (text.includes('fridge') || text.includes('washing') || text.includes('machine') || text.includes('microwave') || text.includes('appliance') || text.includes('refrigerator')) {
    category = 'appliance';
    urgency = 'MEDIUM';
    costRange = 'Rs. 1,000 - Rs. 2,500';
    faultAnalysis = 'Blocked drain pump impeller, failure in thermostat control board, or worn out motor carbon brushes.';
  }

  const dateStr = new Date().toLocaleDateString('en-PK', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const structuredRequest = `[FIXKAR-TICKET] Category: ${category.toUpperCase()} | Urgency: ${urgency} | City: ${city} (${area || 'Main Area'}) | Diagnosis Ref: FX-${Math.floor(1000 + Math.random() * 9000)} | Compiled: ${dateStr}. Details: "${description}"`;

  return {
    category,
    urgency,
    costRange,
    faultAnalysis,
    structuredRequest,
    safetyWarning
  };
}
