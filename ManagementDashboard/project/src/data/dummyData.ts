/**
 * Dojo 2.0 — Monthly Management Review Digital Dashboard
 * Data aligned to vendor scope: Manpower Planning, Defect/Rejection/Cause,
 * Training Plan vs Adherence (TTT & Refresher), Action Plan & Progress Monitoring.
 */

export const reviewPeriod = 'FY 2024-25';
export const plantName = 'Dojo 2.0';

export const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Work areas / stations under management review */
export const departments = [
  'Brazing & Welding',
  'Final Inspection',
  'PDI',
  'Assembly Line',
  'Material Handling',
  'Dojo Training',
] as const;

export const ctqStations = ['CTQ-BRZ-01', 'CTQ-WLD-02', 'CTQ-FI-03', 'PDI-01', 'PDI-02', 'MH-DOCK'];

export const departmentColors: Record<string, string> = {
  'Brazing & Welding': '#f97316',
  'Final Inspection': '#3b82f6',
  PDI: '#22c55e',
  'Assembly Line': '#eab308',
  'Material Handling': '#06b6d4',
  'Dojo Training': '#8b5cf6',
};

const deptShort = (d: string) =>
  d === 'Brazing & Welding' ? 'Braz/Wld' :
  d === 'Final Inspection' ? 'Fin Insp' :
  d === 'Assembly Line' ? 'Assembly' :
  d === 'Material Handling' ? 'Mat Hdlg' :
  d === 'Dojo Training' ? 'Training' : d;

// —— Management review KPI summary ——
export const kpiData = {
  totalEmployees: 286,
  presentToday: 268,
  absenteePercent: 6.3,
  attritionPercent: 2.8,
  productionEfficiency: 64.2,
  openActionPlans: 11,
  trainingCompletion: 82.4,
  defectRate: 1.9,
};

// —— Man Power Planning: Absenteeism trend ——
export const absenteeTrend = [
  { month: 'Jan', absentee: 7.2, target: 6.0 },
  { month: 'Feb', absentee: 6.8, target: 6.0 },
  { month: 'Mar', absentee: 8.1, target: 6.0 },
  { month: 'Apr', absentee: 7.5, target: 6.0 },
  { month: 'May', absentee: 6.3, target: 6.0 },
  { month: 'Jun', absentee: 5.9, target: 6.0 },
  { month: 'Jul', absentee: 6.1, target: 6.0 },
  { month: 'Aug', absentee: 7.0, target: 6.0 },
  { month: 'Sep', absentee: 6.5, target: 6.0 },
  { month: 'Oct', absentee: 5.7, target: 6.0 },
  { month: 'Nov', absentee: 6.0, target: 6.0 },
  { month: 'Dec', absentee: 5.4, target: 6.0 },
];

// —— Attrition trend (voluntary / involuntary exits) ——
export const attritionData = [
  { month: 'Jan', voluntary: 2, involuntary: 0 },
  { month: 'Feb', voluntary: 1, involuntary: 1 },
  { month: 'Mar', voluntary: 3, involuntary: 0 },
  { month: 'Apr', voluntary: 2, involuntary: 0 },
  { month: 'May', voluntary: 1, involuntary: 0 },
  { month: 'Jun', voluntary: 2, involuntary: 1 },
  { month: 'Jul', voluntary: 1, involuntary: 0 },
  { month: 'Aug', voluntary: 2, involuntary: 0 },
  { month: 'Sep', voluntary: 1, involuntary: 0 },
  { month: 'Oct', voluntary: 0, involuntary: 1 },
  { month: 'Nov', voluntary: 2, involuntary: 0 },
  { month: 'Dec', voluntary: 1, involuntary: 0 },
];

// —— Manpower by work area (CTQ / PDI / support) ——
export const deptManpower = [
  { name: 'Brazing & Welding', value: 72, color: '#f97316' },
  { name: 'Final Inspection', value: 48, color: '#3b82f6' },
  { name: 'PDI', value: 54, color: '#22c55e' },
  { name: 'Assembly Line', value: 62, color: '#eab308' },
  { name: 'Material Handling', value: 34, color: '#06b6d4' },
  { name: 'Dojo Training', value: 16, color: '#8b5cf6' },
];

// —— Buffer manpower: plan vs actual (monthly review metric) ——
export const bufferManpowerTrend = months.map((m, i) => ({
  month: m,
  planned: 24,
  actual: [22, 21, 19, 20, 23, 24, 22, 21, 20, 22, 23, 24][i],
  shortage: [2, 3, 5, 4, 1, 0, 2, 3, 4, 2, 1, 0][i],
}));

