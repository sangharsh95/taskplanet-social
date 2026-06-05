import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { AppBar, Toolbar, Typography, Button, Box, IconButton, Avatar } from '@mui/material';
import PublicIcon from '@mui/icons-material/Public';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <AppBar position="sticky" color="inherit" elevation={1}>
      <Toolbar>
        <IconButton edge="start" color="primary" sx={{ mr: 1 }}>
          <PublicIcon />
        </IconButton>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold', color: 'primary.main' }}>
          TaskPlanet Social
        </Typography>
        
        {user && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>
                {user.username.charAt(0).toUpperCase()}
              </Avatar>
              <Typography variant="body1" fontWeight="500">
                {user.username}
              </Typography>
            </Box>
            <Button variant="outlined" color="inherit" onClick={logout} size="small">
              Logout
            </Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
