import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Card,
  CardMedia,
  CardContent,
  Divider,
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Paper,
  TextField,
  IconButton,
  Alert,
} from '@mui/material';
import EventIcon from '@mui/icons-material/Event';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PersonIcon from '@mui/icons-material/Person';
import ShareIcon from '@mui/icons-material/Share';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import SendIcon from '@mui/icons-material/Send';
import { format } from 'date-fns';
import AuthContext from '../context/AuthContext';

// Mock data for a single event
const mockEvent = {
  id: 1,
  title: 'Tech Conference 2023',
  description: 'Join us for the biggest tech conference of the year featuring keynotes from industry leaders. This event will cover the latest trends in AI, blockchain, cloud computing, and more. Network with professionals from top tech companies and startups.',
  longDescription: 'Join us for the biggest tech conference of the year featuring keynotes from industry leaders. This event will cover the latest trends in AI, blockchain, cloud computing, and more. Network with professionals from top tech companies and startups.\n\nThe conference will include workshops, panel discussions, and networking sessions. Attendees will have the opportunity to learn from experts, share their knowledge, and connect with like-minded professionals.\n\nHighlights:\n- Keynote speeches from industry leaders\n- Hands-on workshops on cutting-edge technologies\n- Panel discussions on current tech trends\n- Networking opportunities with professionals\n- Product demonstrations from leading companies',
  date: new Date('2023-11-15T09:00:00'),
  endDate: new Date('2023-11-17T18:00:00'),
  location: 'San Francisco Convention Center',
  address: '747 Howard St, San Francisco, CA 94103',
  category: 'Technology',
  price: 299,
  capacity: 1000,
  registered: 650,
  organizer: {
    id: 101,
    name: 'Tech Events Inc.',
    image: 'https://source.unsplash.com/random/100x100/?logo',
  },
  image: 'https://source.unsplash.com/random/1200x600/?conference',
  isFavorite: false,
  attendees: [
    { id: 201, name: 'John Doe', image: 'https://source.unsplash.com/random/100x100/?person' },
    { id: 202, name: 'Jane Smith', image: 'https://source.unsplash.com/random/100x100/?woman' },
    { id: 203, name: 'Bob Johnson', image: 'https://source.unsplash.com/random/100x100/?man' },
    { id: 204, name: 'Alice Brown', image: 'https://source.unsplash.com/random/100x100/?girl' },
  ],
  comments: [
    { id: 301, user: { name: 'John Doe', image: 'https://source.unsplash.com/random/100x100/?person' }, text: 'Looking forward to this event!', date: new Date('2023-08-10T14:30:00') },
    { id: 302, user: { name: 'Jane Smith', image: 'https://source.unsplash.com/random/100x100/?woman' }, text: 'Will there be a virtual attendance option?', date: new Date('2023-08-12T09:15:00') },
    { id: 303, user: { name: 'Bob Johnson', image: 'https://source.unsplash.com/random/100x100/?man' }, text: 'I attended last year and it was amazing!', date: new Date('2023-08-15T16:45:00') },
  ],
};

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useContext(AuthContext);
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [favorite, setFavorite] = useState(false);
  const [comment, setComment] = useState('');
  const [registered, setRegistered] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertSeverity, setAlertSeverity] = useState('success');

  useEffect(() => {
    // In a real app, this would fetch from an API
    // const fetchEvent = async () => {
    //   try {
    //     const response = await axios.get(`/api/events/${id}`);
    //     setEvent(response.data);
    //     setFavorite(response.data.isFavorite);
    //     setRegistered(response.data.isRegistered);
    //     setLoading(false);
    //   } catch (err) {
    //     setError('Failed to load event details');
    //     setLoading(false);
    //   }
    // };
    // fetchEvent();

    // For demo purposes, use mock data
    setTimeout(() => {
      setEvent(mockEvent);
      setFavorite(mockEvent.isFavorite);
      setLoading(false);
    }, 500);
  }, [id]);

  const handleFavoriteToggle = () => {
    if (!isAuthenticated) {
      setAlertMessage('Please log in to save events to favorites');
      setAlertSeverity('warning');
      setShowAlert(true);
      return;
    }

    setFavorite(!favorite);
    setAlertMessage(favorite ? 'Removed from favorites' : 'Added to favorites');
    setAlertSeverity('success');
    setShowAlert(true);

    // In a real app, this would update the API
    // axios.post(`/api/events/${id}/favorite`, { favorite: !favorite });
  };

  const handleRegister = () => {
    if (!isAuthenticated) {
      setAlertMessage('Please log in to register for events');
      setAlertSeverity('warning');
      setShowAlert(true);
      return;
    }

    setRegistered(true);
    setAlertMessage('Successfully registered for the event!');
    setAlertSeverity('success');
    setShowAlert(true);

    // In a real app, this would update the API
    // axios.post(`/api/events/${id}/register`);
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      setAlertMessage('Please log in to comment');
      setAlertSeverity('warning');
      setShowAlert(true);
      return;
    }

    if (!comment.trim()) {
      return;
    }

    // In a real app, this would update the API and then refresh the comments
    // axios.post(`/api/events/${id}/comments`, { text: comment });

    // For demo purposes, update the local state
    const newComment = {
      id: Date.now(),
      user: { name: user?.name || 'Demo User', image: 'https://source.unsplash.com/random/100x100/?person' },
      text: comment,
      date: new Date(),
    };

    setEvent({
      ...event,
      comments: [newComment, ...event.comments],
    });

    setComment('');
    setAlertMessage('Comment added successfully');
    setAlertSeverity('success');
    setShowAlert(true);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setAlertMessage('Event link copied to clipboard');
    setAlertSeverity('success');
    setShowAlert(true);
  };

  if (loading) {
    return (
      <Container>
        <Box sx={{ py: 8, textAlign: 'center' }}>
          <Typography>Loading event details...</Typography>
        </Box>
      </Container>
    );
  }

  if (error || !event) {
    return (
      <Container>
        <Box sx={{ py: 8, textAlign: 'center' }}>
          <Typography color="error">{error || 'Event not found'}</Typography>
          <Button
            variant="contained"
            color="primary"
            sx={{ mt: 2 }}
            onClick={() => navigate('/events')}
          >
            Back to Events
          </Button>
        </Box>
      </Container>
    );
  }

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

      {/* Event Header */}
      <Card sx={{ mb: 4, overflow: 'hidden' }}>
        <CardMedia
          component="img"
          height="400"
          image={event.image}
          alt={event.title}
        />
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Typography variant="h4" component="h1" gutterBottom>
              {event.title}
            </Typography>
            <Box>
              <IconButton onClick={handleFavoriteToggle} color={favorite ? 'secondary' : 'default'}>
                {favorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
              </IconButton>
              <IconButton onClick={handleShare}>
                <ShareIcon />
              </IconButton>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 2 }}>
            <Chip
              icon={<EventIcon />}
              label={`${format(event.date, 'MMM d, yyyy')} - ${format(event.endDate, 'MMM d, yyyy')}`}
              variant="outlined"
            />
            <Chip
              icon={<AccessTimeIcon />}
              label={`${format(event.date, 'h:mm a')} - ${format(event.endDate, 'h:mm a')}`}
              variant="outlined"
            />
            <Chip
              icon={<LocationOnIcon />}
              label={event.location}
              variant="outlined"
            />
            <Chip
              label={event.category}
              color="primary"
              variant="outlined"
            />
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Avatar src={event.organizer.image} sx={{ mr: 2 }} />
            <Typography variant="subtitle1">
              Organized by {event.organizer.name}
            </Typography>
          </Box>

          <Box sx={{ mb: 2 }}>
            <Typography variant="body1" paragraph>
              {event.longDescription.split('\n').map((paragraph, index) => (
                <Typography key={index} variant="body1" paragraph>
                  {paragraph}
                </Typography>
              ))}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Box>
              <Typography variant="h6" gutterBottom>
                Price
              </Typography>
              <Typography variant="h4" color="primary">
                ${event.price}
              </Typography>
            </Box>
            <Box>
              <Typography variant="h6" gutterBottom>
                Capacity
              </Typography>
              <Typography variant="h4">
                {event.registered}/{event.capacity}
              </Typography>
            </Box>
            <Box>
              <Button
                variant="contained"
                color="primary"
                size="large"
                disabled={registered}
                onClick={handleRegister}
              >
                {registered ? 'Registered' : 'Register Now'}
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>

      <Grid container spacing={4}>
        {/* Attendees Section */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
              Attendees ({event.attendees.length})
            </Typography>
            <List>
              {event.attendees.map((attendee) => (
                <ListItem key={attendee.id}>
                  <ListItemAvatar>
                    <Avatar src={attendee.image} alt={attendee.name}>
                      <PersonIcon />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText primary={attendee.name} />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Location Section */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
              Location
            </Typography>
            <Box sx={{ mb: 2 }}>
              <Typography variant="body1" paragraph>
                {event.location}
              </Typography>
              <Typography variant="body1" paragraph>
                {event.address}
              </Typography>
            </Box>
            <Box
              sx={{
                height: 300,
                bgcolor: 'grey.200',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Typography>Map would be displayed here</Typography>
            </Box>
          </Paper>
        </Grid>

        {/* Comments Section */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
              Comments ({event.comments.length})
            </Typography>

            <Box component="form" onSubmit={handleCommentSubmit} sx={{ mb: 3, display: 'flex' }}>
              <TextField
                fullWidth
                placeholder="Add a comment..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                variant="outlined"
                sx={{ mr: 1 }}
              />
              <Button
                type="submit"
                variant="contained"
                color="primary"
                endIcon={<SendIcon />}
              >
                Post
              </Button>
            </Box>

            <Divider sx={{ mb: 2 }} />

            <List>
              {event.comments.map((comment) => (
                <ListItem key={comment.id} alignItems="flex-start" sx={{ px: 0 }}>
                  <ListItemAvatar>
                    <Avatar src={comment.user.image} alt={comment.user.name}>
                      <PersonIcon />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="subtitle1">
                          {comment.user.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {format(comment.date, 'MMM d, yyyy h:mm a')}
                        </Typography>
                      </Box>
                    }
                    secondary={comment.text}
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default EventDetails;