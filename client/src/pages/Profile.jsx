import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  Avatar,
  Button,
  Tabs,
  Tab,
  Divider,
  TextField,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Alert,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  IconButton,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import EventIcon from '@mui/icons-material/Event';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import DeleteIcon from '@mui/icons-material/Delete';
import { format } from 'date-fns';
import AuthContext from '../context/AuthContext';

// Mock data for user profile
const mockUserData = {
  id: 'user_123',
  name: 'John Doe',
  email: 'john.doe@example.com',
  bio: 'Event enthusiast and tech professional based in San Francisco.',
  location: 'San Francisco, CA',
  joinedDate: new Date('2023-01-15'),
  avatar: 'https://source.unsplash.com/random/150x150/?person',
  eventsCreated: [
    {
      id: 1,
      title: 'Tech Conference 2023',
      description: 'Join us for the biggest tech conference of the year featuring keynotes from industry leaders.',
      date: new Date('2023-11-15T09:00:00'),
      location: 'San Francisco, CA',
      image: 'https://source.unsplash.com/random/800x600/?conference',
    },
    {
      id: 4,
      title: 'Startup Pitch Night',
      description: 'Watch innovative startups pitch their ideas to investors and win funding.',
      date: new Date('2023-12-05T19:00:00'),
      location: 'Boston, MA',
      image: 'https://source.unsplash.com/random/800x600/?startup',
    },
  ],
  eventsAttending: [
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
    {
      id: 5,
      title: 'Art Exhibition',
      description: 'Explore contemporary art pieces from emerging and established artists.',
      date: new Date('2023-11-10T10:00:00'),
      location: 'Chicago, IL',
      image: 'https://source.unsplash.com/random/800x600/?art',
    },
  ],
  notifications: [
    { id: 1, message: 'Your event "Tech Conference 2023" has 5 new registrations', date: new Date('2023-08-20T14:30:00'), read: false },
    { id: 2, message: 'Reminder: "Music Festival" is happening in 3 days', date: new Date('2023-08-17T09:15:00'), read: true },
    { id: 3, message: 'New comment on your event "Startup Pitch Night"', date: new Date('2023-08-15T16:45:00'), read: false },
  ],
};

