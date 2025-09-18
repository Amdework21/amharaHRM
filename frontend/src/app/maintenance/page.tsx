'use client';

import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';
import Layout from '@/components/layout/Layout';

export default function MaintenancePage() {
  const user = { name: 'Amdework Asefa' };
  return (
    <Layout title="Maintenance" user={user} currentPath="/maintenance">
      <Card>
        <CardContent>
          <Typography variant="h6">Maintenance</Typography>
          <Typography color="text.secondary">Stub page.</Typography>
        </CardContent>
      </Card>
    </Layout>
  );
}



