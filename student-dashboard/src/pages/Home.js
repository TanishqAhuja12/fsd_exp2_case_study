import React from "react";
import {
  Card,
  CardContent,
  Typography,
  CardMedia,
  Button,
} from "@mui/material";
import SchoolIcon from "@mui/icons-material/School";
import DashboardIcon from "@mui/icons-material/Dashboard";
import AutoStoriesIcon from "@mui/icons-material/AutoStories";
import PeopleIcon from "@mui/icons-material/People";

function Home() {
  return (
    <div className="container">

      {/* HERO SECTION */}
      <Card className="mb-4 card-hover">
        <CardMedia
          component="img"
          height="300"
          image="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          alt="Student Dashboard"
        />
        <CardContent>
          <Typography variant="h4" gutterBottom>
            <SchoolIcon /> Student Dashboard SPA
          </Typography>
          <Typography variant="body1">
            A modern Single Page Application developed using React,
            Bootstrap, and Material UI to manage student academic
            information efficiently.
          </Typography>
          <Button variant="contained" className="mt-3">
            Explore Dashboard
          </Button>
        </CardContent>
      </Card>

      {/* FEATURES SECTION */}
      <div className="row mb-4">
        <div className="col-md-4 mb-3">
          <Card className="card-hover h-100">
            <CardMedia
              component="img"
              height="160"
              image="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
            />
            <CardContent>
              <Typography variant="h6">
                <DashboardIcon /> SPA Architecture
              </Typography>
              <Typography variant="body2">
                Seamless navigation without page reload using
                client-side routing.
              </Typography>
            </CardContent>
          </Card>
        </div>

        <div className="col-md-4 mb-3">
          <Card className="card-hover h-100">
            <CardMedia
              component="img"
              height="160"
              image="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
            />
            <CardContent>
              <Typography variant="h6">
                <AutoStoriesIcon /> Course Management
              </Typography>
              <Typography variant="body2">
                Displays enrolled courses with structured and reusable
                components.
              </Typography>
            </CardContent>
          </Card>
        </div>

        <div className="col-md-4 mb-3">
          <Card className="card-hover h-100">
            <CardMedia
              component="img"
              height="160"
              image="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
            />
            <CardContent>
              <Typography variant="h6">
                <PeopleIcon /> Student-Centric UI
              </Typography>
              <Typography variant="body2">
                Clean, responsive, and user-friendly interface designed
                using Material UI and Bootstrap.
              </Typography>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* ABOUT SECTION */}
      <Card className="card-hover">
        <CardContent>
          <Typography variant="h5" gutterBottom>
            About This Application
          </Typography>
          <Typography variant="body2">
            This project demonstrates the design and development of a
            full-fledged Single Page Application. It focuses on reusable
            components, responsive layouts, modern UI practices, and
            smooth user experience. The application is suitable for
            academic case studies and real-world frontend development.
          </Typography>
        </CardContent>
      </Card>

    </div>
  );
}

export default Home;
