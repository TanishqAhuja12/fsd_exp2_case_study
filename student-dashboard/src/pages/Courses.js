import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';

const courses = [
  { name: "Web Development", img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085" },
  { name: "Artificial Intelligence", img: "https://images.unsplash.com/photo-1581090700227-1e37b190418e" },
  { name: "DBMS", img: "https://images.unsplash.com/photo-1555949963-aa79dcee981c" },
];

function Courses() {
  return (
    <div className="row">
      {courses.map((course, index) => (
        <div className="col-md-4 mb-4" key={index}>
          <Card className="card-hover">
            <img src={course.img} height="150" alt="course" />
            <CardContent>
              <Typography variant="h6">{course.name}</Typography>
              <Typography variant="body2">
                This course focuses on core concepts and practical knowledge.
              </Typography>
            </CardContent>
          </Card>
        </div>
      ))}
    </div>
  );
}

export default Courses;
