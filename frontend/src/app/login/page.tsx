'use client';

import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Link as MuiLink,
} from '@mui/material';

export default function LoginPage() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #ffffff 60%, #030359 60%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Logo header */}
      <Box
        sx={{
          width: 'min(860px, 92%)',
          mt: { xs: 2, md: 4 },
          mb: { xs: 2, md: 3 },
          backgroundColor: '#fff',
          borderRadius: 2,
          boxShadow: '0 10px 24px rgba(0,0,0,0.08)',
          px: 3,
          py: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
        }}
      >
        <Box
          component="span"
          sx={{
            width: 28,
            height: 28,
            borderRadius: '50%',
            backgroundColor: '#ff6b35',
            display: 'inline-block',
            position: 'relative',
          }}
        />
        <Typography variant="h5" sx={{ fontWeight: 700, color: '#2f3a4a' }}>
          Amhara Regional State HRM System
        </Typography>
        <Typography variant="body2" sx={{ color: '#8a94a6' }}>
          Developed by gCODE Technologies
        </Typography>
      </Box>

      {/* Title */}
      <Typography
        variant="h4"
        sx={{ fontWeight: 700, color: '#2f3a4a', mb: 2 }}
      >
        Login
      </Typography>

    

      {/* Form */}
      <Box
        component="form"
        sx={{
          width: 'min(680px, 92%)',
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Box>
          <Typography variant="body2" sx={{ color: '#2f3a4a', mb: 0.5 }}>
            Username
          </Typography>
          <TextField
            fullWidth
            placeholder="Username"
            size="medium"
            sx={{
              '& .MuiOutlinedInput-root': { borderRadius: 2 },
              backgroundColor: '#fff',
            }}
          />
        </Box>
        <Box>
          <Typography variant="body2" sx={{ color: '#2f3a4a', mb: 0.5 }}>
            Password
          </Typography>
          <TextField
            fullWidth
            placeholder="Password"
            type="password"
            size="medium"
            sx={{
              '& .MuiOutlinedInput-root': { borderRadius: 2 },
              backgroundColor: '#fff',
            }}
          />
        </Box>
        <Button
          variant="contained"
          sx={{
            mt: 1,
            height: 48,
            backgroundColor: '#ff6b35',
            '&:hover': { backgroundColor: '#e65f2f' },
            textTransform: 'none',
            fontWeight: 600,
            borderRadius: 3,
          }}
        >
          Login
        </Button>

        <Box sx={{ textAlign: 'center', mt: 1 }}>
          <MuiLink href="#" underline="hover" sx={{ color: '#ff6b35' }}>
            Forgot your password?
          </MuiLink>
        </Box>
      </Box>

      {/* Footer */}
      <Box sx={{ mt: 3, textAlign: 'center', color: '#6c7280' }}>
        <Typography variant="body2">OrangeHRM OS 5.7</Typography>
        <Typography variant="caption">
          © 2005 - 2025 AmharaHRM, Inc. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
}


