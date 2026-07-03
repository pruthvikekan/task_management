import React from 'react';
import { AuthProvider } from '@/context/AuthContext';
import { Toaster } from 'react-hot-toast';
import './globals.css';

export const viewport = {
  width: 'device-width',
  initialScale: 1
};

export const metadata = {
  title: 'TaskFlow | Production-Ready Task Manager',
  description: 'Manage tasks efficiently with dynamic filters, real-time statistics, and priority tags.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <head>
        {/* Google Fonts: Inter */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="h-full bg-[#0b0f19] antialiased">
        <AuthProvider>
          {children}
          
          {/* Toast notifications handler */}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: '#111827',
                color: '#f8fafc',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '0.75rem',
                fontSize: '0.875rem',
                fontWeight: '500',
                padding: '0.75rem 1rem'
              },
              success: {
                iconTheme: {
                  primary: '#10b981',
                  secondary: '#111827'
                }
              },
              error: {
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#111827'
                }
              }
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
