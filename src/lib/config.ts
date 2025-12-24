import type { SchoolConfig } from './types';
import Logo from '@/components/icons/logo';

export const schoolConfig: SchoolConfig = {
  name: 'LightUp Education',
  logo: Logo,
  contact: {
    address: '123 Rue de l\'Éducation, Thiès, Sénégal',
    phone: '+221 33 800 00 00',
    email: 'contact@lightup.sn',
  },
  about: {
    summary: 'Nous sommes une institution dédiée à fournir une éducation de qualité aux enfants de Thiès, en nous appuyant sur des valeurs fortes d\'excellence, de communauté et d\'intégrité. Notre mission est de former les leaders de demain.',
    values: [
      {
        title: 'Excellence Académique',
        description: 'Nous visons les plus hauts standards éducatifs pour tous nos élèves.',
      },
      {
        title: 'Force de la Communauté',
        description: 'Nous créons un environnement solidaire où chaque enfant peut s\'épanouir.',
      },
      {
        title: 'Intégrité et Éthique',
        description: 'Nous inculquons des principes moraux solides pour former des citoyens responsables.',
      },
      {
        title: 'Ouverture sur le Monde',
        description: 'Nous préparons nos élèves à devenir des acteurs engagés dans un monde globalisé.',
      },
    ],
  },
};
