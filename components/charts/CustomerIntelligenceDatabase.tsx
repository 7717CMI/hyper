'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

// ── Data types ────────────────────────────────────────────────
interface CustomerRecord {
  customerName: string
  companyName: string
  customerType: string
  primaryProgramFocus: string
  virtualizationStatus: string
  otherKeyInsights: string
  keyContactPerson: string
  designationRole: string
  functionDepartment: string
  emailAddress: string
  phone: string
  linkedIn: string
  websiteUrl: string
  location: string
  // Prop 2+
  primaryDrivers: string
  painPointCategory: string
  recentTriggers: string
  decisionMakers: string
  procurementMethod: string
  budgetLevels: string
  // Prop 3
  serviceTypeRequired: string
  contractDuration: string
  toolingExpectations: string
  benchmarkingSummary: string
  additionalNotes: string
}

// ── Realistic demo data ───────────────────────────────────────
const customers: CustomerRecord[] = [
  {
    customerName: 'Dr. Stefan Mayer',
    companyName: 'BMW Group',
    customerType: 'Automotive OEM',
    primaryProgramFocus: 'Zonal Controller (Gen 2)',
    virtualizationStatus: 'Deployed at scale — AUTOSAR Adaptive + Linux on same SoC',
    otherKeyInsights: 'Linux + AUTOSAR Classic coexistence on Renesas R-Car S4; migrating from domain to zonal architecture by 2027',
    keyContactPerson: 'Dr. Stefan Mayer',
    designationRole: 'Senior VP — Vehicle Software',
    functionDepartment: 'E/E Architecture',
    emailAddress: 's.mayer@bmwgroup.com',
    phone: '+49 89 382 XXXXX',
    linkedIn: 'linkedin.com/in/stefan-mayer-bmw',
    websiteUrl: 'www.bmwgroup.com',
    location: 'Munich, Germany',
    primaryDrivers: 'ECU consolidation, Mixed-criticality isolation, OTA update partitioning',
    painPointCategory: 'Integration complexity with AUTOSAR Adaptive stack; boot-time targets < 2s',
    recentTriggers: 'New Renesas R-Car S4 SoC adoption for Neue Klasse platform; SDV initiative',
    decisionMakers: 'Head of E/E Architecture, VP Vehicle Software, Central Procurement',
    procurementMethod: 'Project-based SOW with annual framework agreement',
    budgetLevels: 'High (€2M+ annually); 12-18 month sales cycle',
    serviceTypeRequired: 'Architecture & partitioning strategy for zonal ECUs; safety certification support (ISO 26262 ASIL-B/D)',
    contractDuration: 'Multi-year (3-5 year platform cycles)',
    toolingExpectations: 'TRACE32, Lauterbach debugger integration; CI/CD pipeline support for AUTOSAR Adaptive',
    benchmarkingSummary: 'Tier-1 strategic account — Benchmarked against VW & Mercedes; leading in SDV adoption among German OEMs',
    additionalNotes: 'Strong internal hypervisor competence; evaluating QNX vs PikeOS vs proprietary solution. Key decision expected Q3 2026.'
  },
  {
    customerName: 'Thomas Richter',
    companyName: 'Continental AG',
    customerType: 'Tier-1 System Integration',
    primaryProgramFocus: 'Domain Controller (Cockpit + ADAS fusion)',
    virtualizationStatus: 'In production — Type 1 hypervisor on Qualcomm SA8295P',
    otherKeyInsights: 'Developing cross-domain controller merging cockpit + ADAS; evaluating Type 1 vs Type 2 migration',
    keyContactPerson: 'Thomas Richter',
    designationRole: 'Director — Platform Software',
    functionDepartment: 'Platform Software Engineering',
    emailAddress: 't.richter@continental.com',
    phone: '+49 511 938 XXXXX',
    linkedIn: 'linkedin.com/in/thomas-richter-conti',
    websiteUrl: 'www.continental.com',
    location: 'Hannover, Germany',
    primaryDrivers: 'Compute consolidation, ADAS-cockpit fusion, Cost reduction per ECU',
    painPointCategory: 'Boot time optimization (< 1.5s for rear-view camera); GPU passthrough latency',
    recentTriggers: 'Won ADAS+Cockpit fusion platform deal with Stellantis; new Qualcomm SA8650P evaluation',
    decisionMakers: 'Head of Platform Software, Chief Architect — E/E Systems, Program Manager',
    procurementMethod: 'Project-based SOW per vehicle platform',
    budgetLevels: 'High (€1.5M+ per platform); 9-12 month sales cycle',
    serviceTypeRequired: 'Hypervisor integration & BSP customization; performance optimization for GPU/NPU passthrough',
    contractDuration: 'Yearly, aligned with customer platform milestones',
    toolingExpectations: 'GreenHills MULTI IDE compatibility; AUTOSAR toolchain integration (Vector, EB)',
    benchmarkingSummary: 'Top-3 Tier-1 globally for cockpit & ADAS — Direct competitor to Bosch and Aptiv',
    additionalNotes: 'Active vendor benchmarking in progress. Currently using QNX Hypervisor; evaluating alternatives for cost and flexibility.'
  },
  {
    customerName: 'Klaus Weber',
    companyName: 'Volkswagen Group',
    customerType: 'Automotive OEM',
    primaryProgramFocus: 'Zonal Controller (E3 2.0 Architecture)',
    virtualizationStatus: 'In production — Deployed on MEB platform; scaling to SSP',
    otherKeyInsights: 'CARIAD software division driving centralized compute; Linux-first strategy with RTOS coexistence for safety domains',
    keyContactPerson: 'Klaus Weber',
    designationRole: 'VP — Centralized Computing',
    functionDepartment: 'E/E Architecture (CARIAD)',
    emailAddress: 'k.weber@cariad.technology',
    phone: '+49 5361 9 XXXXX',
    linkedIn: 'linkedin.com/in/klaus-weber-vw',
    websiteUrl: 'www.cariad.technology',
    location: 'Wolfsburg, Germany',
    primaryDrivers: 'ECU consolidation (40+ ECUs → 5 HPC zones), Mixed-criticality isolation, SDV enablement',
    painPointCategory: 'Integration complexity across brands (VW, Audi, Porsche); real-time determinism for chassis control',
    recentTriggers: 'SSP platform development; CARIAD restructuring; new partnership with Rivian on SDV architecture',
    decisionMakers: 'CTO CARIAD, Head of E/E Architecture, Group Procurement Board',
    procurementMethod: 'Strategic framework agreement with project-based call-offs',
    budgetLevels: 'Very High (€5M+ annually across brands); 18-24 month sales cycle',
    serviceTypeRequired: 'Full architecture consulting — zonal partitioning strategy, safety case development, migration planning',
    contractDuration: 'Multi-year (3+ years with SSP platform timeline)',
    toolingExpectations: 'Eclipse-based toolchain; Yocto Linux BSP integration; AUTOSAR Adaptive middleware compatibility',
    benchmarkingSummary: 'Largest OEM in Europe by volume — Benchmark leader for scale; lagging on software execution vs BMW/Mercedes',
    additionalNotes: 'CARIAD reorganization creates window of opportunity. Key stakeholder changes expected. Engage through both OEM and CARIAD channels.'
  },
  {
    customerName: 'Marie Dubois',
    companyName: 'Renault Group',
    customerType: 'Automotive OEM',
    primaryProgramFocus: 'Domain Controller (Cockpit/Infotainment)',
    virtualizationStatus: 'Evaluation phase — PoC with Android Automotive + RTOS hypervisor',
    otherKeyInsights: 'Ampere EV platform requires cost-optimized virtualization; partnering with Google for Android Automotive OS',
    keyContactPerson: 'Marie Dubois',
    designationRole: 'Director — Software Platform',
    functionDepartment: 'E/E Architecture',
    emailAddress: 'm.dubois@renaultgroup.com',
    phone: '+33 1 76 XX XX XX',
    linkedIn: 'linkedin.com/in/marie-dubois-renault',
    websiteUrl: 'www.renaultgroup.com',
    location: 'Boulogne-Billancourt, France',
    primaryDrivers: 'Cost reduction, Android Automotive integration, OTA capability',
    painPointCategory: 'Android boot time with hypervisor overhead; limited internal hypervisor expertise',
    recentTriggers: 'New Ampere EV platform SOP 2027; Qualcomm SA8255 adoption for next-gen cockpit',
    decisionMakers: 'Director Software Platform, Head of Vehicle Electronics, Purchasing Director',
    procurementMethod: 'RFQ-based competitive bidding per platform',
    budgetLevels: 'Medium (€500K-1M per platform); 6-9 month sales cycle',
    serviceTypeRequired: 'Hypervisor integration with Android Automotive; BSP development for Qualcomm SA8255',
    contractDuration: 'Yearly with option to extend',
    toolingExpectations: 'Android build system (Soong/Ninja); Qualcomm QNX/Linux BSP tools',
    benchmarkingSummary: 'Mid-tier OEM — Cost-sensitive; strong in EV segment with Ampere. Behind German OEMs on SDV maturity',
    additionalNotes: 'Relies heavily on Tier-1 partners for software. Good opportunity for turnkey hypervisor solution. Google partnership may influence hypervisor choice.'
  },
  {
    customerName: 'Dr. Hans Müller',
    companyName: 'Robert Bosch GmbH',
    customerType: 'Tier-1 System Integration',
    primaryProgramFocus: 'Zonal Controller + Central Compute (Cross-domain)',
    virtualizationStatus: 'Deployed at scale — Proprietary hypervisor + ETAS RTA-HVR in production',
    otherKeyInsights: 'Bosch has internal hypervisor (ETAS RTA-HVR); evaluating competitive solutions for specific OEM requirements',
    keyContactPerson: 'Dr. Hans Müller',
    designationRole: 'VP — Cross-Domain Computing Solutions',
    functionDepartment: 'E/E Architecture & Platform Software',
    emailAddress: 'h.mueller@bosch.com',
    phone: '+49 711 811 XXXXX',
    linkedIn: 'linkedin.com/in/hans-mueller-bosch',
    websiteUrl: 'www.bosch.com',
    location: 'Stuttgart, Germany',
    primaryDrivers: 'ECU consolidation, Safety-critical isolation (ASIL-D), Compute efficiency',
    painPointCategory: 'Scaling proprietary hypervisor across multiple SoC vendors; certification costs for ASIL-D',
    recentTriggers: 'New central compute platform for major Chinese OEM; ETAS RTA-HVR v4.0 launch with Arm v9 support',
    decisionMakers: 'VP Cross-Domain Computing, Head of ETAS, Chief Architect Software Platform',
    procurementMethod: 'Internal development + selective external licensing per OEM project',
    budgetLevels: 'High (€3M+ internal R&D + licensing); strategic decision cycle',
    serviceTypeRequired: 'Competitive benchmarking; ASIL-D certification consulting; SoC-specific optimization',
    contractDuration: 'Multi-year R&D partnership model',
    toolingExpectations: 'ETAS ISOLAR, RTA toolchain; Lauterbach TRACE32; ISO 26262 certification tooling',
    benchmarkingSummary: 'Global #1 Tier-1 — Has own hypervisor (ETAS RTA-HVR). Competitor and potential partner simultaneously',
    additionalNotes: 'Complex engagement — Bosch is both a potential customer and competitor. Best approach: target specific OEM programs where ETAS solution has gaps.'
  },
  {
    customerName: 'Erik Lindström',
    companyName: 'Volvo Cars',
    customerType: 'Automotive OEM',
    primaryProgramFocus: 'Domain Controller (Central Compute — SPA3 platform)',
    virtualizationStatus: 'In production — QNX Hypervisor on NVIDIA Orin for SPA2; evaluating next-gen for SPA3',
    otherKeyInsights: 'Strong safety-first culture; NVIDIA Orin/Thor platform; moving to centralized compute with Qualcomm for cockpit',
    keyContactPerson: 'Erik Lindström',
    designationRole: 'Chief Architect — Vehicle Software',
    functionDepartment: 'Software & Electronics Engineering',
    emailAddress: 'e.lindstrom@volvocars.com',
    phone: '+46 31 59 XXXXX',
    linkedIn: 'linkedin.com/in/erik-lindstrom-volvo',
    websiteUrl: 'www.volvocars.com',
    location: 'Gothenburg, Sweden',
    primaryDrivers: 'Safety (ASIL-D for AD), Compute consolidation, Linux-first strategy',
    painPointCategory: 'NVIDIA Orin hypervisor lock-in; need flexibility for multi-SoC strategy',
    recentTriggers: 'SPA3 platform development kickoff; NVIDIA Thor evaluation; Qualcomm Snapdragon Ride Flex SoC for cockpit+ADAS',
    decisionMakers: 'Chief Architect Vehicle Software, Head of AD/ADAS, CTO Office',
    procurementMethod: 'Strategic partnership with milestone-based payments',
    budgetLevels: 'High (€1.5-2M per platform cycle); 12-18 month sales cycle',
    serviceTypeRequired: 'Multi-SoC hypervisor strategy; safety certification for AD compute (ASIL-D); migration from QNX to open solution',
    contractDuration: 'Multi-year (aligned with SPA3 timeline 2027-2028)',
    toolingExpectations: 'NVIDIA DriveOS SDK integration; Yocto Linux; ISO 26262 tool qualification support',
    benchmarkingSummary: 'Premium safety-focused OEM — Industry leader in AD/safety. Benchmark for ASIL-D hypervisor requirements',
    additionalNotes: 'Geely ownership influences some technology decisions. Strong in-house software team but open to partnerships for hypervisor layer specifically.'
  },
  {
    customerName: 'Carlos Fernández',
    companyName: 'Stellantis N.V.',
    customerType: 'Automotive OEM',
    primaryProgramFocus: 'Domain Controller (STLA Brain / STLA SmartCockpit)',
    virtualizationStatus: 'Evaluation phase — Piloting across 3 SoC vendors for STLA platforms',
    otherKeyInsights: 'STLA Brain central compute architecture; multi-brand complexity (14 brands); heavy reliance on Foxconn/Qualcomm partnership',
    keyContactPerson: 'Carlos Fernández',
    designationRole: 'Director — Embedded Platform',
    functionDepartment: 'Software & Connected Services',
    emailAddress: 'c.fernandez@stellantis.com',
    phone: '+31 20 XXX XXXX',
    linkedIn: 'linkedin.com/in/carlos-fernandez-stellantis',
    websiteUrl: 'www.stellantis.com',
    location: 'Amsterdam, Netherlands',
    primaryDrivers: 'Cost reduction across 14 brands, Platform standardization, Android Automotive integration',
    painPointCategory: 'Multi-brand complexity; legacy ECU migration; balancing cost vs performance across volume/premium brands',
    recentTriggers: 'STLA Brain architecture finalization; Foxconn/Qualcomm STLA SmartCockpit development; aggressive 2026 SOP timeline',
    decisionMakers: 'Director Embedded Platform, CTO Office, Global Purchasing Head (Software)',
    procurementMethod: 'Competitive RFQ with multi-source strategy',
    budgetLevels: 'Very High (€3-5M across platforms); 9-15 month sales cycle',
    serviceTypeRequired: 'Multi-SoC hypervisor abstraction; scalable partitioning for volume vs premium tiers; Android Automotive integration',
    contractDuration: 'Yearly with project-based extensions',
    toolingExpectations: 'Qualcomm Snapdragon Ride SDK; AUTOSAR tooling (EB, Elektrobit); Android AAOS build tools',
    benchmarkingSummary: 'World #4 OEM by volume — Massive scale opportunity; complexity across 14 brands is both challenge and differentiator',
    additionalNotes: 'Decision-making distributed across Turin (Fiat), Paris (PSA), Detroit (Chrysler). Need multi-regional engagement strategy. Foxconn JV may introduce new decision-makers.'
  },
  {
    customerName: 'Dr. Markus Braun',
    companyName: 'ZF Friedrichshafen AG',
    customerType: 'Tier-1 System Integration',
    primaryProgramFocus: 'Domain Controller (ADAS/AD — ProAI platform)',
    virtualizationStatus: 'In production — NVIDIA DriveOS hypervisor on ProAI Gen5',
    otherKeyInsights: 'ProAI is ZF\'s central ADAS/AD compute platform; uses NVIDIA DriveOS; exploring alternatives for non-NVIDIA SoC variants',
    keyContactPerson: 'Dr. Markus Braun',
    designationRole: 'Head of Autonomous Mobility Systems',
    functionDepartment: 'AD/ADAS Division',
    emailAddress: 'm.braun@zf.com',
    phone: '+49 7541 77 XXXXX',
    linkedIn: 'linkedin.com/in/markus-braun-zf',
    websiteUrl: 'www.zf.com',
    location: 'Friedrichshafen, Germany',
    primaryDrivers: 'ADAS/AD compute consolidation, ASIL-D safety isolation, Multi-sensor fusion',
    painPointCategory: 'NVIDIA lock-in for ProAI; need SoC-agnostic solution for cost-sensitive variants',
    recentTriggers: 'ProAI Gen6 development with multi-SoC strategy; new Mobileye EyeQ Ultra integration project',
    decisionMakers: 'Head of AD Systems, Chief Software Architect, VP Engineering',
    procurementMethod: 'Project-based SOW per OEM program',
    budgetLevels: 'High (€1-2M per ProAI variant); 12 month sales cycle',
    serviceTypeRequired: 'SoC-agnostic hypervisor layer; ASIL-D safety certification; real-time performance optimization for sensor fusion',
    contractDuration: 'Multi-year (aligned with ProAI generation cycles)',
    toolingExpectations: 'NVIDIA DriveOS SDK; Mobileye EyeQ SDK; ISO 26262 tool qualification; Jenkins/GitLab CI integration',
    benchmarkingSummary: 'Top-5 Tier-1 for ADAS — ProAI is a leading AD compute platform. Direct competitor to Continental ADCU and Bosch',
    additionalNotes: 'ZF acquired Wabco and is integrating commercial vehicle platforms. Potential to expand from passenger to CV segment. NVIDIA relationship is strong but they are diversifying.'
  },
  {
    customerName: 'Alessandro Rossi',
    companyName: 'Marelli (CK Holdings)',
    customerType: 'Tier-1 System Integration',
    primaryProgramFocus: 'Domain Controller (Cockpit & Body Electronics)',
    virtualizationStatus: 'Evaluation phase — Benchmarking hypervisor vendors for next-gen cockpit platform',
    otherKeyInsights: 'Recently spun off from FCA; focused on cockpit electronics and lighting; looking to differentiate with software capabilities',
    keyContactPerson: 'Alessandro Rossi',
    designationRole: 'Senior Director — Cockpit Electronics',
    functionDepartment: 'Electronics Division — Platform Software',
    emailAddress: 'a.rossi@marelli.com',
    phone: '+39 011 XXX XXXX',
    linkedIn: 'linkedin.com/in/alessandro-rossi-marelli',
    websiteUrl: 'www.marelli.com',
    location: 'Turin, Italy',
    primaryDrivers: 'Cost-optimized cockpit consolidation, Android Automotive adoption, Body + cockpit fusion',
    painPointCategory: 'Limited internal hypervisor expertise; need turnkey solution; tight cost targets for volume segment',
    recentTriggers: 'New cockpit platform RFP from Stellantis; Android Automotive adoption for next-gen instrument cluster',
    decisionMakers: 'Senior Director Cockpit Electronics, CTO, Head of Purchasing',
    procurementMethod: 'RFQ-based with competitive evaluation',
    budgetLevels: 'Medium (€500K-1M); 6-9 month sales cycle',
    serviceTypeRequired: 'Turnkey hypervisor integration; Android Automotive BSP; cockpit+body ECU consolidation architecture',
    contractDuration: 'Yearly renewable',
    toolingExpectations: 'Android AAOS toolchain; Qualcomm Snapdragon Cockpit SDK; basic AUTOSAR Classic tooling',
    benchmarkingSummary: 'Mid-tier Tier-1 focused on cockpit — Growing software ambition post-CK Holdings acquisition. Price-sensitive',
    additionalNotes: 'Key entry point for Stellantis ecosystem. Budget-conscious; respond well to phased engagement with clear ROI. Japanese parent (CK Holdings) influences some procurement decisions.'
  }
]

