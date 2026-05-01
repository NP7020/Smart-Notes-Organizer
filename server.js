const app = require('./api/index');

const port = process.env.PORT || 8081;

app.listen(port, () => console.log(`listening on port ${port}!`));