function errorHandler(err, req, res, _next) {
    console.error('Error:', err.message);

    if (err.name === 'ZodError') {
        return res.status(400).json({ error: 'Validation error', details: err.errors });
    }

    if (err.code === 'P2002') {
        return res.status(409).json({ error: 'Resource already exists' });
    }

    if (err.code === 'P2025') {
        return res.status(404).json({ error: 'Resource not found' });
    }

    const status = err.status || 500;
    res.status(status).json({ error: err.message || 'Internal server error' });
}

module.exports = { errorHandler };
