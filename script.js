/* ==========================================================================
   Prayas Bhattacharya — Electronics & Virtual Lab Controller
   Pure Vanilla JS | Zero Dependencies | GitHub Pages Safe Relative Paths
   ========================================================================== */

(() => {
  'use strict';

  /**
   * COMPLETE COLLEGE PRACTICALS CATALOG (22 Experiments)
   * --------------------------------------------------------------------------
   * HOW TO ENABLE A LIVE SIMULATION:
   * 1. Upload the standalone simulation file into `./sims/` (e.g., `./sims/sem1-exp02.html`).
   * 2. Change `status: "upcoming"` to `status: "ready"` for that experiment entry below.
   *    The card button will immediately switch to "Launch Simulation" and open the
   *    built-in full-screen iframe viewer.
   */
  const EXPERIMENTS = [
    // ========================================================================
    // SEMESTER I — Fundamentals of Circuit Theory and Electronic Devices Lab (Credit: 1)
    // ========================================================================
    {
      id: 'sem1-exp01',
      semester: 1,
      expNumber: 'EXP 01',
      course: 'Fundamentals of Circuit Theory and Electronic Devices Lab (Credit: 1)',
      courseCode: 'SEM I · CORE LAB',
      category: 'Foundations & Instrumentation',
      title: 'Familiarization with Basic Electronic Components (R, C, L, Diodes, Transistors), Digital Multimeter, Function Generator & Oscilloscope',
      components: 'Carbon-film resistors, ceramic & electrolytic capacitors, inductors, 1N4007 diodes, BC547 BJT, DMM, Function Generator, Dual-Trace CRO/DSO',
      aim: 'Identify passive and active discrete components, decode resistor/capacitor values, verify diode and BJT junctions via DMM, and measure amplitude, frequency, and phase using a function generator and oscilloscope.',
      expectedOutputs: 'Component tolerance verification table, Lissajous / dual-trace sine & square waveforms on CRO/DSO, and peak-to-peak vs. RMS voltage correlation.',
      simPath: './sims/sem1-exp01.html',
      status: 'upcoming'
    },
    {
      id: 'sem1-exp02',
      semester: 1,
      expNumber: 'EXP 02',
      course: 'Fundamentals of Circuit Theory and Electronic Devices Lab (Credit: 1)',
      courseCode: 'SEM I · CORE LAB',
      category: 'Network Theorems',
      title: "Verification of Thevenin's Theorem and Norton's Theorem",
      components: 'DC regulated power supply, carbon resistors (1kΩ–10kΩ), decade resistance box / potentiometer load, Digital Multimeter',
      aim: 'Verify Thevenin’s and Norton’s equivalent circuits experimentally by measuring open-circuit voltage (Vth), short-circuit current (In), equivalent resistance (Rth), and load current across varying load resistances.',
      expectedOutputs: 'Linear V-I load line comparison between the original bridged/ladder network and its Thevenin/Norton two-terminal equivalents.',
      simPath: './sims/sem1-exp02.html',
      status: 'upcoming'
    },
    {
      id: 'sem1-exp03',
      semester: 1,
      expNumber: 'EXP 03',
      course: 'Fundamentals of Circuit Theory and Electronic Devices Lab (Credit: 1)',
      courseCode: 'SEM I · CORE LAB',
      category: 'Network Theorems',
      title: 'Verification of Superposition Theorem and Maximum Power Transfer Theorem',
      components: 'Dual DC power supplies, precision resistor network, variable load resistor (RL), DMM',
      aim: 'Verify algebraic summation of branch currents for independent DC sources (Superposition) and confirm maximum power delivery when load resistance equals source internal/Thevenin resistance (RL = Rth).',
      expectedOutputs: 'Power delivered (PL) vs. Load Resistance (RL) bell-shaped curve peaking sharply at RL = Rth with 50% efficiency.',
      simPath: './sims/sem1-exp03.html',
      status: 'upcoming'
    },
    {
      id: 'sem1-exp04',
      semester: 1,
      expNumber: 'EXP 04',
      course: 'Fundamentals of Circuit Theory and Electronic Devices Lab (Credit: 1)',
      courseCode: 'SEM I · CORE LAB',
      category: 'Diodes & Rectifiers',
      title: 'Study of I-V Characteristics of P-N Junction Diode and Zener Diode',
      components: '1N4007 / 1N4148 Silicon P-N diode, 1N4733A (5.1V) / 6.2V Zener diode, 1kΩ current-limiting resistor, variable DC supply, milliammeter/microammeter',
      aim: 'Plot forward and reverse bias current-voltage (I-V) characteristics of a P-N junction diode and Zener diode to determine cut-in voltage, static/dynamic resistance, and Zener breakdown voltage (Vz).',
      expectedOutputs: 'Non-linear exponential forward knee near ~0.7V (Si) and sharp reverse breakdown region at Vz in the third quadrant.',
      simPath: './sims/sem1-exp04.html',
      status: 'upcoming'
    },
    {
      id: 'sem1-exp05',
      semester: 1,
      expNumber: 'EXP 05',
      course: 'Fundamentals of Circuit Theory and Electronic Devices Lab (Credit: 1)',
      courseCode: 'SEM I · CORE LAB',
      category: 'Diodes & Rectifiers',
      title: 'Study of Half-Wave Rectifier and Full-Wave Rectifier (FWR) Without and With Capacitor Filter',
      components: 'Step-down center-tapped transformer (6-0-6V / 12-0-12V), 1N4007 diodes (bridge & center-tap), electrolytic filter capacitors (100µF–1000µF), load resistor, CRO/DSO',
      aim: 'Assemble Half-Wave and Full-Wave rectifiers with and without shunt capacitor filters, observing pulsating DC waveforms and calculating ripple factor and rectification efficiency.',
      expectedOutputs: 'Oscilloscope traces showing half/full-wave rectified pulses, exponential capacitor discharge ripple, and ripple factor reduction with increasing RC time constant.',
      simPath: './sims/sem1-exp05.html',
      status: 'upcoming'
    },
    {
      id: 'sem1-exp06',
      semester: 1,
      expNumber: 'EXP 06',
      course: 'Fundamentals of Circuit Theory and Electronic Devices Lab (Credit: 1)',
      courseCode: 'SEM I · CORE LAB',
      category: 'Diodes & Rectifiers',
      title: 'Study of Zener Diode as Voltage Regulator and Its Load Regulation',
      components: 'Zener diode (5.1V / 6.2V), series limiting resistor (Rs), variable DC supply, decade load resistance box, DMM',
      aim: 'Evaluate shunt Zener voltage regulation under varying input voltage (line regulation) and varying load current (load regulation) to determine the valid regulation operating window.',
      expectedOutputs: 'Flat regulated Vout vs. IL plateau breaking down once load current exceeds I_L(max) and Zener leaves breakdown.',
      simPath: './sims/sem1-exp06.html',
      status: 'upcoming'
    },
    {
      id: 'sem1-exp07',
      semester: 1,
      expNumber: 'EXP 07',
      course: 'Fundamentals of Circuit Theory and Electronic Devices Lab (Credit: 1)',
      courseCode: 'SEM I · CORE LAB',
      category: 'Transistors',
      title: 'Study of I-V Characteristics of Common Emitter (CE) Configuration of BJT',
      components: 'NPN BJT (BC547 / CL100 / 2N2222), dual variable DC supplies (VBB, VCC), base & collector limiting resistors, microammeter, milliammeter, voltmeter',
      aim: 'Record input (IB vs. VBE at constant VCE) and output (IC vs. VCE at stepped IB) characteristics of a BJT in Common Emitter mode to compute DC current gain (β) and output admittance.',
      expectedOutputs: 'Diode-like input curve and family of output collector curves clearly showing cutoff, active, and saturation regions.',
      simPath: './sims/sem1-exp07.html',
      status: 'upcoming'
    },
    {
      id: 'sem1-exp08',
      semester: 1,
      expNumber: 'EXP 08',
      course: 'Fundamentals of Circuit Theory and Electronic Devices Lab (Credit: 1)',
      courseCode: 'SEM I · CORE LAB',
      category: 'Transistors',
      title: 'Study of I-V Characteristics of Common Base (CB) Configuration of BJT',
      components: 'NPN/PNP BJT (BC547 / SL100), dual DC supplies (VEE, VCC), emitter & collector resistors, milliammeters, voltmeters',
      aim: 'Measure Common Base input (IE vs. VEB) and output (IC vs. VCB) characteristic curves to extract current transfer ratio (α) and verify Early effect behavior.',
      expectedOutputs: 'Nearly flat constant-current collector characteristics extending into negative VCB before forward collector-base saturation.',
      simPath: './sims/sem1-exp08.html',
      status: 'upcoming'
    },
    {
      id: 'sem1-exp09',
      semester: 1,
      expNumber: 'EXP 09',
      course: 'Fundamentals of Circuit Theory and Electronic Devices Lab (Credit: 1)',
      courseCode: 'SEM I · CORE LAB',
      category: 'Transistors',
      title: 'Study of I-V Characteristics of JFET',
      components: 'N-Channel JFET (BFW10 / BFW11 / 2N5457), dual DC supplies (VGG, VDD), protective gate/drain resistors, milliammeter, voltmeters',
      aim: 'Plot drain (ID vs. VDS for stepped VGS) and transfer (ID vs. VGS at constant VDS) characteristics of an N-channel JFET to determine IDSS, pinch-off voltage (Vp), and transconductance (gm).',
      expectedOutputs: 'Ohmic and saturation drain curves plus parabolic Shockley transfer characteristic intersecting VGS(off) and IDSS.',
      simPath: './sims/sem1-exp09.html',
      status: 'upcoming'
    },

    // ========================================================================
    // SEMESTER II — ELT-H-2-2-P | Operational Amplifier and Digital Systems Lab (Credit: 1)
    // ========================================================================
    {
      id: 'sem2-exp01',
      semester: 2,
      expNumber: 'EXP 01',
      course: 'ELT-H-2-2-P | Operational Amplifier and Digital Systems Lab (Credit: 1)',
      courseCode: 'ELT-H-2-2-P',
      category: 'Op-Amp',
      title: 'Design of Inverting and Non-Inverting Amplifiers using Op-Amp (741/351) for DC Voltage of Given Gain',
      components: 'IC µA741 / LF351 Op-Amp, dual ±12V/±15V power supply, precision resistors (Rin, Rf), input potentiometer, DMM',
      aim: 'Design and test closed-loop Inverting (-Rf/Rin) and Non-Inverting (1 + Rf/Rin) DC amplifiers for target gains, verifying virtual ground and output saturation limits.',
      expectedOutputs: 'Linear Vout vs. Vin transfer plots matching theoretical gain slopes until hitting positive/negative op-amp rail saturation.',
      simPath: './sims/sem2-exp01.html',
      status: 'upcoming'
    },
    {
      id: 'sem2-exp02',
      semester: 2,
      expNumber: 'EXP 02',
      course: 'ELT-H-2-2-P | Operational Amplifier and Digital Systems Lab (Credit: 1)',
      courseCode: 'ELT-H-2-2-P',
      category: 'Op-Amp',
      title: 'Addition of Two DC Voltages using Op-Amp in Inverting and Non-Inverting Modes',
      components: 'IC µA741 / LF351 Op-Amp, dual ±12V supply, matched 10kΩ–100kΩ resistors, two independent DC input sources, DMM',
      aim: 'Construct inverting summing and non-inverting averaging/summing op-amp circuits to verify weighted linear addition of two DC input voltages.',
      expectedOutputs: 'Tabulated Vout vs. (V1, V2) matrix confirming Vout = -(V1 + V2) in unity inverting mode and scaled sum in non-inverting mode.',
      simPath: './sims/sem2-exp02.html',
      status: 'upcoming'
    },
    {
      id: 'sem2-exp03',
      semester: 2,
      expNumber: 'EXP 03',
      course: 'ELT-H-2-2-P | Operational Amplifier and Digital Systems Lab (Credit: 1)',
      courseCode: 'ELT-H-2-2-P',
      category: 'Op-Amp',
      title: 'Design of Differentiator and Integrator Circuits using Op-Amp (741/351)',
      components: 'IC µA741 / LF351, polystyrene/ceramic capacitors (0.01µF–0.1µF), feedback/input resistors, compensation resistor, Function Generator, Dual-Trace CRO/DSO',
      aim: 'Design practical op-amp differentiator and integrator networks and examine time-domain output waveforms for square, triangular, and sinusoidal excitations.',
      expectedOutputs: 'Dual-trace waveforms: square wave integrating to triangular wave, and triangular/sine wave differentiating to square/cosine wave.',
      simPath: './sims/sem2-exp03.html',
      status: 'upcoming'
    },
    {
      id: 'sem2-exp04',
      semester: 2,
      expNumber: 'EXP 04',
      course: 'ELT-H-2-2-P | Operational Amplifier and Digital Systems Lab (Credit: 1)',
      courseCode: 'ELT-H-2-2-P',
      category: 'Op-Amp',
      title: 'Design of Comparator and Schmitt Trigger Circuit using Op-Amp',
      components: 'IC µA741 / LM311, dual ±12V supply, feedback voltage-divider resistors (R1, R2), reference DC voltage, Function Generator, CRO/DSO',
      aim: 'Implement an open-loop voltage comparator (zero-crossing & reference) and positive-feedback Schmitt trigger to measure upper (VUT) and lower (VLT) threshold voltages and hysteresis width.',
      expectedOutputs: 'Square-wave output switching at VUT and VLT plus a rectangular hysteresis loop on X-Y oscilloscope display.',
      simPath: './sims/sem2-exp04.html',
      status: 'upcoming'
    },
    {
      id: 'sem2-exp05',
      semester: 2,
      expNumber: 'EXP 05',
      course: 'ELT-H-2-2-P | Operational Amplifier and Digital Systems Lab (Credit: 1)',
      courseCode: 'ELT-H-2-2-P',
      category: 'Combinational Logic',
      title: 'Verification and Design of AND, OR, NOT, and XOR Gates using NAND Gates',
      components: 'IC 7400 (Quad 2-input NAND), +5V regulated supply, SPDT logic input switches, LED indicators with 330Ω current-limiting resistors',
      aim: 'Verify universal gate functionality by synthesizing NOT, AND, OR, and 4-gate XOR combinational topologies exclusively using 2-input TTL NAND gates (IC 7400).',
      expectedOutputs: 'Verified binary truth tables (0/1 logic levels) for all four synthesized gates matching standard Boolean definitions.',
      simPath: './sims/sem2-exp05.html',
      status: 'upcoming'
    },
    {
      id: 'sem2-exp06',
      semester: 2,
      expNumber: 'EXP 06',
      course: 'ELT-H-2-2-P | Operational Amplifier and Digital Systems Lab (Credit: 1)',
      courseCode: 'ELT-H-2-2-P',
      category: 'Combinational Logic',
      title: 'Conversion of Boolean Expression into Logic Circuit using Logic Gate ICs',
      components: 'IC 7404 (NOT), IC 7408 (AND), IC 7432 (OR), IC 7400 (NAND), +5V DC supply, logic switches, LED indicators',
      aim: 'Simplify given Boolean expressions using Boolean algebra / Karnaugh maps, map the minimized SOP/POS forms to standard TTL gate ICs, and verify the hardware truth table.',
      expectedOutputs: 'Equivalence verification between unsimplified Boolean expression, K-map minimized circuit, and measured hardware output states.',
      simPath: './sims/sem2-exp06.html',
      status: 'upcoming'
    },
    {
      id: 'sem2-exp07',
      semester: 2,
      expNumber: 'EXP 07',
      course: 'ELT-H-2-2-P | Operational Amplifier and Digital Systems Lab (Credit: 1)',
      courseCode: 'ELT-H-2-2-P',
      category: 'Combinational Logic',
      title: 'Design of Half Adder and Full Adder',
      components: 'IC 7486 (Quad XOR), IC 7408 (Quad AND), IC 7432 (Quad OR), +5V supply, logic switches, LEDs',
      aim: 'Construct Half Adder (A, B → Sum, Carry) and 3-input Full Adder (A, B, Cin → Sum, Cout) combinational circuits and verify single-bit binary arithmetic truth tables.',
      expectedOutputs: 'Complete 4-row Half Adder and 8-row Full Adder truth table verification for Sum and Carry outputs.',
      simPath: './sims/sem2-exp07.html',
      status: 'upcoming'
    },
    {
      id: 'sem2-exp08',
      semester: 2,
      expNumber: 'EXP 08',
      course: 'ELT-H-2-2-P | Operational Amplifier and Digital Systems Lab (Credit: 1)',
      courseCode: 'ELT-H-2-2-P',
      category: 'Combinational Logic',
      title: 'Design of Half Subtractor and Full Subtractor',
      components: 'IC 7486 (XOR), IC 7404 (NOT), IC 7408 (AND), IC 7432 (OR), +5V supply, logic switches, LEDs',
      aim: 'Design Half Subtractor (A, B → Difference, Borrow) and Full Subtractor (A, B, Bin → Difference, Bout) circuits and verify binary subtraction across all input combinations.',
      expectedOutputs: 'Complete 4-row Half Subtractor and 8-row Full Subtractor truth table validation for Difference and Borrow flags.',
      simPath: './sims/sem2-exp08.html',
      status: 'upcoming'
    },
    {
      id: 'sem2-exp09',
      semester: 2,
      expNumber: 'EXP 09',
      course: 'ELT-H-2-2-P | Operational Amplifier and Digital Systems Lab (Credit: 1)',
      courseCode: 'ELT-H-2-2-P',
      category: 'Combinational Logic',
      title: 'Design of 4-Bit Binary Adder and Adder-Subtractor using Full Adder IC 7483',
      components: 'IC 7483 (4-Bit Binary Full Adder), IC 7486 (Quad XOR for 2’s complement control), +5V supply, 4-bit DIP switches, LEDs',
      aim: 'Implement a 4-bit ripple-carry binary adder and controlled Adder-Subtractor using a Mode (M) line driving XOR gates into IC 7483 for 2’s complement subtraction.',
      expectedOutputs: 'Verified 4-bit Sum/Difference outputs (S0–S3) and Carry-out (C4) for both M=0 (Addition) and M=1 (Subtraction).',
      simPath: './sims/sem2-exp09.html',
      status: 'upcoming'
    },
    {
      id: 'sem2-exp10',
      semester: 2,
      expNumber: 'EXP 10',
      course: 'ELT-H-2-2-P | Operational Amplifier and Digital Systems Lab (Credit: 1)',
      courseCode: 'ELT-H-2-2-P',
      category: 'Combinational Logic',
      title: 'Design of 4x1 Multiplexer using Logic Gates',
      components: 'IC 7404 (NOT), IC 7411 (Triple 3-input AND), IC 7432 (OR), +5V supply, data/select switches, output LED',
      aim: 'Build a 4-to-1 Multiplexer from discrete logic gates with two select lines (S1, S0) and four data inputs (I0–I3), verifying data routing to the single output line.',
      expectedOutputs: 'Routing verification table confirming Y = I0..I3 corresponding to select combinations 00, 01, 10, and 11.',
      simPath: './sims/sem2-exp10.html',
      status: 'upcoming'
    },
    {
      id: 'sem2-exp11',
      semester: 2,
      expNumber: 'EXP 11',
      course: 'ELT-H-2-2-P | Operational Amplifier and Digital Systems Lab (Credit: 1)',
      courseCode: 'ELT-H-2-2-P',
      category: 'Sequential Logic',
      title: 'Design of RS, D, and JK Master-Slave Flip-Flops using NAND Gates',
      components: 'IC 7400 (Quad 2-input NAND), IC 7410 (Triple 3-input NAND), +5V supply, debounced clock pulse / 555 mono-shot, LEDs',
      aim: 'Construct gated RS, D-type, and race-free JK Master-Slave flip-flops using NAND gates to verify latching, memory hold, set/reset, and toggle states.',
      expectedOutputs: 'Characteristic state transition tables (Qn → Qn+1) demonstrating edge-triggered Master-Slave toggle without race-around.',
      simPath: './sims/sem2-exp11.html',
      status: 'upcoming'
    },
    {
      id: 'sem2-exp12',
      semester: 2,
      expNumber: 'EXP 12',
      course: 'ELT-H-2-2-P | Operational Amplifier and Digital Systems Lab (Credit: 1)',
      courseCode: 'ELT-H-2-2-P',
      category: 'Sequential Logic',
      title: 'Construction of 4-Bit Shift Registers (Serial and Parallel) using JK/D Type Flip-Flops',
      components: 'IC 7474 (Dual D Flip-Flop) / IC 7476 (Dual JK Flip-Flop), +5V supply, debounced clock generator, LEDs',
      aim: 'Cascade four D/JK flip-flops to build SISO, SIPO, and PISO/PIPO 4-bit shift registers and trace bit propagation across sequential clock edges.',
      expectedOutputs: 'Clock-by-clock bit-shift state table and serial/parallel timing diagram for 4-bit binary word loading.',
      simPath: './sims/sem2-exp12.html',
      status: 'upcoming'
    },
    {
      id: 'sem2-exp13',
      semester: 2,
      expNumber: 'EXP 13',
      course: 'ELT-H-2-2-P | Operational Amplifier and Digital Systems Lab (Credit: 1)',
      courseCode: 'ELT-H-2-2-P',
      category: 'Sequential Logic',
      title: 'Design of Ripple Counter',
      components: 'IC 7476 (Dual JK Master-Slave Flip-Flop) / IC 7493, IC 7400 (for Mod-N reset), 555/clock source, +5V supply, LEDs',
      aim: 'Design a 4-bit asynchronous (ripple) binary up/down counter and truncated Mod-N ripple counter using JK flip-flops wired in toggle mode (J=K=1).',
      expectedOutputs: 'Binary count sequence (0000 to 1111 / Mod-N), frequency division waveforms (f/2, f/4, f/8, f/16), and state timing diagram.',
      simPath: './sims/sem2-exp13.html',
      status: 'upcoming'
    }
  ];

  // ==========================================================================
  // Application State & DOM References
  // ==========================================================================
  const state = {
    semester: 'all', // 'all' | '1' | '2'
    category: 'All',
    query: ''
  };

  const els = {
    navToggle: document.getElementById('nav-toggle'),
    primaryNav: document.getElementById('primary-nav'),
    semTabs: document.querySelectorAll('.tab-btn'),
    categoryChips: document.querySelectorAll('.chip-btn'),
    searchInput: document.getElementById('lab-search'),
    resultsSummary: document.getElementById('results-summary'),
    resetFiltersBtn: document.getElementById('reset-filters'),
    emptyResetBtn: document.getElementById('empty-reset-btn'),
    grid: document.getElementById('experiments-grid'),
    emptyState: document.getElementById('empty-state'),

    // Simulation Modal
    simModal: document.getElementById('sim-modal'),
    simModalBadge: document.getElementById('sim-modal-badge'),
    simModalTitle: document.getElementById('sim-modal-title'),
    simFrame: document.getElementById('sim-frame'),
    simReloadBtn: document.getElementById('sim-reload-btn'),
    simNewtabLink: document.getElementById('sim-newtab-link'),
    simCloseBtn: document.getElementById('sim-close-btn'),

    // Preview Modal (Upcoming Modules)
    previewModal: document.getElementById('preview-modal'),
    previewModalBadge: document.getElementById('preview-modal-badge'),
    previewCourseName: document.getElementById('preview-course-name'),
    previewModalTitle: document.getElementById('preview-modal-title'),
    previewAim: document.getElementById('preview-aim'),
    previewComponents: document.getElementById('preview-components'),
    previewOutputs: document.getElementById('preview-outputs'),
    previewCloseBtn: document.getElementById('preview-close-btn'),

    // Canvas
    scopeCanvas: document.getElementById('scope-canvas')
  };

  let lastFocusedTrigger = null;

  // ==========================================================================
  // Safe HTML Escaping
  // ==========================================================================
  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // ==========================================================================
  // Filtering & Rendering Experiments
  // ==========================================================================
  function getFilteredExperiments() {
    const q = state.query.trim().toLowerCase();

    return EXPERIMENTS.filter((exp) => {
      if (state.semester !== 'all' && String(exp.semester) !== state.semester) {
        return false;
      }
      if (state.category !== 'All' && exp.category !== state.category) {
        return false;
      }
      if (q) {
        const searchable = [
          exp.title,
          exp.components,
          exp.category,
          exp.courseCode,
          exp.expNumber,
          exp.aim
        ].join(' ').toLowerCase();
        if (!searchable.includes(q)) {
          return false;
        }
      }
      return true;
    });
  }

  function renderExperiments() {
    const list = getFilteredExperiments();
    const total = EXPERIMENTS.length;
    const isFiltered = state.semester !== 'all' || state.category !== 'All' || state.query.trim() !== '';

    els.resultsSummary.textContent = `Showing ${list.length} of ${total} experiments`;
    els.resetFiltersBtn.hidden = !isFiltered;

    if (list.length === 0) {
      els.grid.innerHTML = '';
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;

    const fragment = document.createDocumentFragment();

    list.forEach((exp) => {
      const isReady = exp.status === 'ready';
      const card = document.createElement('article');
      card.className = 'exp-card';
      card.setAttribute('data-exp-id', exp.id);

      const semLabel = exp.semester === 1 ? 'SEM I' : 'SEM II';
      const statusLabel = isReady ? 'Interactive Lab Ready' : 'Module In Progress';
      const statusClass = isReady ? 'status-ready' : 'status-upcoming';
      const btnLabel = isReady ? 'Launch Simulation' : 'View Lab Overview';
      const btnClass = isReady ? 'is-ready' : 'is-upcoming';

      card.innerHTML = `
        <div>
          <div class="exp-card-top">
            <span class="exp-badge mono-label">${semLabel} &middot; ${escapeHTML(exp.expNumber)}</span>
            <span class="status-pill ${statusClass}">${statusLabel}</span>
          </div>
          <h3 class="exp-title">${escapeHTML(exp.title)}</h3>
          <div class="exp-meta-tags">
            <span class="exp-course-tag">${escapeHTML(exp.courseCode)}</span>
            <span class="exp-course-tag">${escapeHTML(exp.category)}</span>
          </div>
          <p class="exp-components"><strong>Components:</strong> ${escapeHTML(exp.components)}</p>
        </div>
        <div class="exp-card-footer">
          <button type="button" class="exp-action-btn ${btnClass}" data-open-exp="${escapeHTML(exp.id)}">
            ${btnLabel}
          </button>
        </div>
      `;

      fragment.appendChild(card);
    });

    els.grid.innerHTML = '';
    els.grid.appendChild(fragment);
  }

  function setActiveSemester(semValue) {
    state.semester = semValue;
    els.semTabs.forEach((tab) => {
      const active = tab.getAttribute('data-semester') === semValue;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    renderExperiments();
  }

  function setActiveCategory(catValue) {
    state.category = catValue;
    els.categoryChips.forEach((chip) => {
      const active = chip.getAttribute('data-category') === catValue;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', String(active));
    });
    renderExperiments();
  }

  function resetAllFilters() {
    state.semester = 'all';
    state.category = 'All';
    state.query = '';
    els.searchInput.value = '';
    setActiveSemester('all');
    setActiveCategory('All');
  }

  // ==========================================================================
  // Modals (Full-Screen Simulation Viewer & Upcoming Overview Modal)
  // ==========================================================================
  function openExperimentModal(expId, triggerEl) {
    const exp = EXPERIMENTS.find((item) => item.id === expId);
    if (!exp) return;

    lastFocusedTrigger = triggerEl || document.activeElement;
    const semLabel = exp.semester === 1 ? 'SEM I' : 'SEM II';

    if (exp.status === 'ready') {
      els.simModalBadge.textContent = `${semLabel} · ${exp.expNumber}`;
      els.simModalTitle.textContent = exp.title;
      els.simFrame.src = exp.simPath;
      els.simNewtabLink.href = exp.simPath;
      els.simModal.hidden = false;
      document.body.classList.add('modal-open');
      els.simCloseBtn.focus();
    } else {
      els.previewModalBadge.textContent = `${semLabel} · ${exp.expNumber}`;
      els.previewCourseName.textContent = exp.course;
      els.previewModalTitle.textContent = exp.title;
      els.previewAim.textContent = exp.aim;
      els.previewComponents.textContent = exp.components;
      els.previewOutputs.textContent = exp.expectedOutputs;
      els.previewModal.hidden = false;
      document.body.classList.add('modal-open');
      els.previewCloseBtn.focus();
    }
  }

  function closeAllModals() {
    const wasSimOpen = !els.simModal.hidden;
    const wasPreviewOpen = !els.previewModal.hidden;

    if (!wasSimOpen && !wasPreviewOpen) return;

    els.simModal.hidden = true;
    els.previewModal.hidden = true;
    document.body.classList.remove('modal-open');

    if (wasSimOpen) {
      // Unload iframe to free memory on low-RAM devices
      els.simFrame.src = 'about:blank';
    }

    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  // ==========================================================================
  // Mobile Navigation & Semester Shortcuts
  // ==========================================================================
  function setupNavigation() {
    els.navToggle.addEventListener('click', () => {
      const isOpen = els.primaryNav.classList.toggle('is-open');
      els.navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    els.primaryNav.addEventListener('click', (e) => {
      const link = e.target.closest('.nav-link');
      if (!link) return;

      const semTarget = link.getAttribute('data-nav-sem');
      if (semTarget) {
        setActiveSemester(semTarget);
      }

      if (els.primaryNav.classList.contains('is-open')) {
        els.primaryNav.classList.remove('is-open');
        els.navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ==========================================================================
  // Lightweight Hero Oscilloscope Canvas (Auto-pauses off-screen)
  // ==========================================================================
  function setupOscilloscopeCanvas() {
    const canvas = els.scopeCanvas;
    if (!canvas || !canvas.getContext) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    let animId = null;
    let isVisible = true;
    let phase = 0;

    function resizeCanvas() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawFrame() {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;

      ctx.clearRect(0, 0, w, h);

      // Subtle oscilloscope graticule lines
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
      ctx.lineWidth = 1;
      const midY = h * 0.54;

      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(w, midY);
      ctx.stroke();

      const step = Math.max(4, Math.floor(w / 140));

      // Trace 1: Clean Sine Wave (Cyan)
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.38)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let x = 0; x <= w; x += step) {
        const y = midY + Math.sin(x * 0.012 - phase) * (h * 0.17);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Trace 2: Soft-edged Digital Square / Pulse Wave (Emerald)
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.28)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      for (let x = 0; x <= w; x += step) {
        const raw = Math.sin(x * 0.008 + phase * 0.65);
        // Smooth tanh approximation mimics finite rise-time on a real scope
        const sq = Math.tanh(raw * 4.5);
        const y = midY + sq * (h * 0.11);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    function loop() {
      if (!isVisible || document.hidden) {
        animId = null;
        return;
      }
      phase += 0.018;
      drawFrame();
      animId = window.requestAnimationFrame(loop);
    }

    function startLoop() {
      if (prefersReduced) {
        drawFrame();
        return;
      }
      if (!animId && isVisible && !document.hidden) {
        animId = window.requestAnimationFrame(loop);
      }
    }

    function stopLoop() {
      if (animId) {
        window.cancelAnimationFrame(animId);
        animId = null;
      }
    }

    resizeCanvas();
    window.addEventListener('resize', () => {
      resizeCanvas();
      drawFrame();
    }, { passive: true });

    if ('IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible = entry.isIntersecting;
            if (isVisible) startLoop();
            else stopLoop();
          });
        },
        { threshold: 0.05 }
      );
      heroObserver.observe(canvas);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopLoop();
      else startLoop();
    });

    startLoop();
  }

  // ==========================================================================
  // IntersectionObserver Section Reveal
  // ==========================================================================
  function setupRevealAnimations() {
    const revealEls = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  // ==========================================================================
  // Event Binding & Initialization
  // ==========================================================================
  function bindEvents() {
    els.semTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        setActiveSemester(tab.getAttribute('data-semester'));
      });
    });

    els.categoryChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        setActiveCategory(chip.getAttribute('data-category'));
      });
    });

    els.searchInput.addEventListener('input', (e) => {
      state.query = e.target.value;
      renderExperiments();
    });

    els.resetFiltersBtn.addEventListener('click', resetAllFilters);
    els.emptyResetBtn.addEventListener('click', resetAllFilters);

    // Event delegation on experiment cards
    els.grid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-open-exp]');
      if (!btn) return;
      openExperimentModal(btn.getAttribute('data-open-exp'), btn);
    });

    // Modal controls
    els.simCloseBtn.addEventListener('click', closeAllModals);
    els.previewCloseBtn.addEventListener('click', closeAllModals);

    els.simReloadBtn.addEventListener('click', () => {
      if (els.simFrame.src && els.simFrame.src !== 'about:blank') {
        els.simFrame.src = els.simFrame.src;
      }
    });

    document.querySelectorAll('[data-close-modal]').forEach((backdrop) => {
      backdrop.addEventListener('click', closeAllModals);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllModals();
      }
    });
  }

  function init() {
    setupNavigation();
    bindEvents();
    renderExperiments();
    setupRevealAnimations();
    setupOscilloscopeCanvas();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();