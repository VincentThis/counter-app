import React, { useState } from "react";
import { Button, Container, Typography, Box } from "@mui/material";

function App() 
{
  const [count, setCount] = useState(0);

  return (
    <Container maxWidth="sm" style={{ textAlign: "center", marginTop: "50px" }}>
      <Typography variant="h3" gutterBottom>
        Counter App
      </Typography>

      <Typography variant="h4" gutterBottom>
        {count}
      </Typography>

      <Box display="flex" justifyContent="center" gap={2}>
        <Button 
          variant="contained" 
          color="primary" 
          onClick={() => setCount(count + 1)}
        >
          Increase
        </Button>

        <Button 
          variant="contained" 
          color="secondary" 
          onClick={() => setCount(count - 1)}
        >
          Decrease
        </Button>

        <Button 
          variant="outlined" 
          color="error" 
          onClick={() => setCount(0)}
        >
          Reset
        </Button>
      </Box>
    </Container>
  );
}

export default App;
