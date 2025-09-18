'use client';

import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';
import Layout from '@/components/layout/Layout';

export default function LeavePage() {
  const user = { name: 'Amdework Asefa' };
  return (
    <Layout title="Leave" user={user} currentPath="/leave">
      <Card>
        <CardContent>
          <Typography variant="h6">Leave</Typography>
          <Typography color="text.secondary">Stub page.</Typography>
        </CardContent>
      </Card>
    </Layout>
  );
}



