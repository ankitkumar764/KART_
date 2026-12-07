// Koi route match nahi hua to ye chalega
export const notFound = (req, res) => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
};


// Kahin bhi error aaye, ye chalega
export const errorHandler = (err, req, res, next) => {
  // galat id (jaise 5) pe Mongoose "CastError" deta hai
  if (err.name === 'CastError') {
    return res.status(404).json({ message: 'Productwa not found' });
  }

  // baaki sab errors
  const status = res.statusCode !== 200 ? res.statusCode : 500;
  res.status(status).json({ message: err.message });
};