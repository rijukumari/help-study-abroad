'use client'
import { useEffect } from 'react'
import {
  Box, Typography, Paper, Grid, Avatar, Chip, Button,
  CircularProgress, Alert, Divider
} from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { useRouter } from 'next/navigation'
import AuthGuard from '@/components/auth/AuthGuard'
import AppLayout from '@/components/layout/AppLayout'
import { useUsersStore } from '@/store'

function InfoItem({ label, value }: { label: string; value?: any }) {
  return (
    <Box>
      <Typography variant="caption" color="text.secondary" fontWeight={600} textTransform="uppercase" letterSpacing={0.5}>
        {label}
      </Typography>
      <Typography variant="body1" fontWeight={500}>{value || '—'}</Typography>
    </Box>
  )
}

export default function UserDetailPage({ params }: { params: { id: string } }) {
  const { currentUser, loading, error, fetchUserById } = useUsersStore()
  const router = useRouter()

  useEffect(() => {
    fetchUserById(Number(params.id))
  }, [fetchUserById, params.id])

  return (
    <AuthGuard>
      <AppLayout>
        {/* Back to Users link */}
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => router.push('/users')}
          sx={{ mb: 3 }}
        >
          Back to Users
        </Button>

        {loading && (
          <Box textAlign="center" py={6}><CircularProgress /></Box>
        )}
        {error && <Alert severity="error">{error}</Alert>}

        {currentUser && !loading && (
          <Paper elevation={2} sx={{ p: 4, maxWidth: 860 }}>
            {/* Header */}
            <Box display="flex" gap={3} alignItems="center" mb={4} flexWrap="wrap">
              <Avatar src={currentUser.image} sx={{ width: 90, height: 90 }} />
              <Box>
                <Typography variant="h4" fontWeight={800}>
                  {currentUser.firstName} {currentUser.maidenName ? `"${currentUser.maidenName}"` : ''} {currentUser.lastName}
                </Typography>
                <Typography color="text.secondary">{currentUser.email}</Typography>
                <Box display="flex" gap={1} mt={1} flexWrap="wrap">
                  <Chip label={currentUser.gender} size="small" />
                  <Chip label={currentUser.role} size="small" color="primary" variant="outlined" />
                  {currentUser.university && <Chip label={currentUser.university} size="small" color="secondary" variant="outlined" />}
                </Box>
              </Box>
            </Box>

            <Divider sx={{ mb: 3 }} />

            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}><InfoItem label="Phone" value={currentUser.phone} /></Grid>
              <Grid item xs={12} sm={6}><InfoItem label="Age" value={currentUser.age} /></Grid>
              <Grid item xs={12} sm={6}><InfoItem label="Birth Date" value={currentUser.birthDate} /></Grid>
              <Grid item xs={12} sm={6}><InfoItem label="Blood Group" value={currentUser.bloodGroup} /></Grid>

              <Grid item xs={12}><Divider><Typography variant="caption" color="text.secondary">Address</Typography></Divider></Grid>
              <Grid item xs={12} sm={6}><InfoItem label="City" value={currentUser.address?.city} /></Grid>
              <Grid item xs={12} sm={6}><InfoItem label="State" value={currentUser.address?.state} /></Grid>
              <Grid item xs={12} sm={6}><InfoItem label="Country" value={currentUser.address?.country} /></Grid>
              <Grid item xs={12} sm={6}><InfoItem label="Postal Code" value={currentUser.address?.postalCode} /></Grid>

              <Grid item xs={12}><Divider><Typography variant="caption" color="text.secondary">Company</Typography></Divider></Grid>
              <Grid item xs={12} sm={6}><InfoItem label="Company" value={currentUser.company?.name} /></Grid>
              <Grid item xs={12} sm={6}><InfoItem label="Department" value={currentUser.company?.department} /></Grid>
              <Grid item xs={12} sm={6}><InfoItem label="Job Title" value={currentUser.company?.title} /></Grid>
            </Grid>
          </Paper>
        )}
      </AppLayout>
    </AuthGuard>
  )
}
