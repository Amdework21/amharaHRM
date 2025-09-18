'use client';

import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  Avatar,
  IconButton,
  Breadcrumbs,
  Link,
} from '@mui/material';
import {
  TrendingUp as UpgradeIcon,
  Help as HelpIcon,
  KeyboardArrowDown as ArrowDownIcon,
} from '@mui/icons-material';

interface TopBarProps {
  title: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  user: {
    name: string;
    avatar?: string;
  };
  sidebarWidth: number; // current sidebar width to compute responsive AppBar width
}

export default function TopBar({ title, breadcrumbs, user, sidebarWidth }: TopBarProps) {
  return (
    <AppBar
      position="fixed"
      sx={{
        left: `${sidebarWidth}px`,
        width: `calc(100% - ${sidebarWidth}px)`,
        backgroundColor: '#ff6b35',
        boxShadow: 'none',
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', padding: '0 24px' }}>
        {/* Left side - Title and Breadcrumbs */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography
            variant="h6"
            component="div"
            sx={{
              color: '#ffffff',
              fontWeight: 600,
              fontSize: '1.1rem',
            }}
          >
            {title}
          </Typography>
          
          {breadcrumbs && breadcrumbs.length > 0 && (
            <Breadcrumbs
              separator="/"
              sx={{
                '& .MuiBreadcrumbs-separator': {
                  color: 'rgba(255, 255, 255, 0.7)',
                },
              }}
            >
              {breadcrumbs.map((crumb, index) => (
                <Link
                  key={index}
                  href={crumb.href}
                  sx={{
                    color: index === breadcrumbs.length - 1 ? '#ffffff' : 'rgba(255, 255, 255, 0.8)',
                    textDecoration: 'none',
                    fontSize: '0.875rem',
                    '&:hover': {
                      textDecoration: 'underline',
                    },
                  }}
                >
                  {crumb.label}
                </Link>
              ))}
            </Breadcrumbs>
          )}
        </Box>

        {/* Right side - Actions and User */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
         {/* <Button
            variant="contained"
            startIcon={<UpgradeIcon />}
            sx={{
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              color: '#ffffff',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.3)',
              },
              textTransform: 'none',
              fontSize: '0.875rem',
              padding: '6px 16px',
            }}
          >
            Upgrade
          </Button> */}

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Avatar
              src={user.avatar}
              sx={{
                width: 32,
                height: 32,
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
              }}
            >
              {user.name.charAt(0)}
            </Avatar>
            <Typography
              variant="body2"
              sx={{
                color: '#ffffff',
                fontSize: '0.875rem',
                fontWeight: 500,
              }}
            >
              {user.name}
            </Typography>
            <IconButton
              size="small"
              sx={{
                color: '#ffffff',
                padding: '4px',
              }}
            >
              <ArrowDownIcon fontSize="small" />
            </IconButton>
          </Box>

          <IconButton
            sx={{
              color: '#ffffff',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
              },
            }}
          >
            <HelpIcon />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