// —— Manpower planning: sanctioned vs actual by work area ——
export const manpowerPlan = [
  { department: 'Brazing & Welding', sanctioned: 78, actual: 72, vacant: 6, contract: 8 },
  { department: 'Final Inspection', sanctioned: 52, actual: 48, vacant: 4, contract: 4 },
  { department: 'PDI', sanctioned: 58, actual: 54, vacant: 4, contract: 6 },
  { department: 'Assembly Line', sanctioned: 68, actual: 62, vacant: 6, contract: 10 },
  { department: 'Material Handling', sanctioned: 38, actual: 34, vacant: 4, contract: 5 },
  { department: 'Dojo Training', sanctioned: 18, actual: 16, vacant: 2, contract: 0 },
];

export const monthlyStrengthTrend = months.map((m, i) => ({
  month: m,
  actual: [278, 280, 275, 282, 286, 284, 283, 285, 286, 287, 286, 286][i],
  sanctioned: 312,
  contract: [28, 29, 27, 30, 33, 32, 31, 32, 33, 33, 33, 33][i],
}));

// —— Internal rejection trend (in-process / CTQ stations) ——
export const rejectionTrend = [
  { month: 'Jan', rejection: 2.4, target: 2.0 },
  { month: 'Feb', rejection: 2.1, target: 2.0 },
  { month: 'Mar', rejection: 2.6, target: 2.0 },
  { month: 'Apr', rejection: 2.2, target: 2.0 },
  { month: 'May', rejection: 1.9, target: 2.0 },
  { month: 'Jun', rejection: 1.7, target: 2.0 },
  { month: 'Jul', rejection: 1.8, target: 2.0 },
  { month: 'Aug', rejection: 2.0, target: 2.0 },
  { month: 'Sep', rejection: 1.6, target: 2.0 },
  { month: 'Oct', rejection: 1.5, target: 2.0 },
  { month: 'Nov', rejection: 1.4, target: 2.0 },
  { month: 'Dec', rejection: 1.3, target: 2.0 },
];

// —— Customer defect trend (field / PDI escapes) ——
export const customerComplaintsTrend = [
  { month: 'Jan', complaints: 8, resolved: 6 },
  { month: 'Feb', complaints: 6, resolved: 5 },
  { month: 'Mar', complaints: 9, resolved: 7 },
  { month: 'Apr', complaints: 7, resolved: 6 },
  { month: 'May', complaints: 5, resolved: 5 },
  { month: 'Jun', complaints: 4, resolved: 4 },
  { month: 'Jul', complaints: 6, resolved: 5 },
  { month: 'Aug', complaints: 5, resolved: 4 },
  { month: 'Sep', complaints: 4, resolved: 4 },
  { month: 'Oct', complaints: 3, resolved: 3 },
  { month: 'Nov', complaints: 4, resolved: 3 },
  { month: 'Dec', complaints: 2, resolved: 2 },
];

// —— Training plan vs adherence by work area ——
export const trainingAdherence = [
  { department: 'Brazing & Welding', planned: 12, completed: 10 },
  { department: 'Final Inspection', planned: 10, completed: 9 },
  { department: 'PDI', planned: 11, completed: 10 },
  { department: 'Assembly Line', planned: 8, completed: 6 },
  { department: 'Material Handling', planned: 9, completed: 8 },
  { department: 'Dojo Training', planned: 14, completed: 12 },
];

// —— Multi-skilled manpower (L1 / L2 / L3 per scope skill matrix) ——
export const multiSkillData = departments.map((dept, i) => ({
  department: deptShort(dept),
  level1: [18, 14, 16, 22, 10, 4][i],
  level2: [12, 10, 11, 14, 6, 3][i],
  level3: [6, 8, 7, 5, 3, 2][i],
}));

// —— Action plan (strategy) status for monthly review ——
export const actionPlanDonut = [
  { name: 'Completed', value: 24, color: '#22c55e' },
  { name: 'In Progress', value: 18, color: '#3b82f6' },
  { name: 'Open', value: 11, color: '#f97316' },
  { name: 'Delayed', value: 5, color: '#ef4444' },
];

