'use client';

import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';
import Layout from '@/components/layout/Layout';

export default function DirectoryPage() {
  const user = { name: 'Amdework Asefa' };
  return (
    <Layout title="Directory" user={user} currentPath="/directory">
      <Card>
        <CardContent>
          <Typography variant="h6">Directory</Typography>
          <Typography color="text.secondary">Stub page.</Typography>
        </CardContent>
      </Card>
    </Layout>
  );
}



