import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Grid,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Stepper,
  Step,
  StepLabel,
  InputAdornment,
} from '@mui/material';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider, DateTimePicker } from '@mui/x-date-pickers';
import AuthContext from '../context/AuthContext';

const categories = [
  'Technology',
  'Music',
  'Food & Drink',
  'Business',
  'Arts',
  'Sports',
  'Education',
  'Health',
  'Other',
];

const steps = ['Basic Information', 'Date & Location', 'Details & Pricing'];

const CreateEvent = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useContext(AuthContext);
  const [activeStep, setActiveStep] = useState(0);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertSeverity, setAlertSeverity] = useState('success');

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    startDate: null,
    endDate: null,
    location: '',
    address: '',
    price: '',
    capacity: '',
    image: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    // Redirect if not authenticated
    if (!isAuthenticated) {
      setAlertMessage('Please log in to create an event');
      setAlertSeverity('warning');
      setShowAlert(true);
      // In a real app, you might want to redirect after a delay
      // setTimeout(() => navigate('/login'), 2000);
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Clear error when field is edited
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  const handleDateChange = (name, date) => {
    setFormData({
      ...formData,
      [name]: date,
    });

    // Clear error when field is edited
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  const validateStep = () => {
    const newErrors = {};

    if (activeStep === 0) {
      if (!formData.title.trim()) newErrors.title = 'Title is required';
      if (!formData.description.trim()) newErrors.description = 'Description is required';
      if (!formData.category) newErrors.category = 'Category is required';
    } else if (activeStep === 1) {
      if (!formData.startDate) newErrors.startDate = 'Start date is required';
      if (!formData.endDate) newErrors.endDate = 'End date is required';
      if (formData.startDate && formData.endDate && formData.startDate > formData.endDate) {
        newErrors.endDate = 'End date must be after start date';
      }
      if (!formData.location.trim()) newErrors.location = 'Location is required';
      if (!formData.address.trim()) newErrors.address = 'Address is required';
    } else if (activeStep === 2) {
      if (formData.price === '') newErrors.price = 'Price is required';
      if (formData.capacity === '') newErrors.capacity = 'Capacity is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      setActiveStep((prevActiveStep) => prevActiveStep + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateStep()) {
      return;
    }

    // In a real app, this would submit to an API
    // const submitEvent = async () => {
    //   try {
    //     const response = await axios.post('/api/events', formData);
    //     navigate(`/events/${response.data.id}`);
    //   } catch (err) {
    //     setAlertMessage('Failed to create event');
    //     setAlertSeverity('error');
    //     setShowAlert(true);
    //   }
    // };
    // submitEvent();

    // For demo purposes, just show success and redirect
    setAlertMessage('Event created successfully!');
    setAlertSeverity('success');
    setShowAlert(true);

    setTimeout(() => {
      navigate('/events');
    }, 2000);
  };

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <>
            <TextField
              fullWidth
              label="Event Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              margin="normal"
              error={!!errors.title}
              helperText={errors.title}
              required
            />
            <TextField
              fullWidth
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              margin="normal"
              multiline
              rows={4}
              error={!!errors.description}
              helperText={errors.description}
              required
            />
            <FormControl fullWidth margin="normal" error={!!errors.category} required>
              <InputLabel id="category-label">Category</InputLabel>
              <Select
                labelId="category-label"
                name="category"
                value={formData.category}
                onChange={handleChange}
                label="Category"
              >
                {categories.map((category) => (
                  <MenuItem key={category} value={category}>
                    {category}
                  </MenuItem>
                ))}
              </Select>
              {errors.category && (
                <Typography variant="caption" color="error">
                  {errors.category}
                </Typography>
              )}
            </FormControl>
            <TextField
              fullWidth
              label="Image URL"
              name="image"
              value={formData.image}
              onChange={handleChange}
              margin="normal"
              placeholder="https://example.com/image.jpg"
            />
          </>
        );
      case 1:
        return (
          <>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <DateTimePicker
                    label="Start Date & Time"
                    value={formData.startDate}
                    onChange={(date) => handleDateChange('startDate', date)}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        fullWidth
                        margin="normal"
                        error={!!errors.startDate}
                        helperText={errors.startDate}
                        required
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <DateTimePicker
                    label="End Date & Time"
                    value={formData.endDate}
                    onChange={(date) => handleDateChange('endDate', date)}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        fullWidth
                        margin="normal"
                        error={!!errors.endDate}
                        helperText={errors.endDate}
                        required
                      />
                    )}
                  />
                </Grid>
              </Grid>
            </LocalizationProvider>
            <TextField
              fullWidth
              label="Location Name"
              name="location"
              value={formData.location}
              onChange={handleChange}
              margin="normal"
              error={!!errors.location}
              helperText={errors.location}
              required
            />
            <TextField
              fullWidth
              label="Address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              margin="normal"
              error={!!errors.address}
              helperText={errors.address}
              required
            />
          </>
        );
      case 2:
        return (
          <>
            <TextField
              fullWidth
              label="Price"
              name="price"
              type="number"
              value={formData.price}
              onChange={handleChange}
              margin="normal"
              InputProps={{
                startAdornment: <InputAdornment position="start">$</InputAdornment>,
              }}
              error={!!errors.price}
              helperText={errors.price}
              required
            />
            <TextField
              fullWidth
              label="Capacity"
              name="capacity"
              type="number"
              value={formData.capacity}
              onChange={handleChange}
              margin="normal"
              error={!!errors.capacity}
              helperText={errors.capacity}
              required
            />
            <Box sx={{ mt: 2 }}>
              <Typography variant="h6" gutterBottom>
                Preview
              </Typography>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h5">{formData.title || 'Event Title'}</Typography>
                <Typography variant="body1" paragraph>
                  {formData.description || 'Event description will appear here.'}
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle1">Category:</Typography>
                    <Typography variant="body2">{formData.category || 'Not specified'}</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle1">Price:</Typography>
                    <Typography variant="body2">
                      {formData.price ? `$${formData.price}` : 'Not specified'}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle1">Location:</Typography>
                    <Typography variant="body2">{formData.location || 'Not specified'}</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle1">Capacity:</Typography>
                    <Typography variant="body2">{formData.capacity || 'Not specified'}</Typography>
                  </Grid>
                </Grid>
              </Paper>
            </Box>
          </>
        );
      default:
        return 'Unknown step';
    }
  };

  return (
    <Container>
      {showAlert && (
        <Alert
          severity={alertSeverity}
          sx={{ mb: 2 }}
          onClose={() => setShowAlert(false)}
        >
          {alertMessage}
        </Alert>
      )}

      <Paper sx={{ p: 4, mb: 4 }}>
        <Typography component="h1" variant="h4" align="center" gutterBottom>
          Create New Event
        </Typography>

        <Stepper activeStep={activeStep} sx={{ pt: 3, pb: 5 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {activeStep === steps.length ? (
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h5" gutterBottom>
              Event details submitted successfully!
            </Typography>
            <Typography variant="subtitle1">
              Your event has been created and is now pending approval.
            </Typography>
            <Button
              variant="contained"
              color="primary"
              onClick={() => navigate('/events')}
              sx={{ mt: 3 }}
            >
              View All Events
            </Button>
          </Box>
        ) : (
          <form onSubmit={activeStep === steps.length - 1 ? handleSubmit : handleNext}>
            {getStepContent(activeStep)}
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
              {activeStep !== 0 && (
                <Button onClick={handleBack} sx={{ mr: 1 }}>
                  Back
                </Button>
              )}
              <Button
                variant="contained"
                color="primary"
                type={activeStep === steps.length - 1 ? 'submit' : 'button'}
                onClick={activeStep === steps.length - 1 ? undefined : handleNext}
              >
                {activeStep === steps.length - 1 ? 'Create Event' : 'Next'}
              </Button>
            </Box>
          </form>
        )}
      </Paper>
    </Container>
  );
};

export default CreateEvent;