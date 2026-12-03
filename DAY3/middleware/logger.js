const logger = (req, res, next) => {
  console.log("LOGGER MIDDLEWARE EXECUTED");
  console.log("REQUEST METHOD : ", req.method);
  console.log("URL :  ",req.originalUrl);
  next();
};
export default logger;