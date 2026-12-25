import * as userService from '../services/userService.js';

export const getMe = async (req, res, next) => {
  try {
    res.json(await userService.getProfile(req.userId));
  } catch (err) {
    next(err);
  }
};

export const updateMe = async (req, res, next) => {
  try {
    res.json(await userService.updateProfile(req.userId, req.body));
  } catch (err) {
    next(err);
  }
};
