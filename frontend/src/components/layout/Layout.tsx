'use client';

import React, { useState } from 'react';
import { Box } from '@mui/material';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import { getMenuLabelByPath } from './menuConfig';
import { usePathname } from 'next/navigation';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
  title: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  user: {
    name: string;
    avatar?: string;
  };
  currentPath: string;
}

export default function Layout({
  children,
  title,
  breadcrumbs,
  user,
  currentPath,
}: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const pathname = usePathname();

  const handleSidebarToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const sidebarWidth = sidebarOpen ? 220 : 64; // keep in sync with Sidebar.tsx

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar
        open={sidebarOpen}
        onToggle={handleSidebarToggle}
        currentPath={currentPath}
      />
      
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          marginLeft: `${sidebarWidth}px`,
          transition: 'margin-left 0.3s ease',
          minHeight: '100vh',
          width: `calc(100% - ${sidebarWidth}px)`,
          overflowX: 'hidden',
        }}
      >
        <TopBar
          title={title}
          breadcrumbs={
            breadcrumbs && breadcrumbs.length > 0
              ? breadcrumbs
              : [{ label: getMenuLabelByPath(pathname || currentPath) || title }]
          }
          user={user}
          sidebarWidth={sidebarWidth}
        />
        
        <Box
          sx={{
            flexGrow: 1,
            padding: {
              xs: '80px 8px 0 8px', // Mobile: minimal padding
              sm: '80px 12px 0 12px', // Tablet: small padding
              md: sidebarOpen ? '80px 16px 0 0' : '80px 24px 0 24px',
              lg: sidebarOpen ? '80px 20px 0 0' : '80px 32px 0 32px',
              xl: sidebarOpen ? '80px 24px 0 0' : '80px 40px 0 40px',
            },
            backgroundColor: '#f5f5f5',
            minHeight: 'calc(100vh - 80px)',
            maxWidth: '100%',
            margin: 0,
            overflowX: 'auto',
            overflowY: 'visible',
          }}
        >
          {children}
        </Box>
        
        <Footer />
      </Box>
    </Box>
  );
}
