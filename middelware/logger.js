const logger = (req, res, next) => {
    console.log("yessss");
    next();
}

module.exports = logger;