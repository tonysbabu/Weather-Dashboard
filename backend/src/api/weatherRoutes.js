import express from "express";
import axios from "axios";
import redisClient from "../redis/config.js";
import { setWeatherResponse } from "../utils.js";
import cacheMiddleware from "../middlewares/cacheMiddleware.js";

const BASE_URL =
  "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline";

const router = express.Router();

router.get("/", cacheMiddleware, async (req, res) => {
  try {
    const { loc } = req.query;
    if (!loc) {
      return res.status(400).json({ message: "Please provide a location" });
    }
    const resp = await axios.get(
      `${BASE_URL}/${loc}/?unitGroup=metric&include=current,hours,days&key=${process.env.VISUSAL_CROSSING_API_KEY}`
    );
    const data = await resp.data;
    console.log('Data served from service!!!!!');
    redisClient.set(loc, JSON.stringify(data), {'EX': 30});
    return res.status(200).json(setWeatherResponse(data));
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

export default router;