// —— Operators on CTQ / PDI stations (skill evaluation & access ID context) ——
const operatorNames = [
  'Rahul Sharma', 'Priya Patel', 'Amit Kumar', 'Sunita Verma', 'Raj Malhotra',
  'Anita Singh', 'Deepak Joshi', 'Kavita Rao', 'Vijay Nair', 'Meena Gupta',
  'Suresh Iyer', 'Pooja Mehta', 'Arun Das', 'Rekha Bose', 'Manoj Tiwari',
];
const designations = ['CTQ Operator', 'PDI Inspector', 'Welder', 'Brazing Operator', 'Skill Assessor', 'Line Leader'];
const statuses = ['Present', 'Absent', 'On Leave', 'Skill Re-Eval Due'];

export const employeeList = Array.from({ length: 48 }, (_, i) => ({
  id: `DOJO${String(1001 + i).padStart(4, '0')}`,
  name: operatorNames[i % operatorNames.length],
  department: departments[i % departments.length],
  designation: designations[i % designations.length],
  status: statuses[i % 13 === 0 ? 1 : i % 17 === 0 ? 2 : i % 23 === 0 ? 3 : 0],
  shift: ['A', 'B', 'C'][i % 3],
  attendance: +(94 + (i % 6) * 0.8).toFixed(1),
  station: ctqStations[i % ctqStations.length],
  skillLevel: ['L1', 'L2', 'L3', 'L4'][i % 4],
}));

// —— Attrition summary (monthly management review table) ——
export const attritionSummary = [
  { month: 'Jan', joined: 6, resigned: 2, terminated: 0, net: 4, attritionRate: 2.4 },
  { month: 'Feb', joined: 4, resigned: 2, terminated: 1, net: 1, attritionRate: 2.1 },
  { month: 'Mar', joined: 5, resigned: 3, terminated: 0, net: 2, attritionRate: 3.1 },
  { month: 'Apr', joined: 7, resigned: 2, terminated: 0, net: 5, attritionRate: 2.0 },
  { month: 'May', joined: 5, resigned: 1, terminated: 0, net: 4, attritionRate: 1.8 },
  { month: 'Jun', joined: 6, resigned: 2, terminated: 1, net: 3, attritionRate: 2.5 },
  { month: 'Jul', joined: 4, resigned: 1, terminated: 0, net: 3, attritionRate: 1.6 },
  { month: 'Aug', joined: 5, resigned: 2, terminated: 0, net: 3, attritionRate: 2.2 },
  { month: 'Sep', joined: 3, resigned: 1, terminated: 0, net: 2, attritionRate: 1.4 },
  { month: 'Oct', joined: 4, resigned: 1, terminated: 1, net: 2, attritionRate: 1.9 },
  { month: 'Nov', joined: 6, resigned: 2, terminated: 0, net: 4, attritionRate: 2.3 },
  { month: 'Dec', joined: 3, resigned: 1, terminated: 0, net: 2, attritionRate: 1.2 },
];

// —— Defect trend & cause summary (CTQ / process defects) ——
export const defectRootCause = [
  { id: 'DEF001', category: 'Brazing', description: 'Incomplete braze fill', root: 'Heat profile deviation', machine: 'CTQ-BRZ-01', count: 18, action: 'Brazing parameter SOP update', status: 'In Progress' },
  { id: 'DEF002', category: 'Welding', description: 'Weld spatter on CTQ face', root: 'Shielding gas flow low', machine: 'CTQ-WLD-02', count: 14, action: 'Gas flow interlock check', status: 'Open' },
  { id: 'DEF003', category: 'Final Inspection', description: 'Missed visual defect', root: 'Inspection method not followed', machine: 'CTQ-FI-03', count: 11, action: 'AR/VR Final Insp refresher', status: 'In Progress' },
  { id: 'DEF004', category: 'PDI', description: 'Wrong torque sequence logged', root: 'Access ID not validated at PDI', machine: 'PDI-01', count: 9, action: 'Man-machine interlink at PDI gate', status: 'Open' },
  { id: 'DEF005', category: 'Material Handling', description: 'Critical part scratch', root: 'Electronic guide not used', machine: 'MH-DOCK', count: 7, action: 'Material handling device rollout', status: 'Resolved' },
  { id: 'DEF006', category: 'Assembly', description: 'Fastener torque out of spec', root: 'Tool calibration overdue', machine: 'ASM-L04', count: 12, action: 'Calibration schedule adherence', status: 'In Progress' },
  { id: 'DEF007', category: 'Brazing', description: 'Flux residue', root: 'Cleaning step skipped', machine: 'CTQ-BRZ-01', count: 8, action: 'Poka-yoke at cleaning station', status: 'Resolved' },
  { id: 'DEF008', category: 'PDI', description: 'Customer complaint — leak test fail', root: 'PDI sampling gap', machine: 'PDI-02', count: 6, action: '100% leak test for CTQ batch', status: 'Open' },
];

