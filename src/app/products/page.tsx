'use client'
import { useEffect, useState, useCallback, memo } from 'react'
import {
  Box, Typography, TextField, InputAdornment, Grid, Card,
  CardContent, CardMedia, CardActionArea, Chip, MenuItem, Select,
  FormControl, InputLabel, Pagination, CircularProgress, Rating,
  Button, Alert, Stack
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import { useRouter } from 'next/navigation'
import AuthGuard from '@/components/auth/AuthGuard'
import AppLayout from '@/components/layout/AppLayout'
import { useProductsStore } from '@/store'

// Memoized product card to reduce re-renders
const ProductCard = memo(({ product, onView }: { product: any; onView: (id: number) => void }) => (
  <Card elevation={2} sx={{ height: '100%', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)' } }}>
    <CardActionArea onClick={() => onView(product.id)} sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
      <CardMedia
        component="img"
        height="180"
        image={product.thumbnail}
        alt={product.title}
        sx={{ objectFit: 'contain', bgcolor: '#F8F8F8', p: 1 }}
      />
      <CardContent sx={{ flex: 1 }}>
        <Typography variant="body2" color="text.secondary" gutterBottom sx={{ textTransform: 'capitalize' }}>
          {product.category}
        </Typography>
        <Typography variant="subtitle1" fontWeight={700} noWrap>{product.title}</Typography>
        <Box display="flex" alignItems="center" gap={1} mt={0.5}>
          <Typography variant="h6" color="primary" fontWeight={700}>${product.price}</Typography>
          {product.discountPercentage > 0 && (
            <Chip label={`-${Math.round(product.discountPercentage)}%`} size="small" color="error" />
          )}
        </Box>
        <Box display="flex" alignItems="center" gap={0.5} mt={0.5}>
          <Rating value={product.rating} precision={0.5} readOnly size="small" />
          <Typography variant="caption" color="text.secondary">({product.rating})</Typography>
        </Box>
      </CardContent>
    </CardActionArea>
  </Card>
))
ProductCard.displayName = 'ProductCard'

const LIMIT = 12

export default function ProductsPage() {
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [category, setCategory] = useState('')
  const { products, total, categories, loading, error, fetchProducts, fetchCategories } = useProductsStore()
  const router = useRouter()

  useEffect(() => { fetchCategories() }, [fetchCategories])

  // API-side pagination for performance
  useEffect(() => {
    fetchProducts(LIMIT, (page - 1) * LIMIT, search, category)
  }, [fetchProducts, page, search, category])

  const handleSearch = useCallback(() => {
    setPage(1)
    setSearch(searchInput)
  }, [searchInput])

  const handleCategoryChange = useCallback((val: string) => {
    setCategory(val)
    setSearch('')
    setSearchInput('')
    setPage(1)
  }, [])

  const totalPages = Math.ceil(total / LIMIT)

  return (
    <AuthGuard>
      <AppLayout>
        <Box mb={3}>
          <Typography variant="h5" fontWeight={700}>Products</Typography>
        </Box>

        {/* Filters */}
        <Box mb={3} display="flex" gap={2} flexWrap="wrap" alignItems="center">
          <TextField
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Search products..."
            size="small"
            sx={{ width: 260 }}
            InputProps={{
              startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment>,
            }}
          />
          <Button variant="contained" onClick={handleSearch} disabled={!!category}>Search</Button>

          <FormControl size="small" sx={{ minWidth: 200 }}>
            <InputLabel>Category</InputLabel>
            <Select
              value={category}
              label="Category"
              onChange={(e) => handleCategoryChange(e.target.value)}
            >
              <MenuItem value="">All Categories</MenuItem>
              {categories.map((c) => (
                <MenuItem key={c} value={c} sx={{ textTransform: 'capitalize' }}>{c}</MenuItem>
              ))}
            </Select>
          </FormControl>

          {(search || category) && (
            <Button variant="outlined" onClick={() => { setSearch(''); setSearchInput(''); setCategory(''); setPage(1) }}>
              Clear
            </Button>
          )}
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        {loading ? (
          <Box textAlign="center" py={8}><CircularProgress /></Box>
        ) : (
          <>
            <Grid container spacing={3}>
              {products.map((p) => (
                <Grid item key={p.id} xs={12} sm={6} md={4} lg={3}>
                  <ProductCard product={p} onView={(id) => router.push(`/products/${id}`)} />
                </Grid>
              ))}
            </Grid>
            {totalPages > 1 && (
              <Stack alignItems="center" mt={4}>
                <Pagination
                  count={totalPages}
                  page={page}
                  onChange={(_, v) => setPage(v)}
                  color="primary"
                  size="large"
                />
              </Stack>
            )}
          </>
        )}
      </AppLayout>
    </AuthGuard>
  )
}
