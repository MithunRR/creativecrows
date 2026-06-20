// Central company info — single source of truth for contact details, etc.
export const company = {
  name: 'Creative Crows Technologies',
  legalName: 'Creative Crows Technologies Pvt. Ltd.',
  shortName: 'Creative Crows',
  tagline: 'Empowering Your Online Presence',
  subTagline: 'Web Development, Design & Digital Marketing Solutions',
  founded: 2012,
  email: 'sales@creativecrows.com',
  phones: [
    { label: 'Sales', number: '+91 74208 67618', tel: '+917420867618' },
    { label: 'Support', number: '+91 77093 67067', tel: '+917709367067' },
    { label: 'Accounts', number: '+91 89992 73644', tel: '+918999273644' },
  ],
  offices: [
    {
      city: 'Pune',
      type: 'Head Office',
      address: '11, 2nd floor, Pushpa Apt., Vanaj Corner, Kothrud, Pune 411038',
    },
    {
      city: 'Ahmedabad',
      type: 'Branch',
      address: '313 Safal 10, MH Mill, Kalupur, Ahmedabad 380018',
    },
    {
      city: 'Nagpur',
      type: 'Branch',
      address: 'Zala Compound, Sadar, Nagpur 440001',
    },
  ],
  socials: [
    { label: 'Twitter', handle: '@creativecrowstech', url: 'https://twitter.com/creativecrowstech', icon: 'twitter' },
    { label: 'LinkedIn', handle: 'creativecrows', url: 'https://www.linkedin.com/company/creativecrows', icon: 'linkedin' },
    { label: 'Instagram', handle: '@creativecrowstech', url: 'https://www.instagram.com/creativecrowstech', icon: 'instagram' },
  ],
  certifications: ['ISO Certified', 'AWS Partner', 'IAF Certified'],
  partners: ['PayU', 'Razorpay', 'Sped Cloud'],
}

export const stats = [
  { value: 182, suffix: '+', label: 'Happy Clients' },
  { value: 250, suffix: '+', label: 'Projects Delivered' },
  { value: 15, suffix: '', label: 'Awards Won' },
  { value: 12, suffix: '+', label: 'Years of Experience' },
]
