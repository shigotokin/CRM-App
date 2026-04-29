export type Contact = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  jobTitle: string;
  source: string;
  tags: string[];
  score: number;
  createdAt: string;
};

export type Deal = {
  id: string;
  title: string;
  value: number;
  contactId: string;
  contactName: string;
  stageId: string;
  stageName: string;
  probability: number;
  closeDate: string;
  status: "OPEN" | "WON" | "LOST";
};

export type Stage = {
  id: string;
  name: string;
  color: string;
  order: number;
};

export type Task = {
  id: string;
  title: string;
  type: "CALL" | "EMAIL" | "MEETING" | "FOLLOW_UP" | "DEMO";
  status: "TODO" | "IN_PROGRESS" | "DONE";
  priority: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
  dueDate: string;
  contactName: string;
  dealTitle?: string;
  assignedTo: string;
};

export const stages: Stage[] = [
  { id: "s1", name: "Prospecting",    color: "#6366f1", order: 1 },
  { id: "s2", name: "Qualification",  color: "#f59e0b", order: 2 },
  { id: "s3", name: "Proposal",       color: "#3b82f6", order: 3 },
  { id: "s4", name: "Negotiation",    color: "#8b5cf6", order: 4 },
  { id: "s5", name: "Closed Won",     color: "#10b981", order: 5 },
];

export const contacts: Contact[] = [
  { id: "c1",  firstName: "Budi",    lastName: "Santoso",   email: "budi@acme.co.id",    phone: "081234567890", company: "Acme Corp",       jobTitle: "CEO",             source: "Website",   tags: ["VIP","Enterprise"], score: 90, createdAt: "2026-01-10" },
  { id: "c2",  firstName: "Siti",    lastName: "Rahayu",    email: "siti@tokabisa.com",  phone: "082345678901", company: "Toka Bisa",       jobTitle: "CTO",             source: "Referral",  tags: ["Hot Lead"],         score: 85, createdAt: "2026-01-15" },
  { id: "c3",  firstName: "Andi",    lastName: "Wijaya",    email: "andi@maxtech.id",    phone: "083456789012", company: "MaxTech",         jobTitle: "Head of Sales",   source: "LinkedIn",  tags: ["Warm"],             score: 72, createdAt: "2026-01-20" },
  { id: "c4",  firstName: "Dewi",    lastName: "Kusuma",    email: "dewi@stardata.io",   phone: "084567890123", company: "Star Data",       jobTitle: "CFO",             source: "Event",     tags: ["Enterprise"],       score: 78, createdAt: "2026-02-01" },
  { id: "c5",  firstName: "Reza",    lastName: "Firmansyah",email: "reza@nextgen.co.id", phone: "085678901234", company: "NextGen",         jobTitle: "Product Manager", source: "Cold Call", tags: ["Cold"],             score: 45, createdAt: "2026-02-05" },
  { id: "c6",  firstName: "Lina",    lastName: "Permata",   email: "lina@bluesky.id",    phone: "086789012345", company: "Blue Sky",        jobTitle: "VP Marketing",    source: "Website",   tags: ["Warm"],             score: 67, createdAt: "2026-02-10" },
  { id: "c7",  firstName: "Hendra",  lastName: "Gunawan",   email: "hendra@cybertek.id", phone: "087890123456", company: "CyberTek",        jobTitle: "IT Director",     source: "Referral",  tags: ["VIP"],              score: 88, createdAt: "2026-02-15" },
  { id: "c8",  firstName: "Maya",    lastName: "Indah",     email: "maya@softwave.co.id",phone: "088901234567", company: "SoftWave",        jobTitle: "COO",             source: "LinkedIn",  tags: ["Hot Lead","VIP"],   score: 92, createdAt: "2026-02-20" },
];

