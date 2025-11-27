module.exports = function (err, req, res, next) {
    console.log(err);
    const status = err.status || 500;
    res.status(status).json({
        error: {
            message: err.message || "Internal server error occurred",
            details: err.details || undefined
        }
    })
}