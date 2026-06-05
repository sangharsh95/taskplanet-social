import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { Container, Box, Typography, CircularProgress } from '@mui/material';
import CreatePost from '../components/CreatePost';
import PostCard from '../components/PostCard';
import { AuthContext } from '../context/AuthContext';

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await axios.get('https://taskplanet-social-0lds.onrender.com/api/posts');
      setPosts(res.data);
    } catch (err) {
      console.error('Error fetching posts', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePostCreated = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <CreatePost user={user} onPostCreated={handlePostCreated} />
      
      {posts.length === 0 ? (
        <Typography variant="body1" color="textSecondary" align="center" sx={{ mt: 4 }}>
          No posts yet. Be the first to share something!
        </Typography>
      ) : (
        posts.map(post => (
          <PostCard key={post._id} post={post} currentUser={user} />
        ))
      )}
    </Container>
  );
};

export default Feed;
