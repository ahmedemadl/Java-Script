function notFoundMiddleware(req,res){
    res
    .status(404)
    .json({msg: `invalid url ${req.url} or method ${req.method}` })
}
export default notFoundMiddleware;