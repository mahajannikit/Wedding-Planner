/* eslint-disable indent */
import { DesktopDatePicker } from "@mui/x-date-pickers";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import { userType } from "@src/lib/constants/auth.constants";
import { ROUTES } from "@src/lib/constants/routes";
import { useError } from "@src/hooks/useError";
import { createBookingRequest } from "@src/services/api/weddingPlans.service";
import { selectIsAuthenticated, selectUserRole } from "@src/store/slices/auth.slice";
import { SectionWrapper } from "@src/theme/Global.styles";
import moment from "moment";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { getAllWishlist } from "@src/services/api/wishlistService";
import WishlistButton from "@src/components/Global/WishlistButton/WishlistButton";

const placeholderImg =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='240'%3E%3Crect fill='%23eee' width='100%25' height='100%25'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23999' font-family='sans-serif' font-size='18'%3EPhoto%3C/text%3E%3C/svg%3E";

function WeddingPlansPage({ plans = [], error }) {
  useError(error);
  const router = useRouter();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const userRole = useSelector(selectUserRole);

  const [bookOpen, setBookOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [bookingDate, setBookingDate] = useState(moment());
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { data: wishlistVendorsData } = useQuery({
    queryKey: ["wishlist", "vendors", "plans"],
    enabled: isAuthenticated && userRole === userType.CUSTOMER,
    queryFn: () =>
      getAllWishlist({
        params: {
          limit: 1000,
          page: 1,
          itemType: "vendor",
        },
      }),
  });

  const wishlistedVendorIds = useMemo(() => {
    const vendorDataList = wishlistVendorsData?.data || [];
    return new Set(vendorDataList.map((w) => w?.vendorData?._id?.toString?.()).filter(Boolean));
  }, [wishlistVendorsData]);

  const openBook = (plan) => {
    if (!isAuthenticated || userRole !== userType.CUSTOMER) {
      router.push(`${ROUTES.HOME.LOGIN}?redirect=${encodeURIComponent(ROUTES.PLANS.INDEX)}`);
      return;
    }
    setSelectedPlan(plan);
    setBookingDate(moment());
    setNote("");
    setBookOpen(true);
  };

  const handleBookSubmit = async () => {
    if (!selectedPlan?._id) return;
    setSubmitting(true);
    try {
      const res = await createBookingRequest({
        planId: selectedPlan._id,
        bookingDate: bookingDate.toDate().toISOString(),
        note: note.trim(),
      });
      if (res?.code) {
        setBookOpen(false);
        setSelectedPlan(null);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SectionWrapper>
      <Box sx={{ maxWidth: 1200, mx: "auto", px: { xs: 2, md: 3 } }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 3 }}>
          Wedding plans &amp; packages
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Browse vendor packages and request a booking. You need a customer account to book.
        </Typography>

        <Grid container spacing={3}>
          {plans?.length === 0 && (
            <Grid item xs={12}>
              <Typography color="text.secondary">No plans available yet.</Typography>
            </Grid>
          )}
          {plans.map((plan) => {
            const img = plan.images?.[0] || placeholderImg;
            const vendor = plan.vendorId;
            const vendorSlug = vendor?.vendorSlug || "";
            const cityName = plan.location?.name || "";
            return (
              <Grid item xs={12} sm={6} md={4} key={plan._id}>
                <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
                  <CardMedia component="img" height="200" image={img} alt={plan.title} />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" gutterBottom>
                      {plan.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      {plan.description?.slice(0, 120)}
                      {plan.description?.length > 120 ? "…" : ""}
                    </Typography>
                    <Typography variant="subtitle1" fontWeight={600}>
                      ₹{Number(plan.price).toLocaleString("en-IN")}
                    </Typography>
                    {cityName && (
                      <Typography variant="caption" display="block" color="text.secondary">
                        {cityName}
                      </Typography>
                    )}
                    {vendor?.businessName && (
                      <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                        {vendorSlug ? (
                          <Link
                            href={`${ROUTES.VENDOR.DETAILS}/${vendorSlug}`}
                            style={{ textDecoration: "underline" }}
                          >
                            {vendor.businessName}
                          </Link>
                        ) : (
                          vendor.businessName
                        )}
                      </Typography>
                    )}
                  </CardContent>
                  <CardActions sx={{ px: 2, pb: 2 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1, width: "100%" }}>
                      {vendor?._id && (
                        <WishlistButton
                          itemId={vendor._id}
                          itemType="vendor"
                          isWishlisted={wishlistedVendorIds.has(vendor._id.toString())}
                        />
                      )}
                      <Button
                        variant="contained"
                        size="small"
                        onClick={() => openBook(plan)}
                        sx={{ ml: "auto" }}
                      >
                        Book
                      </Button>
                    </Box>
                  </CardActions>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Box>

      <Dialog open={bookOpen} onClose={() => !submitting && setBookOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Request booking</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ mb: 2 }}>
            {selectedPlan?.title}
          </Typography>
          <DesktopDatePicker
            label="Preferred date"
            value={bookingDate}
            onChange={(v) => v && setBookingDate(v)}
            slotProps={{
              textField: { fullWidth: true, sx: { mb: 2, mt: 1 } },
            }}
          />
          <TextField
            label="Note (optional)"
            multiline
            minRows={2}
            fullWidth
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setBookOpen(false)} disabled={submitting}>
            Cancel
          </Button>
          <Button variant="contained" onClick={handleBookSubmit} disabled={submitting}>
            {submitting ? "Sending…" : "Confirm"}
          </Button>
        </DialogActions>
      </Dialog>
    </SectionWrapper>
  );
}

export default WeddingPlansPage;
