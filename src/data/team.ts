/** Board members, in the order the bio pages link to each other. */
import { url, wix } from '../lib/site';

export interface Member {
  name: string;
  role: string;
  /** Page path, kept from the old Wix site. */
  href: string;
  photo: string;
  /** Square-cropped photo for the About page grid. */
  thumb: string;
}

export const TEAM: Member[] = [
  {
    name: 'Emmanuel Jenkins',
    role: 'Founder and Executive Director',
    href: 'emmanuel/',
    photo: url('images/emmanuel-jenkins.jpg'),
    thumb: url('images/emmanuel-jenkins.jpg'),
  },
  {
    name: 'Marissa Castello',
    role: 'Administrative Support and Secretary',
    href: 'marissa/',
    photo: wix('b08a92_e0b91d78637244ef8ad543b47224477c~mv2.jpeg/v1/fill/w_520,h_520,al_c,q_80,usm_0.66_1.00_0.01/Marissa.jpeg'),
    thumb: wix('b08a92_e0b91d78637244ef8ad543b47224477c~mv2.jpeg/v1/fill/w_480,h_480,al_c,q_80,usm_0.66_1.00_0.01/Marissa.jpeg'),
  },
  {
    name: 'Dielle De Noon',
    role: 'Board member and Website Manager',
    href: 'dielle/',
    // Stored in this repository: public/images/dielle-de-noon.jpg (800 × 800)
    photo: url('images/dielle-de-noon.jpg'),
    thumb: url('images/dielle-de-noon.jpg'),
  },
];
