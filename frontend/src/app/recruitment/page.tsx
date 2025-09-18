'use client';

import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';
import Layout from '@/components/layout/Layout';

export default function RecruitmentPage() {
  const user = { name: 'Amdework Asefa' };
  return (
    <Layout title="Recruitment" user={user} currentPath="/recruitment">
      <Card>
        <CardContent>
          <Typography variant="h6">Recruitment</Typography>
          <Typography color="text.secondary">Stub page.</Typography>
        </CardContent>
      </Card>
    </Layout>
  );
}



