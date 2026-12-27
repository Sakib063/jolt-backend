import * as reviewService from '../services/reviewService.js';

export const list = async (_req, res, next) => {
  try {
    res.json(await reviewService.listApproved());
  } catch (err) {
    next(err);
  }
};

export const create = async (req, res, next) => {
  try {
    await reviewService.submitReview(req.body);
    res.status(201).json({ message: 'Review sent for approval' });
  } catch (err) {
    next(err);
  }
};
