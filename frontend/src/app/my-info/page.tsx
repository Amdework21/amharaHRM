'use client';

import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';
import Layout from '@/components/layout/Layout';

export default function MyInfoPage() {
  const user = { name: 'Amdework Asefa' };
  return (
    <Layout title="My Info" user={user} currentPath="/my-info">
      <Card>
        <CardContent>
          <Typography variant="h6">My Info</Typography>
          <Typography color="text.secondary">Stub page.</Typography>
        </CardContent>
      </Card>
    </Layout>
  );
}



