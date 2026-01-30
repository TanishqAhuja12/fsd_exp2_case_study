import React from 'react';
import { Card, CardContent, Typography, LinearProgress } from '@mui/material';

function Attendance() {
  return (
    <div className="row">
      <div className="col-md-6 mb-4">
        <Card className="card-hover">
          <CardContent>
            <Typography variant="h6">Web Development</Typography>
            <LinearProgress variant="determinate" value={85} />
            <Typography className="mt-2">85% Attendance</Typography>
          </CardContent>
        </Card>
      </div>

      <div className="col-md-6 mb-4">
        <Card className="card-hover">
          <CardContent>
            <Typography variant="h6">Artificial Intelligence</Typography>
            <LinearProgress variant="determinate" value={90} />
            <Typography className="mt-2">90% Attendance</Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default Attendance;
