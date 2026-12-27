import type { ContactInfo, SocialLink } from '../types';

/**
 * Redes sociales de Unicornio Recursivo.
 * Completa la URL de cada red: las que tengan `url: ''` NO se muestran en la página.
 * Puedes borrar las redes que no uséis.
 */
export const socialLinks: SocialLink[] = [
  { network: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/unicornio_recursivo/' },
  { network: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/UnicornioRecursivo' },
  { network: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/daniloe-jimenezg/' },
  { network: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@unicornio_recursivo' },
  { network: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@UnicornioRecursivo' },
  { network: 'github', label: 'GitHub', url: '' },
  { network: 'whatsapp', label: 'WhatsApp', url: '' },
  { network: 'discord', label: 'Discord', url: '' },
];

/** Contacto. Si ambos están vacíos, el enlace de contacto no se muestra. */
export const contact: ContactInfo = {
  email: '',
  url: '',
};
