'use client';

import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';
import Layout from '@/components/layout/Layout';

export default function TimePage() {
  const user = { name: 'Amdework Assefa' };
  return (
    <Layout title="Time" user={user} currentPath="/time">
      <Card>
        <CardContent>
          <Typography variant="h6">Time</Typography>
          <Typography color="text.secondary">Stub page.</Typography>
        </CardContent>
      </Card>
    </Layout>
  );
}