export const deals: Deal[] = [
  { id: "d1", title: "Acme - Enterprise License",    value: 150000000, contactId: "c1", contactName: "Budi Santoso",    stageId: "s4", stageName: "Negotiation",   probability: 80, closeDate: "2026-05-30", status: "OPEN" },
  { id: "d2", title: "Toka Bisa - SaaS Platform",    value: 75000000,  contactId: "c2", contactName: "Siti Rahayu",     stageId: "s3", stageName: "Proposal",      probability: 60, closeDate: "2026-06-15", status: "OPEN" },
  { id: "d3", title: "MaxTech - Sales Module",        value: 30000000,  contactId: "c3", contactName: "Andi Wijaya",     stageId: "s2", stageName: "Qualification", probability: 40, closeDate: "2026-06-30", status: "OPEN" },
  { id: "d4", title: "Star Data - Analytics Suite",   value: 200000000, contactId: "c4", contactName: "Dewi Kusuma",     stageId: "s5", stageName: "Closed Won",    probability: 100,closeDate: "2026-04-20", status: "WON"  },
  { id: "d5", title: "NextGen - Starter Pack",        value: 10000000,  contactId: "c5", contactName: "Reza Firmansyah", stageId: "s1", stageName: "Prospecting",   probability: 20, closeDate: "2026-07-15", status: "OPEN" },
  { id: "d6", title: "Blue Sky - Marketing Tools",    value: 55000000,  contactId: "c6", contactName: "Lina Permata",    stageId: "s3", stageName: "Proposal",      probability: 55, closeDate: "2026-06-01", status: "OPEN" },
  { id: "d7", title: "CyberTek - Security Bundle",    value: 120000000, contactId: "c7", contactName: "Hendra Gunawan",  stageId: "s4", stageName: "Negotiation",   probability: 75, closeDate: "2026-05-20", status: "OPEN" },
  { id: "d8", title: "SoftWave - Full Suite",         value: 300000000, contactId: "c8", contactName: "Maya Indah",      stageId: "s2", stageName: "Qualification", probability: 50, closeDate: "2026-07-01", status: "OPEN" },
];

export const tasks: Task[] = [
  { id: "t1", title: "Follow up proposal Acme",       type: "FOLLOW_UP", status: "TODO",        priority: "HIGH",   dueDate: "2026-04-30", contactName: "Budi Santoso",    dealTitle: "Acme - Enterprise License",  assignedTo: "Eko Prasetyo" },
  { id: "t2", title: "Demo call dengan Toka Bisa",    type: "DEMO",      status: "IN_PROGRESS", priority: "HIGH",   dueDate: "2026-04-30", contactName: "Siti Rahayu",     dealTitle: "Toka Bisa - SaaS Platform",  assignedTo: "Eko Prasetyo" },
  { id: "t3", title: "Kirim penawaran ke MaxTech",    type: "EMAIL",     status: "TODO",        priority: "MEDIUM", dueDate: "2026-05-02", contactName: "Andi Wijaya",     dealTitle: "MaxTech - Sales Module",     assignedTo: "Rina Sari"    },
  { id: "t4", title: "Meeting onboarding Star Data",  type: "MEETING",   status: "DONE",        priority: "HIGH",   dueDate: "2026-04-21", contactName: "Dewi Kusuma",     dealTitle: "Star Data - Analytics Suite",assignedTo: "Eko Prasetyo" },
  { id: "t5", title: "Cold call NextGen",             type: "CALL",      status: "TODO",        priority: "LOW",    dueDate: "2026-05-05", contactName: "Reza Firmansyah", dealTitle: "NextGen - Starter Pack",     assignedTo: "Rina Sari"    },
  { id: "t6", title: "Revisi proposal Blue Sky",      type: "EMAIL",     status: "IN_PROGRESS", priority: "MEDIUM", dueDate: "2026-05-01", contactName: "Lina Permata",    dealTitle: "Blue Sky - Marketing Tools", assignedTo: "Rina Sari"    },
  { id: "t7", title: "Negosiasi kontrak CyberTek",    type: "MEETING",   status: "TODO",        priority: "URGENT", dueDate: "2026-04-30", contactName: "Hendra Gunawan",  dealTitle: "CyberTek - Security Bundle", assignedTo: "Eko Prasetyo" },
  { id: "t8", title: "Kirim NDA ke SoftWave",         type: "EMAIL",     status: "TODO",        priority: "HIGH",   dueDate: "2026-05-03", contactName: "Maya Indah",      dealTitle: "SoftWave - Full Suite",      assignedTo: "Eko Prasetyo" },
];

export const revenueByMonth = [
  { month: "Jan", revenue: 45000000,  target: 80000000  },
  { month: "Feb", revenue: 62000000,  target: 80000000  },
  { month: "Mar", revenue: 91000000,  target: 90000000  },
  { month: "Apr", revenue: 200000000, target: 100000000 },
  { month: "May", revenue: 0,         target: 120000000 },
  { month: "Jun", revenue: 0,         target: 120000000 },
];

export const pipelineFunnel = stages.map((s) => ({
  stage: s.name,
  count: deals.filter((d) => d.stageId === s.id).length,
  value: deals.filter((d) => d.stageId === s.id).reduce((a, b) => a + b.value, 0),
}));