const Profile = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useContext(AuthContext);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tabValue, setTabValue] = useState(0);
  const [editMode, setEditMode] = useState(false);
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    bio: '',
    location: '',
  });
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertSeverity, setAlertSeverity] = useState('success');

  useEffect(() => {
    // Redirect if not authenticated
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    // In a real app, this would fetch from an API
    // const fetchUserData = async () => {
    //   try {
    //     const response = await axios.get('/api/users/profile');
    //     setUserData(response.data);
    //     setProfileData({
    //       name: response.data.name,
    //       email: response.data.email,
    //       bio: response.data.bio || '',
    //       location: response.data.location || '',
    //     });
    //     setLoading(false);
    //   } catch (err) {
    //     console.error('Failed to load user profile', err);
    //     setLoading(false);
    //   }
    // };
    // fetchUserData();

    // For demo purposes, use mock data
    setTimeout(() => {
      setUserData(mockUserData);
      setProfileData({
        name: mockUserData.name,
        email: mockUserData.email,
        bio: mockUserData.bio || '',
        location: mockUserData.location || '',
      });
      setLoading(false);
    }, 500);
  }, [isAuthenticated, navigate]);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleEditToggle = () => {
    setEditMode(!editMode);
  };

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData({
      ...profileData,
      [name]: value,
    });
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();

    // In a real app, this would update the API
    // const updateProfile = async () => {
    //   try {
    //     await axios.put('/api/users/profile', profileData);
    //     setUserData({ ...userData, ...profileData });
    //     setEditMode(false);
    //     setAlertMessage('Profile updated successfully');
    //     setAlertSeverity('success');
    //     setShowAlert(true);
    //   } catch (err) {
    //     setAlertMessage('Failed to update profile');
    //     setAlertSeverity('error');
    //     setShowAlert(true);
    //   }
    // };
    // updateProfile();

    // For demo purposes, just update the local state
    setUserData({ ...userData, ...profileData });
    setEditMode(false);
    setAlertMessage('Profile updated successfully');
    setAlertSeverity('success');
    setShowAlert(true);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleDeleteNotification = (id) => {
    // In a real app, this would update the API
    // axios.delete(`/api/notifications/${id}`);

    // For demo purposes, just update the local state
    setUserData({
      ...userData,
      notifications: userData.notifications.filter((notification) => notification.id !== id),
    });
  };

  const handleMarkAllRead = () => {
    // In a real app, this would update the API
    // axios.put('/api/notifications/mark-all-read');

    // For demo purposes, just update the local state
    setUserData({
      ...userData,
      notifications: userData.notifications.map((notification) => ({
        ...notification,
        read: true,
      })),
    });
  };

  if (loading) {
    return (
      <Container>
        <Box sx={{ py: 8, textAlign: 'center' }}>
          <Typography>Loading profile...</Typography>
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

      <Grid container spacing={4}>
        {/* Profile Sidebar */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, mb: { xs: 3, md: 0 } }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
              <Avatar
                src={userData.avatar}
                alt={userData.name}
                sx={{ width: 150, height: 150, mb: 2 }}
              />
              {!editMode ? (
                <>
                  <Typography variant="h5" gutterBottom>
                    {userData.name}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" gutterBottom>
                    {userData.email}
                  </Typography>
                  {userData.bio && (
                    <Typography variant="body1" paragraph sx={{ textAlign: 'center', mt: 1 }}>
                      {userData.bio}
                    </Typography>
                  )}
                  {userData.location && (
                    <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                      <LocationOnIcon fontSize="small" sx={{ mr: 0.5, color: 'text.secondary' }} />
                      <Typography variant="body2" color="text.secondary">
                        {userData.location}
                      </Typography>
                    </Box>
                  )}
                </>
              ) : (
                <Box component="form" onSubmit={handleProfileSubmit} sx={{ width: '100%' }}>
                  <TextField
                    fullWidth
                    label="Name"
                    name="name"
                    value={profileData.name}
                    onChange={handleProfileChange}
                    margin="normal"
                    required
                  />
                  <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    value={profileData.email}
                    onChange={handleProfileChange}
                    margin="normal"
                    required
                    type="email"
                  />
                  <TextField
                    fullWidth
                    label="Bio"
                    name="bio"
                    value={profileData.bio}
                    onChange={handleProfileChange}
                    margin="normal"
                    multiline
                    rows={3}
                  />
                  <TextField
                    fullWidth
                    label="Location"
                    name="location"
                    value={profileData.location}
                    onChange={handleProfileChange}
                    margin="normal"
                  />
                  <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between' }}>
                    <Button variant="outlined" onClick={handleEditToggle}>
                      Cancel
                    </Button>
                    <Button type="submit" variant="contained">
                      Save Changes
                    </Button>
                  </Box>
                </Box>
              )}
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Member since {format(userData.joinedDate, 'MMMM yyyy')}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {userData.eventsCreated.length} events created
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {userData.eventsAttending.length} events attending
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {!editMode && (
                <Button
                  variant="outlined"
                  startIcon={<EditIcon />}
                  onClick={handleEditToggle}
                  fullWidth
                >
                  Edit Profile
                </Button>
              )}
              <Button
                variant="outlined"
                color="secondary"
                onClick={handleLogout}
                fullWidth
              >
                Logout
              </Button>
            </Box>
          </Paper>
        </Grid>

        {/* Main Content */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3 }}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
              <Tabs
                value={tabValue}
                onChange={handleTabChange}
                aria-label="profile tabs"
                variant="fullWidth"
              >
                <Tab label="My Events" />
                <Tab label="Attending" />
                <Tab label="Notifications" />
              </Tabs>
            </Box>

            {/* My Events Tab */}
            {tabValue === 0 && (
              <>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h6">Events You've Created</Typography>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={() => navigate('/create-event')}
                  >
                    Create New Event
                  </Button>
                </Box>

                {userData.eventsCreated.length > 0 ? (
                  <Grid container spacing={3}>
                    {userData.eventsCreated.map((event) => (
                      <Grid item key={event.id} xs={12} sm={6}>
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
                            height="140"
                            image={event.image}
                            alt={event.title}
                          />
                          <CardContent sx={{ flexGrow: 1 }}>
                            <Typography gutterBottom variant="h6" component="h2">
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
                          </CardContent>
                          <CardActions>
                            <Button
                              size="small"
                              onClick={() => navigate(`/events/${event.id}`)}
                            >
                              View
                            </Button>
                            <Button
                              size="small"
                              color="primary"
                            >
                              Edit
                            </Button>
                          </CardActions>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                ) : (
                  <Box sx={{ textAlign: 'center', py: 4 }}>
                    <Typography variant="body1" color="text.secondary" paragraph>
                      You haven't created any events yet.
                    </Typography>
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={() => navigate('/create-event')}
                    >
                      Create Your First Event
                    </Button>
                  </Box>
                )}
              </>
            )}

            {/* Attending Tab */}
            {tabValue === 1 && (
              <>
                <Typography variant="h6" gutterBottom>
                  Events You're Attending
                </Typography>

                {userData.eventsAttending.length > 0 ? (
                  <Grid container spacing={3}>
                    {userData.eventsAttending.map((event) => (
                      <Grid item key={event.id} xs={12} sm={6}>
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
                            height="140"
                            image={event.image}
                            alt={event.title}
                          />
                          <CardContent sx={{ flexGrow: 1 }}>
                            <Typography gutterBottom variant="h6" component="h2">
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
                          </CardContent>
                          <CardActions>
                            <Button
                              size="small"
                              onClick={() => navigate(`/events/${event.id}`)}
                            >
                              View
                            </Button>
                            <Button
                              size="small"
                              color="secondary"
                            >
                              Cancel RSVP
                            </Button>
                          </CardActions>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                ) : (
                  <Box sx={{ textAlign: 'center', py: 4 }}>
                    <Typography variant="body1" color="text.secondary" paragraph>
                      You're not attending any events yet.
                    </Typography>
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={() => navigate('/events')}
                    >
                      Browse Events
                    </Button>
                  </Box>
                )}
              </>
            )}

            {/* Notifications Tab */}
            {tabValue === 2 && (
              <>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h6">Notifications</Typography>
                  {userData.notifications.length > 0 && (
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={handleMarkAllRead}
                    >
                      Mark All as Read
                    </Button>
                  )}
                </Box>

                {userData.notifications.length > 0 ? (
                  <List>
                    {userData.notifications.map((notification) => (
                      <ListItem
                        key={notification.id}
                        alignItems="flex-start"
                        sx={{
                          bgcolor: notification.read ? 'transparent' : 'rgba(25, 118, 210, 0.08)',
                          borderRadius: 1,
                          mb: 1,
                        }}
                        secondaryAction={
                          <IconButton
                            edge="end"
                            aria-label="delete"
                            onClick={() => handleDeleteNotification(notification.id)}
                          >
                            <DeleteIcon />
                          </IconButton>
                        }
                      >
                        <ListItemAvatar>
                          <Avatar sx={{ bgcolor: notification.read ? 'grey.400' : 'primary.main' }}>
                            <EventIcon />
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={
                            <Typography
                              variant="body1"
                              sx={{ fontWeight: notification.read ? 'normal' : 'bold' }}
                            >
                              {notification.message}
                            </Typography>
                          }
                          secondary={
                            <Typography
                              variant="body2"
                              color="text.secondary"
                            >
                              {format(notification.date, 'MMM d, yyyy h:mm a')}
                            </Typography>
                          }
                        />
                      </ListItem>
                    ))}
                  </List>
                ) : (
                  <Box sx={{ textAlign: 'center', py: 4 }}>
                    <Typography variant="body1" color="text.secondary">
                      You have no notifications.
                    </Typography>
                  </Box>
                )}
              </>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Profile;