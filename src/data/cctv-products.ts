export interface CctvProduct {
  id: string
  label: string
  description: string
  unitPrice: number
}

// TODO(dashboard): replace with API call
export const cctvProducts: CctvProduct[] = [
  {
    id: 'cctv',
    label: 'CCTV Camera',
    description: 'HD IP security camera, indoor/outdoor rated',
    unitPrice: 299,
  },
  {
    id: 'alarm',
    label: 'Alarm System',
    description: 'Wireless motion sensors + siren',
    unitPrice: 799,
  },
  {
    id: 'access',
    label: 'Access Control',
    description: 'Card/fob reader and door controller',
    unitPrice: 499,
  },
  {
    id: 'intercom',
    label: 'Intercom System',
    description: 'Video intercom with mobile app integration',
    unitPrice: 349,
  },
  {
    id: 'perimeter',
    label: 'Perimeter Protection',
    description: 'Fence sensors and beam detectors',
    unitPrice: 599,
  },
  {
    id: 'smoke',
    label: 'Smoke Detector',
    description: 'Interconnected photoelectric smoke alarm',
    unitPrice: 149,
  },
]

export const cctvPricing = {
  installFee: 150,
  gstRate: 0.1,
}
