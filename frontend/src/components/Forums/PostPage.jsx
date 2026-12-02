import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Button, Box, TextField, Stack, Rating, Typography, Container, Card, styled, Paper } from '@mui/material';
// import { styled } from '@mui/material/styles';
// import Paper from '@mui/material/Paper';
import Avatar from '@mui/material/Avatar';
import Comment from "./Comment";


const PostPage = ({ user }) => {

  const [post, setPost] = useState("");
  const { postId } = useParams();

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await fetch(`http://localhost:8080/forumservices/forums/${postId}`, {
          method: "GET"
        }
        );
        if (response.ok) {
          const forumData = await response.json();
          setPost(forumData);
        } else {
          console.error("Failed to retrieve post");
          setPost([]);
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchPost();
  }, [postId])

  const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'left',
    width: "90%",
    color: theme.palette.text.secondary,
    ...theme.applyStyles('dark', {
      backgroundColor: '#1A2027',
    }),
  }));

  return (
    <>
      {/* <h1>{post.title}</h1>
        <h3>{post.body}</h3>
         */}

      <Container maxWidth={false}>
        <Card sx={{ backgroundColor: '#7EA8BE' }}>
          <Box sx={{ m: 2, fullWidth: true }}>
            <Stack spacing={0} p={1} key={post.id}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backgroundColor: '#F2E8DC',
                  border: '1px solid black',
                  borderRadius: 1,
                  p: 1
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexGrow: 1
                  }}
                >
                  <Typography variant="h4">
                    {post.title}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ border: '1px solid black', borderRadius: 1, p: 2 }}>
                {post.body}
              </Box>
            </Stack>
            <Comment
              post={post}
              user={user} />
          </Box>
        </Card>

      </Container>
    </>

  )
}
export default PostPage;