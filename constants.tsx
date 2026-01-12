
import React from 'react';

export const APP_NAME = "RiderPaisa";

export const APP_THEME = {
  primary: '#2563eb', // Blue-600
  secondary: '#10b981', // Emerald-500 for profit
  danger: '#ef4444', // Red-500 for costs
  background: '#f8fafc',
};

export const ICONS = {
  Logo: (props: any) => (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="100" height="100" rx="24" fill="currentColor"/>
        <path d="M30 70V30H50C58.2843 30 65 36.7157 65 45C65 53.2843 58.2843 60 50 60H30" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M45 60L65 75" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M40 45H60" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity="0.5"/>
        <circle cx="75" cy="25" r="10" fill="#10b981"/>
        <path d="M72 25H78M75 22V28" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  Dashboard: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>
  ),
  Add: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M5 12h14"/><path d="M12 5v14"/></svg>
  ),
  Reports: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
  ),
  Profile: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
  ),
  ArrowRight: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
  ),
  Fuel: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M3 22L15 22"/><path d="M4 9L14 9"/><path d="M14 22L14 11C14 10.4477 14.4477 10 15 10H18C18.5523 10 19 10.4477 19 11V16.5C19 17.8807 20.1193 19 21.5 19C22.8807 19 24 17.8807 24 16.5V11L20 7"/><path d="M5 22V4C5 2.89543 5.89543 2 7 2H11C12.1046 2 13 2.89543 13 4V22"/></svg>
  )
};
