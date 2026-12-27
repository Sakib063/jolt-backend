import * as adminService from '../services/adminService.js';
import * as reviewService from '../services/reviewService.js';
import { recentErrors } from '../utils/recentErrors.js';

export const login = (req, res, next) => {
  try {
    res.json(adminService.login(req.body));
  } catch (err) {
    next(err);
  }
};

export const stats = async (_req, res, next) => {
  try {
    res.json(await adminService.getStats());
  } catch (err) {
    next(err);
  }
};

export const errors = (_req, res) => res.json(recentErrors());

export const users = async (_req, res, next) => {
  try {
    res.json(await adminService.listUsers());
  } catch (err) {
    next(err);
  }
};

export const reviews = async (_req, res, next) => {
  try {
    res.json(await reviewService.listAll());
  } catch (err) {
    next(err);
  }
};

export const updateReview = async (req, res, next) => {
  try {
    res.json(await reviewService.setApproved(req.params.id, req.body.approved));
  } catch (err) {
    next(err);
  }
};

export const removeReview = async (req, res, next) => {
  try {
    await reviewService.deleteReview(req.params.id);
    res.sendStatus(204);
  } catch (err) {
    next(err);
  }
};
