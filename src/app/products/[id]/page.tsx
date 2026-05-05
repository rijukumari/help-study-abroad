'use client'
import { useEffect, useState, useCallback } from 'react'
import {
  Box, Typography, Paper, Grid, Button, CircularProgress,
  Alert, Chip, Rating, Divider, IconButton
} from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos'
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos'
import { useRouter } from 'next/navigation'
import AuthGuard from '@/components/auth/AuthGuard'
import AppLayout from '@/components/layout/AppLayout'
import { useProductsStore } from '@/store'

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const { currentProduct: p, loading, error, fetchProductById } = useProductsStore()
  const [imgIndex, setImgIndex] = useState(0)
  const router = useRouter()

  useEffect(() => {
    fetchProductById(Number(params.id))
    setImgIndex(0)
  }, [fetchProductById, params.id])

  const prev = useCallback(() => {
    if (p?.images) setImgIndex((i) => (i - 1 + p.images.length) % p.images.length)
  }, [p])

  const next = useCallback(() => {
    if (p?.images) setImgIndex((i) => (i + 1) % p.images.length)
  }, [p])

  return (
    <AuthGuard>
      <AppLayout>
        <Button startIcon={<ArrowBackIcon />} onClick={() => router.push('/products')} sx={{ mb: 3 }}>
          Back to Products
        </Button>

        {loading && <Box textAlign="center" py={8}><CircularProgress /></Box>}
        {error && <Alert severity="error">{error}</Alert>}

        {p && !loading && (
          <Paper elevation={2} sx={{ p: 4, maxWidth: 960 }}>
            <Grid container spacing={4}>
              {/* Image Carousel */}
              <Grid item xs={12} md={5}>
                <Box sx={{ position: 'relative', bgcolor: '#F8F8F8', borderRadius: 3, overflow: 'hidden' }}>
                  <Box
                    component="img"
                    src={p.images?.[imgIndex] || p.thumbnail}
                    alt={p.title}
                    sx={{ width: '100%', height: 320, objectFit: 'contain', display: 'block', p: 2 }}
                  />
                  {p.images?.length > 1 && (
                    <>
                      <IconButton
                        onClick={prev}
                        sx={{ position: 'absolute', left: 4, top: '50%', transform: 'translateY(-50%)', bgcolor: 'rgba(255,255,255,0.8)' }}
                      >
                        <ArrowBackIosIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        onClick={next}
                        sx={{ position: 'absolute', right: 4, top: '50%', transform: 'translateY(-50%)', bgcolor: 'rgba(255,255,255,0.8)' }}
                      >
                        <ArrowForwardIosIcon fontSize="small" />
                      </IconButton>
                      <Box display="flex" justifyContent="center" gap={0.5} pb={1}>
                        {p.images.map((_: any, i: number) => (
                          <Box
                            key={i}
                            onClick={() => setImgIndex(i)}
                            sx={{
                              width: 8, height: 8, borderRadius: '50%',
                              bgcolor: i === imgIndex ? 'primary.main' : 'grey.300',
                              cursor: 'pointer', transition: 'background 0.2s',
                            }}
                          />
                        ))}
                      </Box>
                    </>
                  )}
                </Box>
                {/* Thumbnails */}
                <Box display="flex" gap={1} mt={2} flexWrap="wrap">
                  {p.images?.map((img: string, i: number) => (
                    <Box
                      key={i}
                      component="img"
                      src={img}
                      onClick={() => setImgIndex(i)}
                      sx={{
                        width: 56, height: 56, objectFit: 'contain', borderRadius: 1,
                        border: i === imgIndex ? '2px solid #1565C0' : '2px solid transparent',
                        cursor: 'pointer', bgcolor: '#F0F4FF', p: 0.5,
                      }}
                    />
                  ))}
                </Box>
              </Grid>

              {/* Details */}
              <Grid item xs={12} md={7}>
                <Chip label={p.category} size="small" color="secondary" sx={{ textTransform: 'capitalize', mb: 1 }} />
                <Typography variant="h4" fontWeight={800} gutterBottom>{p.title}</Typography>
                <Typography variant="body1" color="text.secondary" mb={2}>{p.description}</Typography>

                <Box display="flex" alignItems="center" gap={2} mb={2}>
                  <Typography variant="h4" color="primary" fontWeight={700}>${p.price}</Typography>
                  {p.discountPercentage > 0 && (
                    <Chip label={`-${Math.round(p.discountPercentage)}% OFF`} color="error" size="small" />
                  )}
                </Box>

                <Box display="flex" alignItems="center" gap={1} mb={3}>
                  <Rating value={p.rating} precision={0.5} readOnly />
                  <Typography variant="body2" color="text.secondary">({p.rating} / 5)</Typography>
                </Box>

                <Divider sx={{ mb: 2 }} />

                <Grid container spacing={1.5}>
                  {[
                    ['Brand', p.brand],
                    ['SKU', p.sku],
                    ['Stock', p.stock],
                    ['Availability', p.availabilityStatus],
                    ['Warranty', p.warrantyInformation],
                    ['Shipping', p.shippingInformation],
                    ['Return Policy', p.returnPolicy],
                    ['Min. Order Qty', p.minimumOrderQuantity],
                  ].map(([label, val]) => val ? (
                    <Grid item xs={12} sm={6} key={label as string}>
                      <Typography variant="caption" color="text.secondary" fontWeight={600}>{label}</Typography>
                      <Typography variant="body2" fontWeight={500}>{val}</Typography>
                    </Grid>
                  ) : null)}
                </Grid>

                {p.tags?.length > 0 && (
                  <Box mt={2} display="flex" gap={0.5} flexWrap="wrap">
                    {p.tags.map((t: string) => <Chip key={t} label={t} size="small" variant="outlined" />)}
                  </Box>
                )}
              </Grid>
            </Grid>
          </Paper>
        )}
      </AppLayout>
    </AuthGuard>
  )
}