// ── Proposition accordion ─────────────────────────────────────
interface PropositionProps {
  title: string
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
}

function Proposition({ title, isOpen, onToggle, children }: PropositionProps) {
  return (
    <div className="border border-gray-200 rounded-lg mb-4">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-4 bg-white hover:bg-gray-50 rounded-lg transition-colors"
      >
        <span className="text-lg font-semibold text-black">{title}</span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-gray-500" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-500" />
        )}
      </button>
      {isOpen && (
        <div className="px-2 pb-4 bg-white rounded-b-lg">
          {children}
        </div>
      )}
    </div>
  )
}

// ── Shared styles ─────────────────────────────────────────────
const cell = "border border-gray-300 px-3 py-2 text-sm text-black"
const cellLink = "border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline"

// Group header colors
const hCustomerInfo = "bg-[#F4C7A1]"
const hContact      = "bg-[#87CEEB]"
const hTechDrivers  = "bg-[#4472C4]"
const hBuying       = "bg-[#A9D18E]"
const hService      = "bg-[#87CEEB]"
const hCmi          = "bg-[#A9D18E]"

// Sub-header colors
const shCustomerInfo = "bg-[#FDEBD0]"
const shContact      = "bg-[#D6EAF8]"
const shTech         = "bg-[#D6E4F0]"
const shBuying       = "bg-[#E2EFDA]"
const shService      = "bg-[#D6EAF8]"
const shCmi          = "bg-[#E2EFDA]"

