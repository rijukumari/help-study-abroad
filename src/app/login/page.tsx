'use client'
import {
  Box, Paper, Typography, TextField, Button,
  Alert, CircularProgress, InputAdornment, IconButton
} from '@mui/material'
import SchoolIcon from '@mui/icons-material/School'
import Visibility from '@mui/icons-material/Visibility'
import VisibilityOff from '@mui/icons-material/VisibilityOff'
import { useState, useCallback, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const { login, loading, error, isAuthenticated } = useAuthStore()
  const router = useRouter()

  useEffect(() => {
    if (isAuthenticated) router.replace('/dashboard')
  }, [isAuthenticated, router])

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    const ok = await login(username, password)
    if (ok) router.replace('/dashboard')
  }, [login, username, password, router])

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1565C0 0%, #0D47A1 50%, #1A237E 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      <Paper
        elevation={24}
        sx={{ width: '100%', maxWidth: 420, p: 5, borderRadius: 4 }}
      >
        {/* Logo */}
        <Box textAlign="center" mb={4}>
          <Box
            sx={{
              width: 64, height: 64, borderRadius: '50%',
              bgcolor: '#1565C0', display: 'inline-flex',
              alignItems: 'center', justifyContent: 'center', mb: 2,
            }}
          >
            <SchoolIcon sx={{ color: '#FFD54F', fontSize: 36 }} />
          </Box>
          <Typography variant="h4" sx={{ color: '#1565C0', fontWeight: 800 }}>
            Help Study Abroad
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            Admin Panel — Sign in to continue
          </Typography>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            fullWidth
            label="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            margin="normal"
            required
            autoFocus
            placeholder="e.g. emilys"
          />
          <TextField
            fullWidth
            label="Password"
            type={showPass ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            margin="normal"
            required
            placeholder="emilyspass"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPass((p) => !p)} edge="end">
                    {showPass ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            disabled={loading || !username || !password}
            sx={{ mt: 3, py: 1.5, fontSize: 16 }}
          >
            {loading ? <CircularProgress size={22} color="inherit" /> : 'Sign In'}
          </Button>
        </Box>

        <Typography variant="caption" color="text.secondary" display="block" textAlign="center" mt={3}>
          Demo credentials: username <b>emilys</b> / password <b>emilyspass</b>
        </Typography>
      </Paper>
    </Box>
  )
}
