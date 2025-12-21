import React from 'react';
import { Github, Instagram, MessageCircle, Mail, Globe, Twitter, Linkedin } from 'lucide-react';
import { Project, SocialLink } from './types';

export const SITE_CONFIG = {
  // =========================================
  // PROFILE INFORMATION
  // =========================================
  profile: {
    name: "TheDekte",
    tagline: "Multimedia Artist | Creative Explorer",
    role: "Multimedia Warior",
    status: "Open to Work",
    location: "Blitar, Indonesia", // Used in footer
    email: "dictazaki@gmail.com",
    avatar: "https://res.cloudinary.com/dwynj78fg/image/upload/v1766282083/DSC499_wmvm54.jpg", // Change this URL to your photo
    bio: {
      title: "Dycta Zaky Firmansyah.txt",
      text: "Saya adalah seorang illustrator, desainer, editor, vidiographer, livestreamer dan juga tukang wifi.",
      note: "*juga bisa tambal ban"
    }
  },

  // =========================================
  // SOCIAL LINKS
  // =========================================
  // You can add more icons by importing them from 'lucide-react' above
  socials: [
    { 
      icon: <MessageCircle size={24} />, 
      url: "https://wa.me/6285608885755", 
      label: "WhatsApp" 
    },
    { 
      icon: <Mail size={24} />, 
      url: "mailto:dictazaki@gmail.com", 
      label: "Email" 
    },
    { 
      icon: <Instagram size={24} />, 
      url: "https://instagram.com/separuh_manusiaa", 
      label: "Instagram" 
    },
    // Example of adding another link:
    // { 
    //   icon: <Linkedin size={24} />, 
    //   url: "https://linkedin.com/in/yourusername", 
    //   label: "LinkedIn" 
    // },
  ] as SocialLink[],

  // =========================================
  // NAVIGATION & MARQUEE TEXT
  // =========================================
  navigation: {
    availableBadge: "AVAILABLE FOR COMMISSIONS",
    marqueeTop: "VISUAL EXPERIMENTS • ILLUSTRATION • DESIGN • EDITING •",
    marqueeBottom: "CONTACT ME • DICTAZAKI@GMAIL.COM • WORK PLAY KIT •",
    links: [
      { name: "Work", url: "#" },
      { name: "Play", url: "#" },
      { name: "Kit", url: "#" },
      { name: "Contact", url: "#" }
    ]
  },

  // =========================================
  // PROJECTS SECTION
  // =========================================
  projects: [
    { 
      id: 1, 
      title: 'Vidio Editor', 
      category: 'Video', 
      image: 'https://res.cloudinary.com/dwynj78fg/image/upload/v1766282084/porto-01_wyjtoz.jpg', 
      description: 'Video editor dan juga production tim dari video Apakah Soeharto layak Jadi Pahlawan?.',
      link: 'https://www.youtube.com/watch?v=ESNmBCkrcAo' 
    },
    { 
      id: 2, 
      title: 'Vidio Editor', 
      category: 'Video', 
      image: 'https://res.cloudinary.com/dwynj78fg/image/upload/v1766282083/porto-02_pluy8h.jpg', 
      description: 'Video editor dan juga production tim dari video Stop Kriminalisasi aktivis.',
      link: 'https://www.youtube.com/watch?v=SWm2sM61oDc&t=119s' 
    },
    { 
      id: 3, 
      title: 'Book Cover Illustration', 
      category: 'Illustration', 
      image: 'https://res.cloudinary.com/dwynj78fg/image/upload/v1766282084/porto-05_hqtovl.jpg', 
      description: 'Illustrasi Cover Buku untuk Novel karya dee lestari SUPERNOVA(Contest Design) .',
      link: 'https://www.instagram.com/p/CtMC1WkxvQX/?img_index=1' 
    },
    { 
      id: 4, 
      title: 'Desain Package', 
      category: 'Illustration', 
      image: 'https://res.cloudinary.com/dwynj78fg/image/upload/v1766282084/porto-04_q9let1.jpg', 
      description: 'Illustration desain packaging krupuk udang untuk FINNA (Contest Design) .',
      link: 'https://www.instagram.com/p/DMlC-r1y1gy/?img_index=1' 
    },
  ] as Project[]
};
