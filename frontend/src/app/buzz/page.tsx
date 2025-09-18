'use client';

import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';
import Layout from '@/components/layout/Layout';

export default function BuzzPage() {
  const user = { name: 'Amdework Asefa' };
  return (
    <Layout title="Buzz" user={user} currentPath="/buzz">
      <Card>
        <CardContent>
          <Typography variant="h6">Buzz</Typography>
          <Typography color="text.secondary">Stub page.</Typography>
        </CardContent>
      </Card>
    </Layout>
  );
}



