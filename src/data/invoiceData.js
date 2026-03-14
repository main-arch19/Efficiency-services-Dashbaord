export const INITIAL_INVOICES = [
  {
    id: 'INV-2024-081',
    client: 'Meridian Properties',
    service: 'Q1 HVAC Maintenance Contract',
    amount: 8400,
    issued: '2024-01-15',
    due: '2024-02-15',
    status: 'Paid',
    notes: 'Full quarterly maintenance package including all 3 commercial units. Completed on schedule.',
  },
  {
    id: 'INV-2024-082',
    client: 'Apex Retail Group',
    service: 'Commercial HVAC Installation',
    amount: 14200,
    issued: '2024-01-20',
    due: '2024-02-20',
    status: 'Paid',
    notes: 'New installation for expanded retail floor — 4 zones, includes 1-year service warranty.',
  },
  {
    id: 'INV-2024-083',
    client: 'Sunrise Dental',
    service: 'Annual Service Contract',
    amount: 3600,
    issued: '2024-02-01',
    due: '2024-03-01',
    status: 'Pending',
    notes: 'Renewal of 2023 contract. Client confirmed via email. Awaiting payment.',
  },
  {
    id: 'INV-2024-084',
    client: 'Harbor View Hotel',
    service: 'Emergency Repair — Unit 3B',
    amount: 5850,
    issued: '2024-02-05',
    due: '2024-03-05',
    status: 'Pending',
    notes: 'Emergency call-out on 02/05. Compressor replacement + refrigerant recharge.',
  },
  {
    id: 'INV-2024-085',
    client: 'Cascade Tech Park',
    service: 'Server Room Cooling Upgrade',
    amount: 22500,
    issued: '2023-12-10',
    due: '2024-01-10',
    status: 'Overdue',
    notes: 'High-priority system upgrade for data center cooling. Client disputes labor charge — follow up required.',
  },
  {
    id: 'INV-2024-086',
    client: 'Blue Oak Offices',
    service: 'Quarterly Preventive Service',
    amount: 4100,
    issued: '2023-12-20',
    due: '2024-01-20',
    status: 'Overdue',
    notes: 'Third reminder sent 02/01. Client unresponsive. Consider collections escalation.',
  },
  {
    id: 'INV-2024-087',
    client: 'Westside Gym',
    service: 'New HVAC Installation — Gym Floor',
    amount: 11700,
    issued: '2024-02-10',
    due: '2024-03-10',
    status: 'Pending',
    notes: 'Installation scheduled for 02/22–02/23. Invoice sent upon project kick-off.',
  },
  {
    id: 'INV-2024-088',
    client: 'Summit Coworking',
    service: 'Monthly Maintenance Plan',
    amount: 2200,
    issued: '2024-02-18',
    due: '2024-03-18',
    status: 'Draft',
    notes: 'Draft for new recurring client. Pending signature on service agreement before sending.',
  },
]

export function calcInvoiceSummary(invoices) {
  const totalInvoiced  = invoices.reduce((s, i) => s + i.amount, 0)
  const collected      = invoices.filter(i => i.status === 'Paid').reduce((s, i) => s + i.amount, 0)
  const outstanding    = invoices.filter(i => ['Pending'].includes(i.status)).reduce((s, i) => s + i.amount, 0)
  const overdue        = invoices.filter(i => i.status === 'Overdue').reduce((s, i) => s + i.amount, 0)
  return { totalInvoiced, collected, outstanding, overdue }
}
