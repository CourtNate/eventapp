import { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Button,
  Container,
  Grid,
  Typography,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Divider,
} from '@mui/material';
import EventIcon from '@mui/icons-material/Event';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { format } from 'date-fns';

// Mock data for featured events
const featuredEvents = [
  {
    id: 1,
    title: 'Tech Conference 2023',
    description: 'Join us for the biggest tech conference of the year featuring keynotes from industry leaders.',
    date: new Date('2023-11-15T09:00:00'),
    location: 'San Francisco, CA',
    image: 'https://source.unsplash.com/random/800x600/?conference',
  },
  {
    id: 2,
    title: 'Music Festival',
    description: 'A weekend of amazing music performances from top artists across multiple genres.',
    date: new Date('2023-10-20T16:00:00'),
    location: 'Austin, TX',
    image: 'https://source.unsplash.com/random/800x600/?festival',
  },
  {
    id: 3,
    title: 'Food & Wine Expo',
    description: 'Taste exquisite dishes and fine wines from renowned chefs and wineries.',
    date: new Date('2023-09-25T18:00:00'),
    location: 'New York, NY',
    image: 'https://source.unsplash.com/random/800x600/?food',
  },
];

const Home = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    // In a real app, this would fetch from an API
    setEvents(featuredEvents);
  }, []);

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'white',
          py: 8,
          borderRadius: 2,
          mb: 6,
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(https://source.unsplash.com/random/1600x900/?event)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography
            component="h1"
            variant="h2"
            align="center"
            gutterBottom
            sx={{ fontWeight: 'bold' }}
          >
            Discover Amazing Events
          </Typography>
          <Typography variant="h5" align="center" paragraph>
            Find and join exciting events happening around you or create your own event and invite others.
          </Typography>
          <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center', gap: 2 }}>
            <Button
              variant="contained"
              color="secondary"
              size="large"
              component={RouterLink}
              to="/events"
            >
              Browse Events
            </Button>
            <Button
              variant="outlined"
              color="inherit"
              size="large"
              component={RouterLink}
              to="/create-event"
              sx={{ borderColor: 'white', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255, 255, 255, 0.1)' } }}
            >
              Create Event
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Featured Events Section */}
      <Container>
        <Typography
          component="h2"
          variant="h3"
          align="center"
          gutterBottom
          sx={{ mb: 4 }}
        >
          Featured Events
        </Typography>
        <Grid container spacing={4}>
          {events.map((event) => (
            <Grid item key={event.id} xs={12} sm={6} md={4}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: '0.3s',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: '0 12px 20px rgba(0, 0, 0, 0.1)',
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={event.image}
                  alt={event.title}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography gutterBottom variant="h5" component="h2">
                    {event.title}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <EventIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                    <Typography variant="body2" color="text.secondary">
                      {format(event.date, 'EEEE, MMMM d, yyyy')}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <AccessTimeIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                    <Typography variant="body2" color="text.secondary">
                      {format(event.date, 'h:mm a')}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <LocationOnIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                    <Typography variant="body2" color="text.secondary">
                      {event.location}
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {event.description}
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button
                    size="small"
                    color="primary"
                    component={RouterLink}
                    to={`/events/${event.id}`}
                  >
                    View Details
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Button
            variant="outlined"
            color="primary"
            size="large"
            component={RouterLink}
            to="/events"
          >
            View All Events
          </Button>
        </Box>
      </Container>

      {/* How It Works Section */}
      <Box sx={{ bgcolor: 'grey.100', py: 8, mt: 8, borderRadius: 2 }}>
        <Container>
          <Typography
            component="h2"
            variant="h3"
            align="center"
            gutterBottom
            sx={{ mb: 6 }}
          >
            How It Works
          </Typography>
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    bgcolor: 'primary.main',
                    color: 'white',
                    mb: 2,
                  }}
                >
                  <Typography variant="h4">1</Typography>
                </Box>
                <Typography variant="h5" gutterBottom>
                  Discover Events
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Browse through a wide range of events happening near you or anywhere in the world.
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    bgcolor: 'primary.main',
                    color: 'white',
                    mb: 2,
                  }}
                >
                  <Typography variant="h4">2</Typography>
                </Box>
                <Typography variant="h5" gutterBottom>
                  Join or Create
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Register for events that interest you or create your own event and invite others.
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    bgcolor: 'primary.main',
                    color: 'white',
                    mb: 2,
                  }}
                >
                  <Typography variant="h4">3</Typography>
                </Box>
                <Typography variant="h5" gutterBottom>
                  Enjoy and Connect
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Attend events, meet new people, and create memorable experiences.
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;