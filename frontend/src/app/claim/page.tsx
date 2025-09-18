'use client';

import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';
import Layout from '@/components/layout/Layout';

export default function ClaimPage() {
  const user = { name: 'Amdework Asefa' };
  return (
    <Layout title="Claim" user={user} currentPath="/claim">
      <Card>
        <CardContent>
          <Typography variant="h6">Claim</Typography>
          <Typography color="text.secondary">Stub page.</Typography>
        </CardContent>
      </Card>
    </Layout>
  );
}



