'use client';

import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';
import Layout from '@/components/layout/Layout';

export default function PerformancePage() {
  const user = { name: 'Amdework Asefa' };
  return (
    <Layout title="Performance" user={user} currentPath="/performance">
      <Card>
        <CardContent>
          <Typography variant="h6">Performance</Typography>
          <Typography color="text.secondary">Stub page.</Typography>
        </CardContent>
      </Card>
    </Layout>
  );
}



