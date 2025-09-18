'use client';

import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Chip,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  IconButton,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import {
  Add as AddIcon,
  Search as SearchIcon,
  Refresh as ResetIcon,
  DeleteOutline as DeleteIcon,
  EditOutlined as EditIcon,
} from '@mui/icons-material';
import Layout from '@/components/layout/Layout';

export default function AdminPage() {
  const user = { name: 'Amdework Asefa' };

  const breadcrumbs = [
    { label: 'Admin' },
    { label: 'User Management' },
  ];

  return (
    <Layout
      title="Admin / User Management"
      breadcrumbs={breadcrumbs}
      user={user}
      currentPath="/admin"
    >
      {/* Filter Panel */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 3 }}>
              <Typography variant="body2" sx={{ mb: 0.5, color: '#2f3a4a' }}>
                Username
              </Typography>
              <TextField placeholder="Type for hints..." fullWidth size="small" />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
              <Typography variant="body2" sx={{ mb: 0.5, color: '#2f3a4a' }}>
                User Role
              </Typography>
              <FormControl fullWidth size="small">
                <Select defaultValue="">
                  <MenuItem value="">-- Select --</MenuItem>
                  <MenuItem value="Admin">Admin</MenuItem>
                  <MenuItem value="ESS">ESS</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
              <Typography variant="body2" sx={{ mb: 0.5, color: '#2f3a4a' }}>
                Employee Name
              </Typography>
              <TextField placeholder="Type for hints..." fullWidth size="small" />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
              <Typography variant="body2" sx={{ mb: 0.5, color: '#2f3a4a' }}>
                Status
              </Typography>
              <FormControl fullWidth size="small">
                <Select defaultValue="">
                  <MenuItem value="">-- Select --</MenuItem>
                  <MenuItem value="Enabled">Enabled</MenuItem>
                  <MenuItem value="Disabled">Disabled</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>

          <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
            <Button
              variant="outlined"
              startIcon={<ResetIcon />}
              sx={{
                borderColor: '#8dc153',
                color: '#4caf50',
                backgroundColor: '#f4fbf4',
                '&:hover': { borderColor: '#4caf50', backgroundColor: '#ecf7ec' },
                textTransform: 'none',
              }}
            >
              Reset
            </Button>
            <Button
              variant="contained"
              startIcon={<SearchIcon />}
              sx={{
                backgroundColor: '#8dc153',
                '&:hover': { backgroundColor: '#7ab348' },
                textTransform: 'none',
              }}
            >
              Search
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Add button and records */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Button
          startIcon={<AddIcon />}
          sx={{
            backgroundColor: '#8dc153',
            color: '#fff',
            '&:hover': { backgroundColor: '#7ab348' },
            textTransform: 'none',
            px: 3,
          }}
          variant="contained"
        >
          Add
        </Button>

        <Typography variant="body1" color="text.secondary">
          (18) Records Found
        </Typography>
      </Box>

      {/* Users table */}
      <Card>
        <CardContent sx={{ p: 0 }}>
          <TableContainer component={Paper} sx={{ boxShadow: 'none', maxWidth: '100%', overflowX: 'auto' }}>
            <Table sx={{ minWidth: 900 }}>
              <TableHead>
                <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                  <TableCell padding="checkbox">
                    <input type="checkbox" />
                  </TableCell>
                  <TableCell>Username</TableCell>
                  <TableCell>User Role</TableCell>
                  <TableCell>Employee Name</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {[{
                  username: 'Admin', role: 'Admin', employee: 'Alex Sandro Silva', status: 'Enabled'
                },{ username: 'Admin1', role: 'Admin', employee: 'Rahul Das', status: 'Enabled' }].map((row, idx) => (
                  <TableRow key={idx} hover>
                    <TableCell padding="checkbox"><input type="checkbox" /></TableCell>
                    <TableCell>{row.username}</TableCell>
                    <TableCell>{row.role}</TableCell>
                    <TableCell>{row.employee}</TableCell>
                    <TableCell>
                      <Chip
                        label={row.status}
                        size="small"
                        sx={{ backgroundColor: '#e8f5e8', color: '#2e7d32' }}
                      />
                    </TableCell>
                    <TableCell align="right">
                      <IconButton size="small" sx={{ color: '#90a4ae' }} aria-label="delete">
                        <DeleteIcon />
                      </IconButton>
                      <IconButton size="small" sx={{ color: '#90a4ae', ml: 1 }} aria-label="edit">
                        <EditIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Layout>
  );
}


