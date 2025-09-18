'use client';

import React, { useState } from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  IconButton,
  Divider,
} from '@mui/material';
import Link from 'next/link';
import {
  Search as SearchIcon,
  AdminPanelSettings as AdminIcon,
  People as PimIcon,
  WorkOutline as LeaveIcon,
  AccessTime as TimeIcon,
  PersonSearch as RecruitmentIcon,
  Person as MyInfoIcon,
  Star as PerformanceIcon,
  Dashboard as DashboardIcon,
  Contacts as DirectoryIcon,
  Build as MaintenanceIcon,
  AccountBalanceWallet as ClaimIcon,
  Chat as BuzzIcon,
  ChevronLeft as ChevronLeftIcon,
} from '@mui/icons-material';

interface SidebarProps {
  open: boolean;
  onToggle: () => void;
  currentPath: string;
}

const menuItems = [
  { text: 'Search', icon: SearchIcon, path: '/search' },
  { text: 'Admin', icon: AdminIcon, path: '/admin' },
  { text: 'PIM', icon: PimIcon, path: '/pim' },
  { text: 'Leave', icon: LeaveIcon, path: '/leave' },
  { text: 'Time', icon: TimeIcon, path: '/time' },
  { text: 'Recruitment', icon: RecruitmentIcon, path: '/recruitment' },
  { text: 'My Info', icon: MyInfoIcon, path: '/my-info' },
  { text: 'Performance', icon: PerformanceIcon, path: '/performance' },
  { text: 'Dashboard', icon: DashboardIcon, path: '/dashboard' },
  { text: 'Directory', icon: DirectoryIcon, path: '/directory' },
  { text: 'Maintenance', icon: MaintenanceIcon, path: '/maintenance' },
  { text: 'Claim', icon: ClaimIcon, path: '/claim' },
  { text: 'Buzz', icon: BuzzIcon, path: '/buzz' },
];

const drawerWidth = 220;
const collapsedWidth = 64;

export default function Sidebar({ open, onToggle, currentPath }: SidebarProps) {
  const handleToggle = () => {
    console.log('Sidebar toggle clicked, current state:', open);
    onToggle();
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: open ? drawerWidth : collapsedWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: open ? drawerWidth : collapsedWidth,
          boxSizing: 'border-box',
          backgroundColor: '#ffffff',
          borderRight: '1px solid #e0e0e0',
          paddingTop: '64px',
          transition: 'width 0.3s ease',
          overflowX: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      {/* Fixed Header */}
      <Box
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 1,
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e0e0e0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: open ? 'space-between' : 'center',
          padding: '16px',
          minHeight: 64,
        }}
      >
        {open && (
          <Typography
            variant="h6"
            sx={{
              color: '#ff6b35',
              fontWeight: 600,
              fontSize: '1.1rem',
            }}
          >
            gCODE-HRM
          </Typography>
        )}
        <IconButton
          onClick={handleToggle}
          sx={{
            color: '#ff6b35',
            padding: '8px',
            '&:hover': {
              backgroundColor: 'rgba(255, 107, 53, 0.1)',
            },
          }}
        >
          <ChevronLeftIcon
            sx={{
              transform: open ? 'rotate(0deg)' : 'rotate(180deg)',
              transition: 'transform 0.3s ease',
              fontSize: '1.2rem',
            }}
          />
        </IconButton>
      </Box>

      {/* Fixed Search Menu */}
      <Box
        sx={{
          position: 'sticky',
          top: 64,
          zIndex: 1,
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e0e0e0',
          padding: '8px 16px',
        }}
      >
        {open ? (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#f5f5f5',
              borderRadius: '6px',
              padding: '8px 12px',
              border: '1px solid #e0e0e0',
              '&:focus-within': {
                borderColor: '#ff6b35',
                backgroundColor: '#ffffff',
              },
            }}
          >
            <SearchIcon
              sx={{
                color: '#666666',
                marginRight: '8px',
                fontSize: '1.2rem',
              }}
            />
            <input
              type="text"
              placeholder="Search..."
              style={{
                border: 'none',
                outline: 'none',
                backgroundColor: 'transparent',
                fontSize: '0.875rem',
                color: '#333333',
                width: '100%',
                fontFamily: 'inherit',
              }}
            />
          </Box>
        ) : (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: 48,
            }}
          >
            <IconButton
              sx={{
                color: '#666666',
                '&:hover': {
                  backgroundColor: 'rgba(255, 107, 53, 0.1)',
                  color: '#ff6b35',
                },
              }}
            >
              <SearchIcon />
            </IconButton>
          </Box>
        )}
      </Box>

      {/* Scrollable Menu Items */}
      <Box sx={{ flexGrow: 1, overflowY: 'auto' }}>
        <List sx={{ padding: '8px 0' }}>
          {menuItems.slice(1).map((item) => { // Skip search since it's fixed above
            const Icon = item.icon;
            const isActive = currentPath === item.path;
            
            return (
              <ListItem key={item.text} disablePadding>
              <ListItemButton
                component={Link}
                href={item.path}
                  sx={{
                    minHeight: 48,
                    justifyContent: open ? 'initial' : 'center',
                    px: 2.5,
                  backgroundColor: isActive ? '#ffe8df' : 'transparent',
                  color: isActive ? '#ff6b35' : '#333333',
                    margin: '2px 8px',
                    borderRadius: '6px',
                    '&:hover': {
                    backgroundColor: isActive ? '#ffd8c7' : 'rgba(255, 107, 53, 0.1)',
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      mr: open ? 3 : 'auto',
                      justifyContent: 'center',
                    color: isActive ? '#ff6b35' : '#666666',
                    }}
                  >
                    <Icon />
                  </ListItemIcon>
                  {open && (
                    <ListItemText
                      primary={item.text}
                      sx={{
                        '& .MuiListItemText-primary': {
                          fontSize: '0.875rem',
                        fontWeight: isActive ? 700 : 400,
                        },
                      }}
                    />
                  )}
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Box>
    </Drawer>
  );
}