// —— Training plan vs adherence (Dojo digital tools & e-learning) ——
const trainingTopics = [
  'AR/VR — Brazing & Welding (CTQ)',
  'AR/VR — Final Inspection Methods',
  'Fire & Safety VR Module',
  'Material Handling — Electronic Device',
  'E-Learning Skill Evaluation',
  'Train the Trainer — CTQ Process',
  'Refresher — PDI Gate Checks',
  'Access ID & Man-Machine Interlink',
];

export const trainingRecords = [
  { id: 'TRN101', topic: trainingTopics[0], department: 'Brazing & Welding', trainer: 'R. Kumar (Master Trainer)', planned: 'Apr', actual: 'Apr', participants: 18, score: '88%', status: 'Completed' },
  { id: 'TRN102', topic: trainingTopics[1], department: 'Final Inspection', trainer: 'S. Patel', planned: 'Apr', actual: 'May', participants: 14, score: '91%', status: 'Completed' },
  { id: 'TRN103', topic: trainingTopics[2], department: 'Dojo Training', trainer: 'A. Verma', planned: 'May', actual: 'May', participants: 42, score: '94%', status: 'Completed' },
  { id: 'TRN104', topic: trainingTopics[3], department: 'Material Handling', trainer: 'M. Gupta', planned: 'May', actual: '-', participants: 12, score: '-', status: 'Pending' },
  { id: 'TRN105', topic: trainingTopics[4], department: 'PDI', trainer: 'E-Learning Module', planned: 'Jun', actual: 'Jun', participants: 22, score: '86%', status: 'Completed' },
  { id: 'TRN106', topic: trainingTopics[5], department: 'Brazing & Welding', trainer: 'P. Singh', planned: 'Jun', actual: 'Jun', participants: 6, score: '92%', status: 'Completed' },
  { id: 'TRN107', topic: trainingTopics[6], department: 'PDI', trainer: 'K. Rao', planned: 'Jul', actual: '-', participants: 16, score: '-', status: 'In Progress' },
  { id: 'TRN108', topic: trainingTopics[7], department: 'Final Inspection', trainer: 'R. Kumar', planned: 'Jul', actual: '-', participants: 10, score: '-', status: 'Pending' },
  { id: 'TRN109', topic: trainingTopics[0], department: 'Assembly Line', trainer: 'S. Patel', planned: 'Aug', actual: '-', participants: 8, score: '-', status: 'Pending' },
  { id: 'TRN110', topic: trainingTopics[4], department: 'Assembly Line', trainer: 'E-Learning Module', planned: 'Aug', actual: 'Aug', participants: 20, score: '79%', status: 'Completed' },
  { id: 'TRN111', topic: trainingTopics[2], department: 'Material Handling', trainer: 'A. Verma', planned: 'Sep', actual: '-', participants: 15, score: '-', status: 'In Progress' },
  { id: 'TRN112', topic: trainingTopics[1], department: 'PDI', trainer: 'S. Patel', planned: 'Sep', actual: 'Sep', participants: 12, score: '90%', status: 'Completed' },
];

