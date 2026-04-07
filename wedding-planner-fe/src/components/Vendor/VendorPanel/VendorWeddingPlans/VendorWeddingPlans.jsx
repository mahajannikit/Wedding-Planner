/* eslint-disable indent */
import DialogBox from "@src/components/Admin/Common/DialogBox/DialogBox";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { useError } from "@src/hooks/useError";
import {
  addVendorWeddingPlan,
  deleteVendorWeddingPlan,
  updateVendorWeddingPlan,
} from "@src/services/api/weddingPlans.service";
import { getCitiesAPI } from "@src/services/api/location.service";
import { selectCities, selectVendorCategories } from "@src/store/slices/siteGlobals";
import { VendorPanelSectionWrapper } from "@src/theme/Global.styles";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const emptyForm = () => ({
  title: "",
  description: "",
  price: "",
  imagesText: "",
  location: "",
  category: "",
});

function VendorWeddingPlans({ plans: initialPlans = [], error }) {
  useError(error);
  const cities = useSelector(selectCities);
  const vendorCategories = useSelector(selectVendorCategories);
  const [citiesFallback, setCitiesFallback] = useState([]);

  const [plans, setPlans] = useState(initialPlans);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm());
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setPlans(initialPlans);
  }, [initialPlans]);

  const normalizedCities = Array.isArray(cities?.[0]?.data)
    ? cities[0].data
    : Array.isArray(cities)
      ? cities
      : [];

  useEffect(() => {
    const loadCities = async () => {
      if (normalizedCities.length > 0) return;
      const response = await getCitiesAPI();
      if (Array.isArray(response?.[0]?.data)) {
        setCitiesFallback(response[0].data);
      } else if (Array.isArray(response?.data)) {
        setCitiesFallback(response.data);
      } else if (Array.isArray(response)) {
        setCitiesFallback(response);
      }
    };
    loadCities();
  }, [normalizedCities.length]);

  const cityOptions = normalizedCities.length > 0 ? normalizedCities : citiesFallback;

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm());
    setDialogOpen(true);
  };

  const openEdit = (plan) => {
    setEditingId(plan._id);
    setForm({
      title: plan.title || "",
      description: plan.description || "",
      price: String(plan.price ?? ""),
      imagesText: (plan.images || []).join("\n"),
      location: plan.location?._id || plan.location || "",
      category: plan.category?._id || plan.category || "",
    });
    setDialogOpen(true);
  };

  const parseImages = (imagesText) =>
    imagesText
      .split(/[\n,]/)
      .map((s) => s.trim())
      .filter(Boolean);

  const handleSave = async () => {
    if (!form.title || !form.price || !form.location || !form.category) {
      return;
    }
    const body = {
      title: form.title.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      images: parseImages(form.imagesText),
      location: form.location,
      category: form.category,
    };
    setSaving(true);
    try {
      if (editingId) {
        const res = await updateVendorWeddingPlan(editingId, body);
        if (res?.code && res.result) {
          setPlans((prev) => prev.map((p) => (p._id === editingId ? res.result : p)));
          setDialogOpen(false);
        }
      } else {
        const res = await addVendorWeddingPlan(body);
        if (res?.code && res.result) {
          setPlans((prev) => [res.result, ...prev]);
          setDialogOpen(false);
        }
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      const res = await deleteVendorWeddingPlan(deleteId);
      if (res?.code) {
        setPlans((prev) => prev.filter((p) => p._id !== deleteId));
        setDeleteId(null);
      }
    } finally {
      setDeleting(false);
    }
  };

  return (
    <VendorPanelSectionWrapper>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h5" component="h1">
          Wedding plans
        </Typography>
        <Button variant="contained" onClick={openAdd}>
          Add plan
        </Button>
      </Box>

      <Dialog open={dialogOpen} onClose={() => !saving && setDialogOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>{editingId ? "Edit plan" : "New plan"}</DialogTitle>
        <DialogContent>
          <TextField
            label="Title"
            fullWidth
            required
            margin="normal"
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
          />
          <TextField
            label="Description"
            fullWidth
            multiline
            minRows={3}
            margin="normal"
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
          />
          <TextField
            label="Price (INR)"
            fullWidth
            required
            type="number"
            margin="normal"
            value={form.price}
            onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
          />
          <TextField
            label="Image URLs (one per line or comma-separated)"
            fullWidth
            multiline
            minRows={3}
            margin="normal"
            value={form.imagesText}
            onChange={(e) => setForm((f) => ({ ...f, imagesText: e.target.value }))}
          />
          <FormControl fullWidth margin="normal" required>
            <InputLabel id="plan-city-label">City</InputLabel>
            <Select
              labelId="plan-city-label"
              label="City"
              value={form.location}
              onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
            >
              {cityOptions.map((c) => (
                <MenuItem key={c._id} value={c._id}>
                  {c.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth margin="normal" required>
            <InputLabel id="plan-cat-label">Category</InputLabel>
            <Select
              labelId="plan-cat-label"
              label="Category"
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            >
              {vendorCategories.map((c) => (
                <MenuItem key={c._id} value={c._id}>
                  {c.categoryName}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)} disabled={saving}>
            Cancel
          </Button>
          <Button variant="contained" onClick={handleSave} disabled={saving}>
            {saving ? "Saving…" : "Save"}
          </Button>
        </DialogActions>
      </Dialog>

      <DialogBox
        open={Boolean(deleteId)}
        handleClose={() => !deleting && setDeleteId(null)}
        title="Delete plan?"
        content="This cannot be undone."
        submitHandler={handleDelete}
        loading={deleting}
        submitBtnLabel="Delete"
      />

      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {plans.length === 0 && (
          <Typography color="text.secondary">No plans yet. Create your first package.</Typography>
        )}
        {plans.map((plan) => (
          <Card key={plan._id} variant="outlined">
            <CardContent>
              <Typography variant="h6">{plan.title}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                {plan.description}
              </Typography>
              <Typography variant="subtitle1" fontWeight={600}>
                ₹{Number(plan.price).toLocaleString("en-IN")}
              </Typography>
              <Typography variant="caption" display="block">
                {plan.location?.name || ""} · {plan.category?.categoryName || ""}
              </Typography>
            </CardContent>
            <CardActions>
              <Button size="small" onClick={() => openEdit(plan)}>
                Edit
              </Button>
              <Button size="small" color="error" onClick={() => setDeleteId(plan._id)}>
                Delete
              </Button>
            </CardActions>
          </Card>
        ))}
      </Box>
    </VendorPanelSectionWrapper>
  );
}

export default VendorWeddingPlans;
