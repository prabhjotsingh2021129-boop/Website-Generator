import type { BusinessTypeId } from '@/types/siteConfig';
import LocalPharmacyIcon from '@mui/icons-material/LocalPharmacy';
import ContentCutIcon from '@mui/icons-material/ContentCut';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import MasksIcon from '@mui/icons-material/Masks';
import ScienceIcon from '@mui/icons-material/Science';
import StorefrontIcon from '@mui/icons-material/Storefront';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import FaceRetouchingNaturalIcon from '@mui/icons-material/FaceRetouchingNatural';
import KitchenIcon from '@mui/icons-material/Kitchen';
import type { SvgIconComponent } from '@mui/icons-material';

export interface BusinessTypeMeta {
  id: BusinessTypeId;
  label: string;
  description: string;
  icon: SvgIconComponent;
}

export const BUSINESS_TYPES: BusinessTypeMeta[] = [
  {
    id: 'salon',
    label: 'Salon',
    description: 'Unisex salon — services, stylists, booking',
    icon: ContentCutIcon,
  },
  {
    id: 'doctor',
    label: 'Doctor',
    description: 'General physician — consultation & hours',
    icon: MedicalServicesIcon,
  },
  {
    id: 'dentist',
    label: 'Dentist',
    description: 'Dental care — treatments & emergency',
    icon: MasksIcon,
  },
  {
    id: 'chemist',
    label: 'Chemist / Medical store',
    description: 'Medicines, delivery, prescriptions',
    icon: LocalPharmacyIcon,
  },
  {
    id: 'laboratory',
    label: 'Laboratory',
    description: 'Tests, packages, home collection',
    icon: ScienceIcon,
  },
  {
    id: 'departmental_store',
    label: 'Departmental store',
    description: 'Categories, offers, WhatsApp orders',
    icon: StorefrontIcon,
  },
  {
    id: 'shoes_store',
    label: 'Shoes store',
    description: 'Collections, brands, size guide',
    icon: ShoppingBagIcon,
  },
  {
    id: 'beauty_salon',
    label: 'Beauty salon',
    description: 'Bridal, skincare, packages',
    icon: FaceRetouchingNaturalIcon,
  },
  {
    id: 'appliances_store',
    label: 'Appliances store',
    description: 'Brands, EMI, service center',
    icon: KitchenIcon,
  },
];

export function getBusinessType(id: string): BusinessTypeMeta | undefined {
  return BUSINESS_TYPES.find((t) => t.id === id);
}

export const BUSINESS_TYPE_IDS = BUSINESS_TYPES.map((t) => t.id) as [
  BusinessTypeId,
  ...BusinessTypeId[],
];
