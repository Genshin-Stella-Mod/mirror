process.loadEnvFile();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const timeout = require('./middlewares/timeout.js');
const logger = require('./middlewares/morgan.js');
const limiter = require('./middlewares/ratelimit.js');
const { version, homepage } = require('./package.json');

// Routes
const IndexRouter = require('./routes/Index.js');
const BenefitsRouter = require('./routes/Benefits.js');

// Axios instance
const axios = require('axios');
axios.defaults.timeout = 14000;
axios.defaults.headers.common['User-Agent'] = `Mozilla/5.0 (compatible; StellaMirror${process.env.MIRROR_ID}/${version}; +${homepage})`;

// Create express app
const app = express();

// Proxy
app.set('trust proxy', 1);

// Middlewares
app.use(cors({ exposedHeaders: ['Content-Disposition'] }));
app.use(helmet());
app.use(limiter.general);
app.use(timeout({ ms: 600000, onTimeout: (req, res) => res.status(503).json({ success: false, status: 503, message: 'Processing the request took too long.' }) }));
app.use(express.static('public'));
app.use(logger);


// Routes
app.use(IndexRouter);
app.use('/api/v2', BenefitsRouter);


// Errors
app.use((req, res) => res.status(404).end());
app.use((err, req, res, _next) => res.status(500).end());



// Run the server
const { PORT } = process.env;
app.listen(PORT, () => process.send ? process.send('ready') : console.log(`Server running at http://127.0.0.1:${PORT}`));