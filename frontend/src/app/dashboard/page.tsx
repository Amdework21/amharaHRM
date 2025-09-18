'use client';

import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import {
  Add as AddIcon,
  Search as SearchIcon,
  Refresh as RefreshIcon,
} from '@mui/icons-material';
import Layout from '@/components/layout/Layout';

export default function DashboardPage() {
  const user = {
    name: 'Amdework Asefa',
    avatar: '/api/placeholder/32/32',
  };

  const breadcrumbs = [
    { label: 'Dashboard' },
  ];

  return (
    <Layout
      title="Dashboard"
      breadcrumbs={breadcrumbs}
      user={user}
      currentPath="/dashboard"
      //sx={{marginLeft: '0px', width: '100%'}}
    >
      <Box sx={{ flexGrow: 1 }}>
        {/* Page Header */}
        <Box sx={{ marginBottom: 3 }}>
          <Typography variant="h4" sx={{ marginBottom: 1, color: '#333' }}>
            Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Welcome to Amhara HR Management Dashboard
          </Typography>
        </Box>

        {/* Quick Stats Cards */}
        <Grid container spacing={2} sx={{ marginBottom: 4 }}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card>
              <CardContent>
                <Typography color="text.secondary" gutterBottom>
                  Total Employees
                </Typography>
                <Typography variant="h4" component="div">
                  115
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card>
              <CardContent>
                <Typography color="text.secondary" gutterBottom>
                  Active Leave Requests
                </Typography>
                <Typography variant="h4" component="div">
                  12
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card>
              <CardContent>
                <Typography color="text.secondary" gutterBottom>
                  Pending Approvals
                </Typography>
                <Typography variant="h4" component="div">
                  8
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card>
              <CardContent>
                <Typography color="text.secondary" gutterBottom>
                  New Candidates
                </Typography>
                <Typography variant="h4" component="div">
                  25
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Employee List Section */}
        <Card sx={{ marginBottom: 3 }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
              <Typography variant="h6">Employee List</Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                sx={{
                  backgroundColor: '#4caf50',
                  '&:hover': {
                    backgroundColor: '#388e3c',
                  },
                }}
              >
                Add Employee
              </Button>
            </Box>

            {/* Search and Filter */}
            <Box sx={{ display: 'flex', gap: 2, marginBottom: 3 }}>
              <TextField
                placeholder="Search employees..."
                size="small"
                sx={{ flexGrow: 1 }}
              />
              <Button
                variant="outlined"
                startIcon={<SearchIcon />}
                sx={{
                  borderColor: '#4caf50',
                  color: '#4caf50',
                  '&:hover': {
                    borderColor: '#388e3c',
                    backgroundColor: 'rgba(76, 175, 80, 0.1)',
                  },
                }}
              >
                Search
              </Button>
              <Button
                variant="outlined"
                startIcon={<RefreshIcon />}
                sx={{
                  borderColor: '#666',
                  color: '#666',
                }}
              >
                Reset
              </Button>
            </Box>

            {/* Records Count */}
            <Typography variant="body2" color="text.secondary" sx={{ marginBottom: 2 }}>
              (115) Records Found
            </Typography>

            {/* Employee Table */}
            <TableContainer 
              component={Paper} 
              sx={{ 
                boxShadow: 'none',
                overflowX: 'auto', // Allow horizontal scrolling for wide tables
                maxWidth: '100%',
              }}
            >
              <Table sx={{ minWidth: 800 }}> {/* Set minimum width for table */}
                <TableHead>
                  <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                    <TableCell padding="checkbox">
                      <input type="checkbox" />
                    </TableCell>
                    <TableCell>ID</TableCell>
                    <TableCell>First (& Middle) Name</TableCell>
                    <TableCell>Last Name</TableCell>
                    <TableCell>Job Title</TableCell>
                    <TableCell>Employment Status</TableCell>
                    <TableCell>Sub Unit</TableCell>
                    <TableCell>Supervisor</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell padding="checkbox">
                      <input type="checkbox" />
                    </TableCell>
                    <TableCell>resum</TableCell>
                    <TableCell>Alex Sandro de Paula</TableCell>
                    <TableCell>Silva</TableCell>
                    <TableCell>HR Manager</TableCell>
                    <TableCell>
                      <Chip
                        label="Full-Time Permanent"
                        size="small"
                        sx={{
                          backgroundColor: '#e8f5e8',
                          color: '#2e7d32',
                        }}
                      />
                    </TableCell>
                    <TableCell>Human Resources</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Button size="small" variant="outlined">
                          Edit
                        </Button>
                        <Button size="small" variant="outlined" color="error">
                          Delete
                        </Button>
                      </Box>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell padding="checkbox">
                      <input type="checkbox" />
                    </TableCell>
                    <TableCell>0376</TableCell>
                    <TableCell>Rahul</TableCell>
                    <TableCell>Das</TableCell>
                    <TableCell>Software Engineer</TableCell>
                    <TableCell>
                      <Chip
                        label="Full-Time Permanent"
                        size="small"
                        sx={{
                          backgroundColor: '#e8f5e8',
                          color: '#2e7d32',
                        }}
                      />
                    </TableCell>
                    <TableCell>Engineering</TableCell>
                    <TableCell>Mengist Kassaw</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Button size="small" variant="outlined">
                          Edit
                        </Button>
                        <Button size="small" variant="outlined" color="error">
                          Delete
                        </Button>
                      </Box>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Box>
    </Layout>
  );
}
