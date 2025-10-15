const express = require('express');
const app = express();
const PORT = 3000;

app.get('/ping', (req, res) => {
  res.send('Pong! 🏓');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


//  docker build -t node-ping-app .

// docker run -d -p 3000:3000 --name ping-server node-ping-app

// curl http://localhost:3000/ping