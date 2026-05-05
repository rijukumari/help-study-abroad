'use client'
import { useEffect, memo } from 'react'
import {
  Grid, Card, CardContent, Typography, Box, Button,
  Skeleton, Avatar
} from '@mui/material'
import PeopleIcon from '@mui/icons-material/People'
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import { useRouter } from 'next/navigation'
import AuthGuard from '@/components/auth/AuthGuard'
import AppLayout from '@/components/layout/AppLayout'
import { useAuthStore, useUsersStore, useProductsStore } from '@/store'

const StatCard = memo(({ title, value, icon, color, onClick }: any) => (
  <Card
    sx={{ cursor: 'pointer', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)' } }}
    onClick={onClick}
  >
    <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 3 }}>
      <Avatar sx={{ bgcolor: color, width: 56, height: 56 }}>{icon}</Avatar>
      <Box>
        <Typography variant="body2" color="text.secondary">{title}</Typography>
        <Typography variant="h4" fontWeight={700}>{value ?? <Skeleton width={60} />}</Typography>
      </Box>
    </CardContent>
  </Card>
))
StatCard.displayName = 'StatCard'

export default function DashboardPage() {
  const { user } = useAuthStore()
  const { total: totalUsers, fetchUsers } = useUsersStore()
  const { total: totalProducts, fetchProducts } = useProductsStore()
  const router = useRouter()

  useEffect(() => {
    fetchUsers(1, 0)
    fetchProducts(1, 0)
  }, [fetchUsers, fetchProducts])

  return (
    <AuthGuard>
      <AppLayout>
        <Box mb={4}>
          <Typography variant="h4">
            Welcome back, {user?.firstName}! 👋
          </Typography>
          <Typography color="text.secondary" mt={0.5}>
            Here&apos;s a quick overview of your admin panel.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={4}>
            <StatCard
              title="Total Users"
              value={totalUsers || null}
              icon={<PeopleIcon />}
              color="#1565C0"
              onClick={() => router.push('/users')}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <StatCard
              title="Total Products"
              value={totalProducts || null}
              icon={<ShoppingBagIcon />}
              color="#FF6F00"
              onClick={() => router.push('/products')}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <StatCard
              title="API Status"
              value="Live"
              icon={<TrendingUpIcon />}
              color="#2E7D32"
            />
          </Grid>
        </Grid>

        <Box mt={5} display="flex" gap={2} flexWrap="wrap">
          <Button variant="contained" size="large" onClick={() => router.push('/users')}>
            Manage Users
          </Button>
          <Button variant="outlined" size="large" onClick={() => router.push('/products')}>
            Browse Products
          </Button>
        </Box>
      </AppLayout>
    </AuthGuard>
  )
}
