'use client';

import React from 'react';
import { Box, Typography, Card, CardContent } from '@mui/material';
import Layout from '@/components/layout/Layout';

export default function PimPage() {
  const user = { name: 'Amdework Asefa' };

  return (
    <Layout title="PIM" user={user} currentPath="/pim">
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 1 }}>PIM</Typography>
          <Typography color="text.secondary">Stub page. Build features here.</Typography>
        </CardContent>
      </Card>
    </Layout>
  );
}