const thBase = "border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black"

// ── Proposition 1 ─────────────────────────────────────────────
function Proposition1Table() {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={6} className={`${hCustomerInfo} border border-gray-300 px-3 py-2 text-center text-sm font-bold text-black`}>Customer Information</th>
            <th colSpan={8} className={`${hContact} border border-gray-300 px-3 py-2 text-center text-sm font-bold text-black`}>Contact Details</th>
          </tr>
          <tr>
            <th className={`${shCustomerInfo} ${thBase} min-w-[120px]`}>Customer Name</th>
            <th className={`${shCustomerInfo} ${thBase} min-w-[130px]`}>Company Name</th>
            <th className={`${shCustomerInfo} ${thBase} min-w-[160px]`}>
              <div>Customer Type of Business</div>
              <div className="font-normal text-[10px] text-gray-600">(Automotive OEMs, Tier-1 System Integration)</div>
            </th>
            <th className={`${shCustomerInfo} ${thBase} min-w-[150px]`}>
              <div>Primary Program Focus</div>
              <div className="font-normal text-[10px] text-gray-600">(Zonal Controller, Domain Controller)</div>
            </th>
            <th className={`${shCustomerInfo} ${thBase} min-w-[170px]`}>
              <div>Virtualization / Hypervisor Usage Status</div>
              <div className="font-normal text-[10px] text-gray-600">(Deployed at scale, In production)</div>
            </th>
            <th className={`${shCustomerInfo} ${thBase} min-w-[180px]`}>
              <div>Other Key Insights</div>
              <div className="font-normal text-[10px] text-gray-600">(Such as Linux + RTOS coexistence requirement, Zonal vs domain)</div>
            </th>
            <th className={`${shContact} ${thBase} min-w-[130px]`}>Key Contact Person</th>
            <th className={`${shContact} ${thBase} min-w-[120px]`}>Designation / Role</th>
            <th className={`${shContact} ${thBase} min-w-[160px]`}>
              <div>Function / Department</div>
              <div className="font-normal text-[10px] text-gray-600">(E/E Architecture, Platform Software)</div>
            </th>
            <th className={`${shContact} ${thBase} min-w-[140px]`}>Email Address</th>
            <th className={`${shContact} ${thBase} min-w-[140px]`}>Phone/WhatsApp Number</th>
            <th className={`${shContact} ${thBase} min-w-[130px]`}>LinkedIn Profile</th>
            <th className={`${shContact} ${thBase} min-w-[120px]`}>Website URL</th>
            <th className={`${shContact} ${thBase} min-w-[120px]`}>Location</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((c, i) => (
            <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className={`${cell} font-medium`}>{c.customerName}</td>
              <td className={cell}>{c.companyName}</td>
              <td className={cell}>{c.customerType}</td>
              <td className={cell}>{c.primaryProgramFocus}</td>
              <td className={cell}>{c.virtualizationStatus}</td>
              <td className={cell}>{c.otherKeyInsights}</td>
              <td className={cell}>{c.keyContactPerson}</td>
              <td className={cell}>{c.designationRole}</td>
              <td className={cell}>{c.functionDepartment}</td>
              <td className={cellLink}><a href={`mailto:${c.emailAddress}`}>{c.emailAddress}</a></td>
              <td className={cell}>{c.phone}</td>
              <td className={cellLink}><a href={`https://${c.linkedIn}`} target="_blank" rel="noopener noreferrer">{c.linkedIn}</a></td>
              <td className={cellLink}><a href={`https://${c.websiteUrl}`} target="_blank" rel="noopener noreferrer">{c.websiteUrl}</a></td>
              <td className={cell}>{c.location}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ── Proposition 2 ─────────────────────────────────────────────
function Proposition2Table() {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={6} className={`${hCustomerInfo} border border-gray-300 px-3 py-2 text-center text-sm font-bold text-black`}>Customer Information</th>
            <th colSpan={8} className={`${hContact} border border-gray-300 px-3 py-2 text-center text-sm font-bold text-black`}>Contact Details</th>
            <th colSpan={3} className={`${hTechDrivers} border border-gray-300 px-3 py-2 text-center text-sm font-bold text-white`}>Technology Drivers & Risk Drivers</th>
            <th colSpan={3} className={`${hBuying} border border-gray-300 px-3 py-2 text-center text-sm font-bold text-black`}>Buying Center & Purchasing Behaviour</th>
          </tr>
          <tr>
            {/* Customer Information */}
            <th className={`${shCustomerInfo} ${thBase} min-w-[120px]`}>Customer Name</th>
            <th className={`${shCustomerInfo} ${thBase} min-w-[130px]`}>Company Name</th>
            <th className={`${shCustomerInfo} ${thBase} min-w-[160px]`}>
              <div>Customer Type of Business</div>
              <div className="font-normal text-[10px] text-gray-600">(Automotive OEMs, Tier-1 System Integration)</div>
            </th>
            <th className={`${shCustomerInfo} ${thBase} min-w-[150px]`}>
              <div>Primary Program Focus</div>
              <div className="font-normal text-[10px] text-gray-600">(Zonal Controller, Domain Controller)</div>
            </th>
            <th className={`${shCustomerInfo} ${thBase} min-w-[170px]`}>
              <div>Virtualization / Hypervisor Usage Status</div>
              <div className="font-normal text-[10px] text-gray-600">(Deployed at scale, In production)</div>
            </th>
            <th className={`${shCustomerInfo} ${thBase} min-w-[180px]`}>
              <div>Other Key Insights</div>
              <div className="font-normal text-[10px] text-gray-600">(Such as Linux + RTOS coexistence requirement, Zonal vs domain)</div>
            </th>
            {/* Contact Details */}
            <th className={`${shContact} ${thBase} min-w-[130px]`}>Key Contact Person</th>
            <th className={`${shContact} ${thBase} min-w-[120px]`}>Designation / Role</th>
            <th className={`${shContact} ${thBase} min-w-[160px]`}>
              <div>Function / Department</div>
              <div className="font-normal text-[10px] text-gray-600">(E/E Architecture, Platform Software)</div>
            </th>
            <th className={`${shContact} ${thBase} min-w-[140px]`}>Email Address</th>
            <th className={`${shContact} ${thBase} min-w-[140px]`}>Phone/WhatsApp Number</th>
            <th className={`${shContact} ${thBase} min-w-[130px]`}>LinkedIn Profile</th>
            <th className={`${shContact} ${thBase} min-w-[120px]`}>Website URL</th>
            <th className={`${shContact} ${thBase} min-w-[120px]`}>Location</th>
            {/* Technology Drivers */}
            <th className={`${shTech} ${thBase} min-w-[170px]`}>
              <div>Primary Drivers</div>
              <div className="font-normal text-[10px] text-gray-600">(ECU consolidation, Mixed-criticality isolation, Compute)</div>
            </th>
            <th className={`${shTech} ${thBase} min-w-[160px]`}>
              <div>Pain Point Category</div>
              <div className="font-normal text-[10px] text-gray-600">(Integration complexity, Boot time, etc.)</div>
            </th>
            <th className={`${shTech} ${thBase} min-w-[160px]`}>
              <div>Recent Triggers / Events</div>
              <div className="font-normal text-[10px] text-gray-600">(New SoC adoption, New...)</div>
            </th>
            {/* Buying Center */}
            <th className={`${shBuying} ${thBase} min-w-[170px]`}>
              <div>Decision Makers</div>
              <div className="font-normal text-[10px] text-gray-600">(Head of Platform Software, Chief/Lead)</div>
            </th>
            <th className={`${shBuying} ${thBase} min-w-[160px]`}>
              <div>Procurement Method</div>
              <div className="font-normal text-[10px] text-gray-600">(Project-based SOW, Retainer (monthly))</div>
            </th>
            <th className={`${shBuying} ${thBase} min-w-[170px]`}>Budget Levels and Sales Cycle Estimate</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((c, i) => (
            <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className={`${cell} font-medium`}>{c.customerName}</td>
              <td className={cell}>{c.companyName}</td>
              <td className={cell}>{c.customerType}</td>
              <td className={cell}>{c.primaryProgramFocus}</td>
              <td className={cell}>{c.virtualizationStatus}</td>
              <td className={cell}>{c.otherKeyInsights}</td>
              <td className={cell}>{c.keyContactPerson}</td>
              <td className={cell}>{c.designationRole}</td>
              <td className={cell}>{c.functionDepartment}</td>
              <td className={cellLink}><a href={`mailto:${c.emailAddress}`}>{c.emailAddress}</a></td>
              <td className={cell}>{c.phone}</td>
              <td className={cellLink}><a href={`https://${c.linkedIn}`} target="_blank" rel="noopener noreferrer">{c.linkedIn}</a></td>
              <td className={cellLink}><a href={`https://${c.websiteUrl}`} target="_blank" rel="noopener noreferrer">{c.websiteUrl}</a></td>
              <td className={cell}>{c.location}</td>
              <td className={cell}>{c.primaryDrivers}</td>
              <td className={cell}>{c.painPointCategory}</td>
              <td className={cell}>{c.recentTriggers}</td>
              <td className={cell}>{c.decisionMakers}</td>
              <td className={cell}>{c.procurementMethod}</td>
              <td className={cell}>{c.budgetLevels}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ── Proposition 3 ─────────────────────────────────────────────
function Proposition3Table() {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={6} className={`${hCustomerInfo} border border-gray-300 px-3 py-2 text-center text-sm font-bold text-black`}>Customer Information</th>
            <th colSpan={8} className={`${hContact} border border-gray-300 px-3 py-2 text-center text-sm font-bold text-black`}>Contact Details</th>
            <th colSpan={3} className={`${hTechDrivers} border border-gray-300 px-3 py-2 text-center text-sm font-bold text-white`}>Technology Drivers & Risk Drivers</th>
            <th colSpan={3} className={`${hBuying} border border-gray-300 px-3 py-2 text-center text-sm font-bold text-black`}>Buying Center & Purchasing Behaviour</th>
            <th colSpan={3} className={`${hService} border border-gray-300 px-3 py-2 text-center text-sm font-bold text-black`}>Service Requirements</th>
            <th colSpan={2} className={`${hCmi} border border-gray-300 px-3 py-2 text-center text-sm font-bold text-black`}>CMI Insights</th>
          </tr>
          <tr>
            {/* Customer Information */}
            <th className={`${shCustomerInfo} ${thBase} min-w-[120px]`}>Customer Name</th>
            <th className={`${shCustomerInfo} ${thBase} min-w-[130px]`}>Company Name</th>
            <th className={`${shCustomerInfo} ${thBase} min-w-[160px]`}>
              <div>Customer Type of Business</div>
              <div className="font-normal text-[10px] text-gray-600">(Automotive OEMs, Tier-1 System Integration)</div>
            </th>
            <th className={`${shCustomerInfo} ${thBase} min-w-[150px]`}>
              <div>Primary Program Focus</div>
              <div className="font-normal text-[10px] text-gray-600">(Zonal Controller, Domain Controller)</div>
            </th>
            <th className={`${shCustomerInfo} ${thBase} min-w-[170px]`}>
              <div>Virtualization / Hypervisor Usage Status</div>
              <div className="font-normal text-[10px] text-gray-600">(Deployed at scale, In production)</div>
            </th>
            <th className={`${shCustomerInfo} ${thBase} min-w-[180px]`}>
              <div>Other Key Insights</div>
              <div className="font-normal text-[10px] text-gray-600">(Such as Linux + RTOS coexistence requirement, Zonal vs domain)</div>
            </th>
            {/* Contact Details */}
            <th className={`${shContact} ${thBase} min-w-[130px]`}>Key Contact Person</th>
            <th className={`${shContact} ${thBase} min-w-[120px]`}>Designation / Role</th>
            <th className={`${shContact} ${thBase} min-w-[160px]`}>
              <div>Function / Department</div>
              <div className="font-normal text-[10px] text-gray-600">(E/E Architecture, Platform Software)</div>
            </th>
            <th className={`${shContact} ${thBase} min-w-[140px]`}>Email Address</th>
            <th className={`${shContact} ${thBase} min-w-[140px]`}>Phone/WhatsApp Number</th>
            <th className={`${shContact} ${thBase} min-w-[130px]`}>LinkedIn Profile</th>
            <th className={`${shContact} ${thBase} min-w-[120px]`}>Website URL</th>
            <th className={`${shContact} ${thBase} min-w-[120px]`}>Location</th>
            {/* Technology Drivers */}
            <th className={`${shTech} ${thBase} min-w-[170px]`}>
              <div>Primary Drivers</div>
              <div className="font-normal text-[10px] text-gray-600">(ECU consolidation, Mixed-criticality isolation, Compute)</div>
            </th>
            <th className={`${shTech} ${thBase} min-w-[160px]`}>
              <div>Pain Point Category</div>
              <div className="font-normal text-[10px] text-gray-600">(Integration complexity, Boot time, etc.)</div>
            </th>
            <th className={`${shTech} ${thBase} min-w-[160px]`}>
              <div>Recent Triggers / Events</div>
              <div className="font-normal text-[10px] text-gray-600">(New SoC adoption, New...)</div>
            </th>
            {/* Buying Center */}
            <th className={`${shBuying} ${thBase} min-w-[170px]`}>
              <div>Decision Makers</div>
              <div className="font-normal text-[10px] text-gray-600">(Head of Platform Software, Chief/Lead)</div>
            </th>
            <th className={`${shBuying} ${thBase} min-w-[160px]`}>
              <div>Procurement Method</div>
              <div className="font-normal text-[10px] text-gray-600">(Project-based SOW, Retainer (monthly))</div>
            </th>
            <th className={`${shBuying} ${thBase} min-w-[170px]`}>Budget Levels and Sales Cycle Estimate</th>
            {/* Service Requirements */}
            <th className={`${shService} ${thBase} min-w-[170px]`}>
              <div>Service Type Required</div>
              <div className="font-normal text-[10px] text-gray-600">(Architecture & partitioning strategy)</div>
            </th>
            <th className={`${shService} ${thBase} min-w-[150px]`}>
              <div>Contract Duration Preference</div>
              <div className="font-normal text-[10px] text-gray-600">(Monthly/Yearly)</div>
            </th>
            <th className={`${shService} ${thBase} min-w-[160px]`}>Tooling / Technology Expectations</th>
            {/* CMI Insights */}
            <th className={`${shCmi} ${thBase} min-w-[180px]`}>
              <div>Customer Benchmarking Summary</div>
              <div className="font-normal text-[10px] text-gray-600">(Potential Customers)</div>
            </th>
            <th className={`${shCmi} ${thBase} min-w-[180px]`}>Additional Comments / Notes By CMI team</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((c, i) => (
            <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className={`${cell} font-medium`}>{c.customerName}</td>
              <td className={cell}>{c.companyName}</td>
              <td className={cell}>{c.customerType}</td>
              <td className={cell}>{c.primaryProgramFocus}</td>
              <td className={cell}>{c.virtualizationStatus}</td>
              <td className={cell}>{c.otherKeyInsights}</td>
              <td className={cell}>{c.keyContactPerson}</td>
              <td className={cell}>{c.designationRole}</td>
              <td className={cell}>{c.functionDepartment}</td>
              <td className={cellLink}><a href={`mailto:${c.emailAddress}`}>{c.emailAddress}</a></td>
              <td className={cell}>{c.phone}</td>
              <td className={cellLink}><a href={`https://${c.linkedIn}`} target="_blank" rel="noopener noreferrer">{c.linkedIn}</a></td>
              <td className={cellLink}><a href={`https://${c.websiteUrl}`} target="_blank" rel="noopener noreferrer">{c.websiteUrl}</a></td>
              <td className={cell}>{c.location}</td>
              <td className={cell}>{c.primaryDrivers}</td>
              <td className={cell}>{c.painPointCategory}</td>
              <td className={cell}>{c.recentTriggers}</td>
              <td className={cell}>{c.decisionMakers}</td>
              <td className={cell}>{c.procurementMethod}</td>
              <td className={cell}>{c.budgetLevels}</td>
              <td className={cell}>{c.serviceTypeRequired}</td>
              <td className={cell}>{c.contractDuration}</td>
              <td className={cell}>{c.toolingExpectations}</td>
              <td className={cell}>{c.benchmarkingSummary}</td>
              <td className={cell}>{c.additionalNotes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ── Main component ────────────────────────────────────────────
interface CustomerIntelligenceDatabaseProps {
  title?: string
  height?: number
}

export default function CustomerIntelligenceDatabase({ title }: CustomerIntelligenceDatabaseProps) {
  const [openProposition, setOpenProposition] = useState<number | null>(1)

  const toggleProposition = (num: number) => {
    setOpenProposition(openProposition === num ? null : num)
  }

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-black mb-6">{title || 'Customer Intelligence Database'}</h2>

      <Proposition
        title="Proposition 1 - Basic"
        isOpen={openProposition === 1}
        onToggle={() => toggleProposition(1)}
      >
        <Proposition1Table />
      </Proposition>

      <Proposition
        title="Proposition 2 - Advanced"
        isOpen={openProposition === 2}
        onToggle={() => toggleProposition(2)}
      >
        <Proposition2Table />
      </Proposition>

      <Proposition
        title="Proposition 3 - Premium"
        isOpen={openProposition === 3}
        onToggle={() => toggleProposition(3)}
      >
        <Proposition3Table />
      </Proposition>
    </div>
  )
}
