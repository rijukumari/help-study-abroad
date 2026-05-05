'use client'
import { useEffect, useState, useCallback, memo } from 'react'
import {
  Box, Typography, TextField, InputAdornment, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Paper,
  TablePagination, CircularProgress, Chip, Avatar, Button, Alert
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { useRouter } from 'next/navigation'
import AuthGuard from '@/components/auth/AuthGuard'
import AppLayout from '@/components/layout/AppLayout'
import { useUsersStore } from '@/store'

// Memoized row to avoid unnecessary re-renders
const UserRow = memo(({ user, onView }: { user: any; onView: (id: number) => void }) => (
  <TableRow hover sx={{ cursor: 'pointer' }} onClick={() => onView(user.id)}>
    <TableCell>
      <Box display="flex" alignItems="center" gap={1.5}>
        <Avatar src={user.image} alt={user.firstName} sx={{ width: 36, height: 36 }} />
        <Box>
          <Typography variant="body2" fontWeight={600}>{user.firstName} {user.lastName}</Typography>
          <Typography variant="caption" color="text.secondary">{user.email}</Typography>
        </Box>
      </Box>
    </TableCell>
    <TableCell>{user.gender}</TableCell>
    <TableCell>{user.phone}</TableCell>
    <TableCell>{user.company?.name || '—'}</TableCell>
    <TableCell>
      <Chip label="View" size="small" color="primary" variant="outlined" onClick={(e) => { e.stopPropagation(); onView(user.id) }} />
    </TableCell>
  </TableRow>
))
UserRow.displayName = 'UserRow'

const LIMIT = 10

export default function UsersPage() {
  const [page, setPage] = useState(0)
  const [search, setSearch] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const { users, total, loading, error, fetchUsers } = useUsersStore()
  const router = useRouter()

  // Use API-side pagination instead of loading large lists (performance optimization)
  useEffect(() => {
    fetchUsers(LIMIT, page * LIMIT, search)
  }, [fetchUsers, page, search])

  const handleSearch = useCallback(() => {
    setPage(0)
    setSearch(searchInput)
  }, [searchInput])

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch()
  }, [handleSearch])

  const handleClear = useCallback(() => {
    setSearchInput('')
    setSearch('')
    setPage(0)
  }, [])

  const viewUser = useCallback((id: number) => router.push(`/users/${id}`), [router])

  return (
    <AuthGuard>
      <AppLayout>
        <Box mb={3} display="flex" alignItems="center" justifyContent="space-between" flexWrap="wrap" gap={2}>
          <Typography variant="h5" fontWeight={700}>Users</Typography>
        </Box>

        {/* Search Bar */}
        <Box mb={3} display="flex" gap={1}>
          <TextField
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search by name, email..."
            size="small"
            sx={{ width: 300 }}
            InputProps={{
              startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment>,
            }}
          />
          <Button variant="contained" onClick={handleSearch}>Search</Button>
          {search && <Button variant="outlined" onClick={handleClear}>Clear</Button>}
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <TableContainer component={Paper} elevation={2}>
          <Table>
            <TableHead sx={{ bgcolor: '#F0F4FF' }}>
              <TableRow>
                <TableCell><b>User</b></TableCell>
                <TableCell><b>Gender</b></TableCell>
                <TableCell><b>Phone</b></TableCell>
                <TableCell><b>Company</b></TableCell>
                <TableCell><b>Action</b></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 5 }}>
                    <CircularProgress />
                  </TableCell>
                </TableRow>
              ) : users.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center">No users found.</TableCell>
                </TableRow>
              ) : (
                users.map((u) => <UserRow key={u.id} user={u} onView={viewUser} />)
              )}
            </TableBody>
          </Table>
          <TablePagination
            component="div"
            count={total}
            page={page}
            rowsPerPage={LIMIT}
            rowsPerPageOptions={[LIMIT]}
            onPageChange={(_, p) => setPage(p)}
          />
        </TableContainer>
      </AppLayout>
    </AuthGuard>
  )
}
