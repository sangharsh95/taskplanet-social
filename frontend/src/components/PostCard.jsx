import React, { useState } from 'react';
import axios from 'axios';
import moment from 'moment';
import { 
  Card, CardHeader, CardContent, CardActions, CardMedia, 
  Avatar, Typography, IconButton, Box, TextField, Button,
  Divider, List, ListItem, ListItemAvatar, ListItemText
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import CommentIcon from '@mui/icons-material/ChatBubbleOutlined';

const PostCard = ({ post, currentUser }) => {
  const [likes, setLikes] = useState(post.likes);
  const [comments, setComments] = useState(post.comments);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');

  const isLiked = likes.some(like => like._id === currentUser.id);

  const handleLike = async () => {
    // Optimistic UI update
    const previousLikes = [...likes];
    if (isLiked) {
      setLikes(likes.filter(like => like._id !== currentUser.id));
    } else {
      setLikes([...likes, { _id: currentUser.id, username: currentUser.username }]);
    }

    try {
      const res = await axios.post(`https://taskplanet-social-0lds.onrender.com/api/posts/${post._id}/like`);
      setLikes(res.data);
    } catch (err) {
      console.error('Error liking post', err);
      // Revert if failed
      setLikes(previousLikes);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      const res = await axios.post(`https://taskplanet-social-0lds.onrender.com/api/posts/${post._id}/comment`, { text: newComment });
      setComments(res.data);
      setNewComment('');
    } catch (err) {
      console.error('Error posting comment', err);
    }
  };

  return (
    <Card sx={{ mb: 3, borderRadius: 2, overflow: 'hidden' }} elevation={1}>
      <CardHeader
        avatar={
          <Avatar sx={{ bgcolor: 'secondary.main' }}>
            {post.author?.username?.charAt(0).toUpperCase()}
          </Avatar>
        }
        title={
          <Typography variant="subtitle1" fontWeight="bold">
            {post.author?.username}
          </Typography>
        }
        subheader={moment(post.createdAt).fromNow()}
      />
      
      {post.content && (
        <CardContent sx={{ pt: 0, pb: 1 }}>
          <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
            {post.content}
          </Typography>
        </CardContent>
      )}

      {post.imageUrl && (
        <CardMedia
          component="img"
          image={`https://taskplanet-social-0lds.onrender.com${post.imageUrl}`}
          alt="Post content"
          sx={{ maxHeight: 500, objectFit: 'contain', bgcolor: '#f0f0f0' }}
        />
      )}

      <CardActions disableSpacing sx={{ px: 2, pt: 1, pb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mr: 3 }}>
          <IconButton onClick={handleLike} color={isLiked ? 'secondary' : 'default'} sx={{ p: 0.5, mr: 0.5 }}>
            {isLiked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </IconButton>
          <Typography variant="body2" color="textSecondary">
            {likes.length}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton onClick={() => setShowComments(!showComments)} sx={{ p: 0.5, mr: 0.5 }}>
            <CommentIcon />
          </IconButton>
          <Typography variant="body2" color="textSecondary">
            {comments.length}
          </Typography>
        </Box>
      </CardActions>

      {likes.length > 0 && (
        <Box sx={{ px: 2, pb: 1 }}>
          <Typography variant="caption" color="textSecondary">
            Liked by {likes.map(l => l.username).join(', ')}
          </Typography>
        </Box>
      )}

      {showComments && (
        <Box sx={{ px: 2, pb: 2 }}>
          <Divider sx={{ mb: 2 }} />
          
          <Box component="form" onSubmit={handleComment} sx={{ display: 'flex', gap: 1, mb: 2 }}>
            <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>
              {currentUser.username.charAt(0).toUpperCase()}
            </Avatar>
            <TextField
              size="small"
              fullWidth
              placeholder="Write a comment..."
              variant="outlined"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: 4 } }}
            />
            <Button 
              type="submit" 
              variant="contained" 
              disabled={!newComment.trim()}
              sx={{ borderRadius: 4 }}
            >
              Post
            </Button>
          </Box>

          <List sx={{ p: 0 }}>
            {comments.map((comment, index) => (
              <ListItem key={index} alignItems="flex-start" sx={{ px: 0, py: 0.5 }}>
                <ListItemAvatar sx={{ minWidth: 40 }}>
                  <Avatar sx={{ width: 28, height: 28, bgcolor: 'secondary.main', fontSize: '0.875rem' }}>
                    {comment.user?.username?.charAt(0).toUpperCase()}
                  </Avatar>
                </ListItemAvatar>
                <Box sx={{ bgcolor: 'background.default', p: 1.5, borderRadius: 2, width: '100%' }}>
                  <Typography variant="subtitle2" fontWeight="bold" component="span">
                    {comment.user?.username}
                  </Typography>
                  <Typography variant="body2" component="span" sx={{ ml: 1 }}>
                    {comment.text}
                  </Typography>
                  <Typography variant="caption" display="block" color="textSecondary" sx={{ mt: 0.5 }}>
                    {moment(comment.createdAt).fromNow()}
                  </Typography>
                </Box>
              </ListItem>
            ))}
          </List>
        </Box>
      )}
    </Card>
  );
};

export default PostCard;
