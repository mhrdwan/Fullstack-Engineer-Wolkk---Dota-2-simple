export const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    sukses: false,
    pesan: 'Terjadi kesalahan server'
  });
};