// —— Action plan (strategy) — management review commitments ——
export const actionPlans = [
  { id: 'AP001', problem: 'Absenteeism > 8% on Brazing CTQ shift', rootCause: 'Buffer manpower not deployed', owner: 'Priya Patel', target: '2024-06-30', status: 'In Progress', priority: 'High', completion: 70 },
  { id: 'AP002', problem: 'Internal rejection on CTQ-WLD-02', rootCause: 'Welding skill matrix not updated post training', owner: 'Amit Kumar', target: '2024-07-15', status: 'In Progress', priority: 'High', completion: 55 },
  { id: 'AP003', problem: 'Training adherence below 80% in Assembly', rootCause: 'Production peak — sessions deferred', owner: 'Raj Malhotra', target: '2024-06-15', status: 'Delayed', priority: 'Medium', completion: 40 },
  { id: 'AP004', problem: 'Customer defect — PDI leak test escape', rootCause: 'Sampling plan inadequate for CTQ batch', owner: 'Sunita Verma', target: '2024-05-31', status: 'Completed', priority: 'High', completion: 100 },
  { id: 'AP005', problem: 'Multi-skill coverage below 65% target', rootCause: 'L3 certification backlog at Final Insp', owner: 'Deepak Joshi', target: '2024-08-01', status: 'In Progress', priority: 'High', completion: 48 },
  { id: 'AP006', problem: 'Buffer manpower shortage in May review', rootCause: 'Contract pool not activated', owner: 'Kavita Rao', target: '2024-07-01', status: 'Open', priority: 'High', completion: 15 },
  { id: 'AP007', problem: 'Access ID validation gaps at PDI gate', rootCause: 'Man-machine interlink not live on PDI-02', owner: 'Vijay Nair', target: '2024-09-01', status: 'In Progress', priority: 'High', completion: 35 },
  { id: 'AP008', problem: 'AR/VR Final Inspection uptake low', rootCause: 'Headset availability in 2nd shift', owner: 'Anita Singh', target: '2024-06-20', status: 'Completed', priority: 'Medium', completion: 100 },
  { id: 'AP009', problem: 'Material handling incidents on critical parts', rootCause: 'Electronic guide not mandatory in system', owner: 'Manoj Tiwari', target: '2024-07-30', status: 'Delayed', priority: 'High', completion: 30 },
  { id: 'AP010', problem: 'Fire & Safety VR refresher overdue', rootCause: 'Annual calendar slip', owner: 'Suresh Iyer', target: '2024-06-10', status: 'Completed', priority: 'High', completion: 100 },
  { id: 'AP011', problem: 'Management cause — Machine category highest', rootCause: 'PM schedule not linked to CTQ downtime', owner: 'Pooja Mehta', target: '2024-08-15', status: 'Open', priority: 'Medium', completion: 20 },
];

// —— Progress monitoring (monthly review scorecard by area) ——
export const progressMonitoring = [
  { department: 'Brazing & Welding', reviewer: 'Plant Head — Ops', totalItems: 14, completed: 11, delayed: 1, score: 86.5, trend: '+2.4' },
  { department: 'Final Inspection', reviewer: 'QA Head — CTQ', totalItems: 12, completed: 10, delayed: 0, score: 91.2, trend: '+3.1' },
  { department: 'PDI', reviewer: 'PDI Section Lead', totalItems: 13, completed: 9, delayed: 2, score: 78.4, trend: '-1.2' },
  { department: 'Assembly Line', reviewer: 'Assembly Manager', totalItems: 10, completed: 7, delayed: 1, score: 82.0, trend: '+0.8' },
  { department: 'Material Handling', reviewer: 'Logistics Head', totalItems: 9, completed: 8, delayed: 0, score: 94.1, trend: '+4.0' },
  { department: 'Dojo Training', reviewer: 'Training Centre Head', totalItems: 16, completed: 14, delayed: 1, score: 88.7, trend: '+1.5' },
];

// —— Train the Trainers (TTT program) ——
export const trainerData = [
  { id: 'TTT001', name: 'R. Kumar', department: 'Brazing & Welding', certifications: 6, sessionsPlanned: 10, sessionsCompleted: 9, avgScore: 91, status: 'Active' },
  { id: 'TTT002', name: 'S. Patel', department: 'Final Inspection', certifications: 5, sessionsPlanned: 8, sessionsCompleted: 8, avgScore: 89, status: 'Active' },
  { id: 'TTT003', name: 'A. Verma', department: 'Dojo Training', certifications: 7, sessionsPlanned: 12, sessionsCompleted: 11, avgScore: 93, status: 'Active' },
  { id: 'TTT004', name: 'P. Singh', department: 'PDI', certifications: 4, sessionsPlanned: 6, sessionsCompleted: 5, avgScore: 84, status: 'Active' },
  { id: 'TTT005', name: 'M. Gupta', department: 'Material Handling', certifications: 3, sessionsPlanned: 5, sessionsCompleted: 3, avgScore: 76, status: 'Inactive' },
];

