import redisClient from "../redis/config.js";
import { setWeatherResponse } from "../utils.js";

async function cacheMiddleware(req, res, next) {
  const { loc } = req.query;
  try {
    const data = await redisClient.get(loc);
    if (data) {
      console.log('Data served from middleware!!!!!');
      return res.status(200).json(setWeatherResponse(JSON.parse(data)));
    }else {
      next();
    }
  } catch (err) {
     next();
  }
}

export default cacheMiddleware;
