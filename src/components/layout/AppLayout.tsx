'use client'
import {
  AppBar, Toolbar, Typography, Drawer, List, ListItem,
  ListItemButton, ListItemIcon, ListItemText, Box, IconButton,
  Avatar, Tooltip, Divider
} from '@mui/material'
import DashboardIcon from '@mui/icons-material/Dashboard'
import PeopleIcon from '@mui/icons-material/People'
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag'
import LogoutIcon from '@mui/icons-material/Logout'
import SchoolIcon from '@mui/icons-material/School'
import { useRouter, usePathname } from 'next/navigation'
import { useAuthStore } from '@/store'
import { useCallback } from 'react'

const DRAWER_WIDTH = 240

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: <DashboardIcon /> },
  { label: 'Users', href: '/users', icon: <PeopleIcon /> },
  { label: 'Products', href: '/products', icon: <ShoppingBagIcon /> },
]

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const { user, logout } = useAuthStore()

  const handleLogout = useCallback(() => {
    logout()
    router.replace('/login')
  }, [logout, router])

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: DRAWER_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            boxSizing: 'border-box',
            bgcolor: '#1565C0',
            color: '#fff',
          },
        }}
      >
        <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
          <SchoolIcon sx={{ color: '#FFD54F', fontSize: 32 }} />
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, lineHeight: 1.2 }}>
            Help Study<br />
            <span style={{ fontSize: 12, fontWeight: 400, opacity: 0.85 }}>Abroad Admin</span>
          </Typography>
        </Box>
        <Divider sx={{ borderColor: 'rgba(255,255,255,0.15)' }} />
        <List sx={{ mt: 1 }}>
          {navItems.map((item) => (
            <ListItem key={item.href} disablePadding>
              <ListItemButton
                selected={pathname.startsWith(item.href)}
                onClick={() => router.push(item.href)}
                sx={{
                  mx: 1, borderRadius: 2, mb: 0.5,
                  '&.Mui-selected': { bgcolor: 'rgba(255,255,255,0.18)' },
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' },
                  color: '#fff',
                }}
              >
                <ListItemIcon sx={{ color: '#FFD54F', minWidth: 36 }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.label} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Box sx={{ mt: 'auto', p: 2 }}>
          <Divider sx={{ borderColor: 'rgba(255,255,255,0.15)', mb: 1 }} />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Avatar sx={{ bgcolor: '#FF6F00', width: 36, height: 36, fontSize: 14 }}>
              {user?.firstName?.[0]}{user?.lastName?.[0]}
            </Avatar>
            <Box flex={1} sx={{ overflow: 'hidden' }}>
              <Typography variant="body2" noWrap sx={{ color: '#fff', fontWeight: 600 }}>
                {user?.firstName} {user?.lastName}
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.65)' }} noWrap>
                {user?.email}
              </Typography>
            </Box>
            <Tooltip title="Logout">
              <IconButton onClick={handleLogout} size="small" sx={{ color: '#FFD54F' }}>
                <LogoutIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      </Drawer>

      {/* Main content */}
      <Box component="main" sx={{ flexGrow: 1, bgcolor: '#F4F6FB', minHeight: '100vh' }}>
        <AppBar position="static" elevation={0} sx={{ bgcolor: '#fff', borderBottom: '1px solid #E0E7EF' }}>
          <Toolbar>
            <Typography variant="h6" sx={{ color: '#1565C0', fontWeight: 700 }}>
              {navItems.find((n) => pathname.startsWith(n.href))?.label || 'Dashboard'}
            </Typography>
          </Toolbar>
        </AppBar>
        <Box sx={{ p: 3 }}>{children}</Box>
      </Box>
    </Box>
  )
}
