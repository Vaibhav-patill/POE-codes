import React from "react";
import { Button, TextField, Card, CardContent, Typography, AppBar, Toolbar } from "@mui/material";

function App() {
  return (
    <div>
      {/* 1. AppBar */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">MUI Components Demo</Typography>
        </Toolbar>
      </AppBar>

      <div style={{ padding: "20px" }}>

        {/* 2. Card */}
        <Card sx={{ maxWidth: 400, marginBottom: 2 }}>
          <CardContent>
            <Typography variant="h5">MUI Card Component</Typography>
            <Typography variant="body2" color="text.secondary">
              This is an example of a card.
            </Typography>
          </CardContent>
        </Card>

        {/* 3. TextField */}
        <TextField
          label="Enter Name"
          variant="outlined"
          fullWidth
          sx={{ marginBottom: 2 }}
        />

        {/* 4. Button */}
        <Button variant="contained" color="primary">
          Submit
        </Button>

        {/* 5. Typography */}
        <Typography variant="h6" sx={{ marginTop: 3 }}>
          This is a Typography component.
        </Typography>
      </div>
    </div>
  );
}

export default App;
