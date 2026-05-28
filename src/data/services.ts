export interface Service {
  slug: string
  title: string
  description: string
  icon: string
  href: string
  ctaLabel: string
}

// TODO(dashboard): replace with API call
export const services: Service[] = [
  {
    slug: 'cctv-installation',
    title: 'CCTV & Security Systems',
    description:
      'Professional CCTV, alarm, access control and intercom installation for homes and businesses across Australia.',
    icon: 'camera',
    href: '/services/cctv-installation',
    ctaLabel: 'Get a Free Quote',
  },
  {
    slug: 'car-rental',
    title: 'Car Rental',
    description:
      'Flexible short and long-term vehicle hire for individuals and businesses across Australia.',
    icon: 'car',
    href: '/services/car-rental',
    ctaLabel: 'View Vehicles',
  },
]
