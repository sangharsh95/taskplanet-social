import React, { useState } from 'react';
import axios from 'axios';
import { Paper, Box, Avatar, InputBase, IconButton, Button, CircularProgress } from '@mui/material';
import ImageIcon from '@mui/icons-material/Image';
import SendIcon from '@mui/icons-material/Send';

const CreatePost = ({ user, onPostCreated }) => {
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim() && !image) return;

    setLoading(true);
    const formData = new FormData();
    if (content) formData.append('content', content);
    if (image) formData.append('image', image);

    try {
      const res = await axios.post('https://taskplanet-social-0lds.onrender.com/api/posts', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setContent('');
      setImage(null);
      onPostCreated(res.data);
    } catch (err) {
      console.error('Error creating post', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper elevation={1} sx={{ p: 2, mb: 3, borderRadius: 2 }}>
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Avatar sx={{ bgcolor: 'primary.main' }}>
            {user?.username?.charAt(0).toUpperCase()}
          </Avatar>
          <InputBase
            placeholder="What's on your mind?"
            fullWidth
            multiline
            minRows={2}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            sx={{ 
              bgcolor: 'background.default', 
              p: 1.5, 
              borderRadius: 2,
              flexGrow: 1
            }}
          />
        </Box>
        
        {image && (
          <Box sx={{ ml: 7, position: 'relative', display: 'inline-block' }}>
            <img 
              src={URL.createObjectURL(image)} 
              alt="Preview" 
              style={{ maxHeight: 200, borderRadius: 8, objectFit: 'cover' }} 
            />
            <Button 
              size="small" 
              variant="contained" 
              color="secondary" 
              sx={{ position: 'absolute', top: 8, right: 8, minWidth: 'auto', p: 0.5 }}
              onClick={() => setImage(null)}
            >
              X
            </Button>
          </Box>
        )}

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', ml: 7 }}>
          <IconButton color="primary" component="label">
            <input 
              hidden 
              accept="image/*" 
              type="file" 
              onChange={(e) => setImage(e.target.files[0])} 
            />
            <ImageIcon />
          </IconButton>
          <Button
            type="submit"
            variant="contained"
            disabled={loading || (!content.trim() && !image)}
            endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
            sx={{ borderRadius: 2, px: 3 }}
          >
            Post
          </Button>
        </Box>
      </Box>
    </Paper>
  );
};

export default CreatePost;
