function globalErrorMiddleware(err, req, res, next){

    res.status(err.cause?.statusCode || 400).json({errormsg : err.message, stack : err.stack, err})
};

export default globalErrorMiddleware