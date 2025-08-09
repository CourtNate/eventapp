import { Box, Container, Typography, Link, Grid, IconButton } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { Link as RouterLink } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: 'auto',
        backgroundColor: (theme) => theme.palette.grey[900],
        color: 'white',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" gutterBottom>
              Evnt App
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ color: 'grey.400' }}>
              A modern event management application that helps you discover, create, and manage events.
            </Typography>
            <Box sx={{ mt: 2 }}>
              <IconButton color="inherit" aria-label="Facebook">
                <FacebookIcon />
              </IconButton>
              <IconButton color="inherit" aria-label="Twitter">
                <TwitterIcon />
              </IconButton>
              <IconButton color="inherit" aria-label="Instagram">
                <InstagramIcon />
              </IconButton>
              <IconButton color="inherit" aria-label="LinkedIn">
                <LinkedInIcon />
              </IconButton>
            </Box>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" gutterBottom>
              Quick Links
            </Typography>
            <Typography variant="body2" component={RouterLink} to="/" sx={{ display: 'block', mb: 1, color: 'grey.400' }}>
              Home
            </Typography>
            <Typography variant="body2" component={RouterLink} to="/events" sx={{ display: 'block', mb: 1, color: 'grey.400' }}>
              Events
            </Typography>
            <Typography variant="body2" component={RouterLink} to="/create-event" sx={{ display: 'block', mb: 1, color: 'grey.400' }}>
              Create Event
            </Typography>
            <Typography variant="body2" component={RouterLink} to="/profile" sx={{ display: 'block', mb: 1, color: 'grey.400' }}>
              Profile
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" gutterBottom>
              Contact Us
            </Typography>
            <Typography variant="body2" sx={{ mb: 1, color: 'grey.400' }}>
              Email: info@evntapp.com
            </Typography>
            <Typography variant="body2" sx={{ mb: 1, color: 'grey.400' }}>
              Phone: +1 (123) 456-7890
            </Typography>
            <Typography variant="body2" sx={{ mb: 1, color: 'grey.400' }}>
              Address: 123 Event Street, City, Country
            </Typography>
          </Grid>
        </Grid>
        <Box mt={3} pt={3} borderTop={1} borderColor="grey.700">
          <Typography variant="body2" align="center" sx={{ color: 'grey.500' }}>
            {'© '}
            {currentYear}
            {' Evnt App. All rights reserved.'}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;