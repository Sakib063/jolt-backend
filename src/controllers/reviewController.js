import * as reviewService from '../services/reviewService.js';

export const list = async (_req, res, next) => {
  try {
    res.json(await reviewService.list());
  } catch (err) {
    next(err);
  }
};

export const create = async (req, res, next) => {
  try {
    await reviewService.submitReview(req.body);
    res.status(201).json({ message: 'Review saved' });
  } catch (err) {
    next(err);
  }
};
