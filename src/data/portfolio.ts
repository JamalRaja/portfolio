export interface ProfileData {
  name: string
  role: string
  location: string
  email: string
  github: string
  linkedin: string
}

export interface HeroData {
  name: string
  headline: string
  kicker: string
  secondaryStatement: string
  secondaryCredentials: string
  scrollPrompt: string
  telemetry: {
    systemId: string
    projection: string
    conductionAxis: string
    sweepSpec: string
  }
}

export interface NavChapter {
  id: 'intro' | 'tools' | 'story' | 'research'
  index: string
  label: string
}

export interface QuickLink {
  label: string
  href: string
  external?: boolean
}

export interface ProjectEntry {
  id: string
  index: string
  title: string
  subtitle: string
  specialty: string
  year: string
  liveUrl: string
  githubUrl: string
  previewImage: string
  theProblem: string
  theArchitecture: string
  keyFeatures: string[]
  status: string
  stack: string[]
}

export interface StoryBeat {
  id: 'foundations' | 'wards' | 'meded' | 'next-chapter'
  index: string
  title: string
  era: string
  institution: string
  narrative: string
  highlights: string[]
  visualTag: string
  visualCaption: string
}

export interface ResearchEntry {
  id: string
  index: string
  title: string
  venue: string
  year: string
  role: string
  status: string
  abstract: string
}

export interface FooterData {
  email: string
  offTheWards: string
  location: string
}

export interface PortfolioData {
  profile: ProfileData
  identity: {
    brandMark: string
    restingBpm: number
    peakBpm: number
  }
  navChapters: NavChapter[]
  quickLinks: QuickLink[]
  hero: HeroData
  projects: ProjectEntry[]
  storyBeats: StoryBeat[]
  research: ResearchEntry[]
  footer: FooterData
}

const profile: ProfileData = {
  name: 'Jamal Raja',
  role: 'MD Candidate, Class of 2028 · Medical Education & Cardiac Electrophysiology',
  location: 'NJ / NYC',
  email: 'jraja3@sgu.edu',
  github: 'https://github.com/JamalRaja',
  linkedin: 'https://www.linkedin.com/in/jamal-raja-559195272/',
}

