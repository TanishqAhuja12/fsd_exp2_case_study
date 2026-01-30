import React from 'react';
import { Card, Typography, Avatar } from '@mui/material';

function Profile() {
  return (
    <Card className="p-4 card-hover">
      <div className="d-flex align-items-center mb-3">
        <Avatar
          src="https://randomuser.me/api/portraits/men/32.jpg"
          sx={{ width: 80, height: 80, marginRight: 2 }}
        />
        <div>
          <Typography variant="h5">John Doe</Typography>
          <Typography variant="body2">Computer Science Student</Typography>
        </div>
      </div>

      <Typography><strong>Roll No:</strong> 21CS045</Typography>
      <Typography><strong>Email:</strong> johndoe@gmail.com</Typography>
      <Typography><strong>University:</strong> ABC University</Typography>
    </Card>
  );
}

export default Profile;