// —— Refresher trainings (mandatory cycles per Dojo scope) ——
export const refresherData = [
  { id: 'RFR201', topic: 'Fire & Safety VR', department: 'All Areas', lastDone: 'Dec', nextDue: 'Jun', participants: 52, status: 'Completed', frequency: 'Half-Yearly' },
  { id: 'RFR202', topic: 'AR/VR — Brazing & Welding CTQ', department: 'Brazing & Welding', lastDone: 'Mar', nextDue: 'Sep', participants: 20, status: 'Scheduled', frequency: 'Half-Yearly' },
  { id: 'RFR203', topic: 'Final Inspection Method Refresh', department: 'Final Inspection', lastDone: 'Feb', nextDue: 'Aug', participants: 16, status: 'Overdue', frequency: 'Half-Yearly' },
  { id: 'RFR204', topic: 'PDI Gate & Access ID Check', department: 'PDI', lastDone: 'May', nextDue: 'Nov', participants: 18, status: 'Completed', frequency: 'Half-Yearly' },
  { id: 'RFR205', topic: 'Material Handling — Critical Parts', department: 'Material Handling', lastDone: 'Jan', nextDue: 'Jul', participants: 14, status: 'Scheduled', frequency: 'Quarterly' },
  { id: 'RFR206', topic: '5S — CTQ Workstation', department: 'Brazing & Welding', lastDone: 'Apr', nextDue: 'Oct', participants: 22, status: 'Completed', frequency: 'Quarterly' },
  { id: 'RFR207', topic: 'Skill Matrix Re-Certification', department: 'Assembly Line', lastDone: 'Nov', nextDue: 'May', participants: 24, status: 'Completed', frequency: 'Annually' },
  { id: 'RFR208', topic: 'AR/VR — Final Inspection', department: 'Final Inspection', lastDone: 'Jun', nextDue: 'Dec', participants: 12, status: 'Scheduled', frequency: 'Half-Yearly' },
];

// —— Internal rejection by CTQ station ——
export const machineRejection = months.map((m, i) => ({
  month: m,
  'CTQ-BRZ-01': +([2.1, 1.9, 2.3, 2.0, 1.8, 1.6, 1.7, 1.9, 1.5, 1.4, 1.3, 1.2][i]).toFixed(2),
  'CTQ-WLD-02': +([1.8, 1.6, 2.0, 1.7, 1.5, 1.4, 1.5, 1.6, 1.3, 1.2, 1.1, 1.0][i]).toFixed(2),
  'CTQ-FI-03': +([1.5, 1.4, 1.7, 1.5, 1.3, 1.2, 1.3, 1.4, 1.1, 1.0, 0.9, 0.8][i]).toFixed(2),
  'PDI-01': +([0.9, 0.8, 1.1, 0.9, 0.8, 0.7, 0.8, 0.9, 0.7, 0.6, 0.6, 0.5][i]).toFixed(2),
}));

// —— Skill matrix summary (digital skill evaluation / auto matrix update) ——
export const skillMatrix = departments.map((dept, i) => {
  const total = deptManpower[i].value;
  const target = Math.floor(total * 0.65);
  const actual = [28, 22, 24, 26, 12, 8][i];
  return {
    department: dept,
    totalEmployees: total,
    multiSkilledTarget: target,
    multiSkilledActual: actual,
    level1: multiSkillData[i].level1,
    level2: multiSkillData[i].level2,
    level3: multiSkillData[i].level3,
    gap: Math.max(0, target - actual),
  };
});

// —— Recent activity (management review alerts) ——
export const recentActivities = [
  { id: 1, type: 'alert', message: 'Internal rejection above target on CTQ-WLD-02 — May review', time: '5 min ago', icon: 'alert' },
  { id: 2, type: 'success', message: 'Action Plan AP010 — Fire & Safety VR refresher closed', time: '22 min ago', icon: 'check' },
  { id: 3, type: 'info', message: 'Training TRN108 — Access ID interlink session scheduled', time: '1 hr ago', icon: 'calendar' },
  { id: 4, type: 'warning', message: 'Absenteeism 8.1% in Mar — Brazing CTQ shift above target', time: '2 hr ago', icon: 'warning' },
  { id: 5, type: 'success', message: 'Monthly management review completed — Final Inspection', time: '3 hr ago', icon: 'check' },
  { id: 6, type: 'info', message: 'Buffer manpower pool activated — 4 contract operators', time: '5 hr ago', icon: 'user' },
];

// —— Upcoming trainings (Dojo digital tools calendar) ——
export const upcomingTrainings = [
  { id: 1, topic: 'AR/VR Final Inspection Refresher', date: '2024-06-03', dept: 'Final Inspection', trainer: 'S. Patel' },
  { id: 2, topic: 'E-Learning Skill Evaluation — PDI', date: '2024-06-05', dept: 'PDI', trainer: 'E-Learning Module' },
  { id: 3, topic: 'Fire & Safety VR Drill', date: '2024-06-08', dept: 'All Areas', trainer: 'A. Verma' },
  { id: 4, topic: 'Material Handling — Electronic Device', date: '2024-06-12', dept: 'Material Handling', trainer: 'M. Gupta' },
];