export const portfolioData: PortfolioData = {
  profile,
  identity: {
    brandMark: "JAMAL RAJA // MD '28",
    restingBpm: 68,
    peakBpm: 115,
  },
  navChapters: [
    { id: 'intro', index: '01', label: 'INTRO' },
    { id: 'tools', index: '02', label: 'TOOLS' },
    { id: 'story', index: '03', label: 'STORY' },
    { id: 'research', index: '04', label: 'RESEARCH' },
  ],
  quickLinks: [
    { label: 'CV', href: '/Jamal_Raja_CV.pdf', external: true },
    { label: 'GitHub', href: profile.github, external: true },
    { label: 'LinkedIn', href: profile.linkedin, external: true },
  ],
  hero: {
    name: profile.name,
    kicker: 'EP · SPATIAL MEDED · CLINICAL WORKSTATION',
    headline: 'Building the spatial tools I wished existed in medical school',
    secondaryStatement:
      'Bridging surface ECGs, intracardiac anatomy, and clinical education.',
    secondaryCredentials:
      'MD Candidate, Class of 2028 · Medical Education & Cardiac Electrophysiology',
    scrollPrompt: 'SCROLL TO DIVE IN',
    telemetry: {
      systemId: 'JR // EP-ATLAS v1.0',
      projection: 'LAO 40° · RAO 30°',
      conductionAxis: 'SA → AV → HIS → RBB / LBB',
      sweepSpec: '100 MM/S · 10 MM/MV',
    },
  },
  projects: [
    {
      id: 'ep-sandbox',
      index: '01',
      title: 'EP Sandbox',
      subtitle:
        'Interactive Cardiac Electrophysiology & Fluoroscopy Workstation',
      specialty: 'Cardiac Electrophysiology',
      year: '2026',
      liveUrl: 'https://ep-sandbox.vercel.app/',
      githubUrl: 'https://github.com/JamalRaja/ep-sandbox',
      previewImage: '/previews/ep-sandbox.png',
      theProblem:
        'Medical students learn EP as static 2D ECG strips without ever seeing how intracardiac anatomy translates to LAO/RAO fluoroscopy, how myocardial scar creates reentry circuits, or where CIED leads physically sit.',
      theArchitecture:
        'Built with pure TypeScript 3D-to-2D trigonometric C-arm projections (no heavy WebGL), a 60fps HTML5 Canvas cellular automaton for scar/reentry wave propagation, and a parametric Lead II + V1 telemetry engine.',
      keyFeatures: [
        'Synchronized Anatomy ↔ PA/RAO/LAO 45°/Lateral Fluoro',
        'Paintable Dense Scar, Border Zone & RF Ablation Simulator',
        'CTI Typical Flutter Termination & Post-MI VT Presets',
        'Case-Based CIED Trainer (PPM, ICD, CRT-D)',
      ],
      status: 'LIVE',
      stack: ['TypeScript', 'HTML5 Canvas', '3D→2D C-Arm Math', 'Cellular Automaton'],
    },
    {
      id: 'blade-and-boards',
      index: '02',
      title: 'Blade & Boards (SurgShelf & OR Prep)',
      subtitle: 'Interactive Surgical Anatomy, OR Case Prep & Shelf Review',
      specialty: 'Surgery & MedEd',
      year: '2026',
      liveUrl: 'https://surgshelf-or-prep.vercel.app/',
      githubUrl: 'https://github.com/JamalRaja/surgshelf-or-prep',
      previewImage: '/previews/blade-and-boards.png',
      theProblem:
        'Third-year students scrub into OR cases juggling scattered anatomy atlases, operative steps, and NBME shelf algorithms—without a single visual tool connecting what they see in the OR to what gets tested.',
      theArchitecture:
        'Interactive case-based web application pairing custom anatomical diagrams with structured operative prep, high-yield pimping questions, and shelf-style clinical decision pathways across core surgical cases.',
      keyFeatures: [
        '10+ Core Surgical Cases & Interactive Diagrams',
        'High-Yield OR Anatomy & Operative Step Breakdowns',
        'Integrated NBME Surgery Shelf Decision Pathways',
        'Fast, Zero-Clutter Ward & Pre-Scrub Interface',
      ],
      status: 'LIVE',
      stack: ['React', 'TypeScript', 'Interactive Anatomy', 'NBME Decision Pathways'],
    },
  ],
  storyBeats: [
    {
      id: 'foundations',
      index: '01',
      title: 'Foundations',
      era: 'PRE-CLINICAL & RESEARCH BASE',
      institution: 'York University · University of Toronto',
      narrative:
        "Graduated from York University with a BSc in Biology & Biochemistry (4.0 GPA) while training in Dr. David Jenkins' clinical nutrition laboratory at the University of Toronto. Working in R and Python on postprandial hemodynamic datasets forged an early instinct for quantitative physiology and clean visual synthesis.",
      highlights: [
        'BSc Biology/Biochemistry · 4.0 GPA',
        'Dr. David Jenkins Lab (UofT)',
        'R / Python · Postprandial Hemodynamics',
      ],
      visualTag: 'LAB // HEMODYNAMIC RESPONSE CURVE',
      visualCaption:
        'Quantitative arterial stiffness & postprandial waveform modeling in R/Python',
    },
    {
      id: 'wards',
      index: '02',
      title: 'The Wards',
      era: 'MS3 CLINICAL CLERKSHIPS',
      institution: "St. Joseph's University Medical Center · Paterson, NJ",
      narrative:
        "Stepping onto MS3 clinical rotations at St. Joseph's University Medical Center sharpened how clinical reasoning happens under real time pressure. Alongside inpatient care, I joined the OpenEvidence Learn Advisory Group and collaborated with Dr. Angelo Sica on Suicide Crisis Syndrome clinical research.",
      highlights: [
        "St. Joseph's UMC (Paterson, NJ)",
        'OpenEvidence Learn Advisory Group',
        'Suicide Crisis Syndrome · Dr. Angelo Sica',
      ],
      visualTag: 'WARDS // CLINICAL DECISION MATRIX',
      visualCaption:
        'Inpatient clerkship synthesis, point-of-care evidence & psychometric inquiry',
    },
    {
      id: 'meded',
      index: '03',
      title: 'Building for MedEd',
      era: 'SPATIAL CLINICAL ENGINEERING',
      institution: 'EP Sandbox · Blade & Boards',
      narrative:
        'Every time a textbook flattened three-dimensional cardiac conduction or operative planes into static prose, I built the missing instrument. Translating clerkship and electrophysiology spatial bottlenecks directly into browser-native software produced EP Sandbox and Blade & Boards.',
      highlights: [
        'EP Sandbox (Fluoro + EGM Engine)',
        'Blade & Boards (Surgical Anatomy)',
        'Zero-Latency Browser Simulators',
      ],
      visualTag: 'MEDED // SPATIAL INSTRUMENTATION',
      visualCaption:
        'Bridging 2D surface traces and operative anatomy into interactive mental models',
    },
    {
      id: 'next-chapter',
      index: '04',
      title: 'Next Chapter',
      era: '2028 MATCH & ELECTROPHYSIOLOGY',
      institution: 'Internal Medicine → Cardiac Electrophysiology',
      narrative:
        'Now advancing a systematic review and meta-analysis on pulsed-field ablation hemolysis while preparing for the 2028 Internal Medicine Residency Match—focused on a career at the intersection of invasive Cardiac Electrophysiology, clinical outcomes research, and next-generation medical education.',
      highlights: [
        'PFA Hemolysis Meta-Analysis',
        'Internal Medicine Residency (2028 Match)',
        'Cardiac Electrophysiology',
      ],
      visualTag: 'EP // PULSED-FIELD ABLATION & 2028 HORIZON',
      visualCaption:
        'Biphasic microsecond pulse modeling, meta-analytic synthesis & EP fellowship trajectory',
    },
  ],
  research: [
    {
      id: 'pfa-hemolysis',
      index: 'R-01',
      title:
        'Intravascular Hemolysis & Renal Safety Following Pulsed-Field Ablation for Atrial Fibrillation',
      venue: 'Systematic Review & Meta-Analysis · Cardiac Electrophysiology',
      year: '2025–2026',
      role: 'Lead Investigator',
      status: 'IN PROGRESS',
      abstract:
        'Quantitative synthesis evaluating hemolysis biomarkers (LDH, haptoglobin, free hemoglobin), catheter application thresholds, and acute kidney injury risk across pulsed-field ablation platforms.',
    },
    {
      id: 'suicide-crisis-syndrome',
      index: 'R-02',
      title:
        'Clinical Characterization & Acute Risk Stratification of Suicide Crisis Syndrome',
      venue: "St. Joseph's University Medical Center · With Dr. Angelo Sica",
      year: '2025',
      role: 'Clinical Research Collaborator',
      status: 'ACTIVE',
      abstract:
        'Investigating acute pre-suicidal affective and cognitive markers in inpatient and emergency psychiatric settings to strengthen bedside screening workflows.',
    },
    {
      id: 'postprandial-hemodynamics',
      index: 'R-03',
      title:
        'Postprandial Hemodynamic & Cardiometabolic Responses in Controlled Clinical Nutrition Trials',
      venue: "Dr. David Jenkins' Clinical Nutrition Lab · University of Toronto",
      year: '2023–2024',
      role: 'Quantitative Research Analyst (R / Python)',
      status: 'COMPLETED',
      abstract:
        'Statistical modeling and longitudinal waveform preprocessing in R and Python examining vascular and postprandial cardiometabolic trajectories.',
    },
    {
      id: 'openevidence-advisory',
      index: 'R-04',
      title:
        'Clinical Reasoning Workflows & Point-of-Care Synthesis in Medical Education',
      venue: 'OpenEvidence Learn Advisory Group',
      year: '2025–Present',
      role: 'Student Advisor',
      status: 'ADVISORY',
      abstract:
        'Advising on evidence retrieval interfaces, clerkship study ergonomics, and high-signal clinical synthesis tools built for medical trainees.',
    },
  ],
  footer: {
    email: profile.email,
    offTheWards:
      'Off the wards: dissecting stubborn 12-lead tracings late at night, tuning espresso ratios, and obsessing over Swiss grids and typography.',
    location: profile.location,
  },
}
