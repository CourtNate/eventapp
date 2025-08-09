import { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Button,
  TextField,
  InputAdornment,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Pagination,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import EventIcon from '@mui/icons-material/Event';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { format } from 'date-fns';

// Mock data for events
const mockEvents = [
  {
    id: 1,
    title: 'Tech Conference 2023',
    description: 'Join us for the biggest tech conference of the year featuring keynotes from industry leaders.',
    date: new Date('2023-11-15T09:00:00'),
    location: 'San Francisco, CA',
    category: 'Technology',
    image: 'https://source.unsplash.com/random/800x600/?conference',
  },
  {
    id: 2,
    title: 'Music Festival',
    description: 'A weekend of amazing music performances from top artists across multiple genres.',
    date: new Date('2023-10-20T16:00:00'),
    location: 'Austin, TX',
    category: 'Music',
    image: 'https://source.unsplash.com/random/800x600/?festival',
  },
  {
    id: 3,
    title: 'Food & Wine Expo',
    description: 'Taste exquisite dishes and fine wines from renowned chefs and wineries.',
    date: new Date('2023-09-25T18:00:00'),
    location: 'New York, NY',
    category: 'Food & Drink',
    image: 'https://source.unsplash.com/random/800x600/?food',
  },
  {
    id: 4,
    title: 'Startup Pitch Night',
    description: 'Watch innovative startups pitch their ideas to investors and win funding.',
    date: new Date('2023-12-05T19:00:00'),
    location: 'Boston, MA',
    category: 'Business',
    image: 'https://source.unsplash.com/random/800x600/?startup',
  },
  {
    id: 5,
    title: 'Art Exhibition',
    description: 'Explore contemporary art pieces from emerging and established artists.',
    date: new Date('2023-11-10T10:00:00'),
    location: 'Chicago, IL',
    category: 'Arts',
    image: 'https://source.unsplash.com/random/800x600/?art',
  },
  {
    id: 6,
    title: 'Charity Run',
    description: 'Join us for a 5K run to raise funds for children\'s education.',
    date: new Date('2023-10-15T08:00:00'),
    location: 'Seattle, WA',
    category: 'Sports',
    image: 'https://source.unsplash.com/random/800x600/?running',
  },
];

const categories = [
  'All Categories',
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

const Events = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All Categories');
  const [page, setPage] = useState(1);
  const eventsPerPage = 6;

  useEffect(() => {
    // In a real app, this would fetch from an API
    setEvents(mockEvents);
    setFilteredEvents(mockEvents);
  }, []);

  useEffect(() => {
    let result = events;
    
    // Filter by search term
    if (searchTerm) {
      result = result.filter(event => 
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Filter by category
    if (category && category !== 'All Categories') {
      result = result.filter(event => event.category === category);
    }
    
    setFilteredEvents(result);
    setPage(1); // Reset to first page when filters change
  }, [searchTerm, category, events]);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleCategoryChange = (event) => {
    setCategory(event.target.value);
  };

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  // Calculate pagination
  const indexOfLastEvent = page * eventsPerPage;
  const indexOfFirstEvent = indexOfLastEvent - eventsPerPage;
  const currentEvents = filteredEvents.slice(indexOfFirstEvent, indexOfLastEvent);
  const totalPages = Math.ceil(filteredEvents.length / eventsPerPage);

  return (
    <Container>
      <Typography
        component="h1"
        variant="h3"
        align="center"
        gutterBottom
        sx={{ mb: 4 }}
      >
        Discover Events
      </Typography>

      {/* Search and Filter */}
      <Box sx={{ mb: 4 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={8}>
            <TextField
              fullWidth
              placeholder="Search events by name, description, or location"
              value={searchTerm}
              onChange={handleSearchChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <FormControl fullWidth>
              <InputLabel id="category-select-label">Category</InputLabel>
              <Select
                labelId="category-select-label"
                id="category-select"
                value={category}
                label="Category"
                onChange={handleCategoryChange}
              >
                {categories.map((cat) => (
                  <MenuItem key={cat} value={cat}>
                    {cat}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Box>

      {/* Events Grid */}
      {currentEvents.length > 0 ? (
        <>
          <Grid container spacing={4}>
            {currentEvents.map((event) => (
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
                      {event.description.length > 120
                        ? `${event.description.substring(0, 120)}...`
                        : event.description}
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

          {/* Pagination */}
          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Pagination
                count={totalPages}
                page={page}
                onChange={handlePageChange}
                color="primary"
                size="large"
              />
            </Box>
          )}
        </>
      ) : (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h5" gutterBottom>
            No events found
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            Try adjusting your search or filter criteria.
          </Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={() => {
              setSearchTerm('');
              setCategory('All Categories');
            }}
          >
            Clear Filters
          </Button>
        </Box>
      )}
    </Container>
  );
};

export default Events;