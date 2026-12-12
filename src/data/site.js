// Contact details and social links used across the site.
export const contact = {
  email: 'info@micepdev.com',
  phone: '+255 622 739 599',
  phoneHref: 'tel:+255622739599',
  website: 'https://www.micepdev.com',
  whatsappNumber: '255622739599',
  whatsappMessage: "Hello MicepDev, I'd like to know more about your digital twins.",
};

export const whatsappUrl = (message = contact.whatsappMessage) =>
  `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const socials = [
  { name: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/micepdev' },
  { name: 'GitHub', icon: 'github', url: 'https://github.com/micepdev' },
];
