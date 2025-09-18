'use client';

import React from 'react';
import { Box, Typography } from '@mui/material';

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#f5f5f5',
        borderTop: '1px solid #e0e0e0',
        padding: '16px 24px',
        marginTop: 'auto',
        textAlign: 'center',
      }}
    >
      <Typography
        variant="body2"
        sx={{
          color: '#666666',
          fontSize: '0.75rem',
        }}
      >
        gCODE-HRM OS 1.0 © 2005 - 2025 gCODE-HRM, Inc. All rights reserved.
      </Typography>
    </Box>
  );
}
