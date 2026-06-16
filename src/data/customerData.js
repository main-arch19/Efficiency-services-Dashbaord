// Mock client directory for the Customer Search panel.
// Deliberately mixes name shapes (fullName vs firstName/lastName) and
// missing email/phone so every card + action state can be exercised.
//
// Client shape: { id, fullName?, firstName?, lastName?, email?, phone? }

export const INITIAL_CUSTOMERS = [
  {
    id: 'CUST-001',
    fullName: 'Meridian Properties',
    email: 'accounts@meridianproperties.com',
    phone: '(415) 555-0182',
  },
  {
    id: 'CUST-002',
    firstName: 'Daniel',
    lastName: 'Okafor',
    email: 'daniel.okafor@apexretail.com',
    phone: '(206) 555-0143',
  },
  {
    id: 'CUST-003',
    fullName: 'Sunrise Dental',
    email: 'frontdesk@sunrisedental.com',
    // no phone — phone segment should be omitted cleanly
  },
  {
    id: 'CUST-004',
    firstName: 'Priya',
    lastName: 'Nair',
    // no email — shows muted "No Email" + disabled Send Email
    phone: '(312) 555-0199',
  },
  {
    id: 'CUST-005',
    fullName: 'Harbor View Hotel',
    email: 'ops@harborviewhotel.com',
    phone: '(503) 555-0117',
  },
  {
    id: 'CUST-006',
    firstName: 'Marcus',
    lastName: 'Lindqvist',
    // neither email nor phone
  },
  {
    id: 'CUST-007',
    fullName: 'Cascade Tech Park',
    email: 'facilities@cascadetechpark.com',
    phone: '(425) 555-0164',
  },
  {
    id: 'CUST-008',
    firstName: 'Elena',
    lastName: 'Vasquez',
    email: 'elena.vasquez@blueoakoffices.com',
    phone: '(650) 555-0128',
  },
]

// Display helper: prefer fullName, otherwise compose from first/last.
export function customerDisplayName(c) {
  if (c.fullName) return c.fullName
  return `${c.firstName ?? ''} ${c.lastName ?? ''}`.trim() || 'Unnamed client'
}

// Case-insensitive match across name, email, and phone.
export function matchesQuery(c, query) {
  const q = query.trim().toLowerCase()
  if (!q) return false
  const digits = q.replace(/\D/g, '')
  const haystack = [
    customerDisplayName(c),
    c.email ?? '',
    c.phone ?? '',
  ].join(' ').toLowerCase()

  if (haystack.includes(q)) return true
  // also match phone by digits only, so "4155550182" finds "(415) 555-0182"
  if (digits && (c.phone ?? '').replace(/\D/g, '').includes(digits)) return true
  return false
}
