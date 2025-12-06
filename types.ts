import React from 'react';

export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  link?: string; // Added optional link
}

export interface SocialLink {
  icon: React.ReactNode;
  url: string;
  label: string;
}

export enum ViewState {
  HOME = 'HOME',
  PORTFOLIO = 'PORTFOLIO',
  CONTACT = 'CONTACT'
}