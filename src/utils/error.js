class AppError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

function handleController(fn) {
  return (req, res) => {
    Promise.resolve(fn(req, res)).catch(err => {
      const status = err.status || 500;
      res.status(status).json({ error: err.message || 'Error interno' });
    });
  };
}

module.exports = { AppError, handleController };
