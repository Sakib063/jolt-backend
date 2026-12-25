import * as jobService from '../services/jobService.js';
import { extractJob } from '../services/jobExtractionService.js';
import { suggestTutorials } from '../services/tutorialService.js';

export const create = async (req, res, next) => {
  try {
    res.status(201).json(await jobService.createJob(req.userId, req.body));
  } catch (err) {
    next(err);
  }
};

export const extract = async (req, res, next) => {
  try {
    res.json(await extractJob(req.body.text));
  } catch (err) {
    next(err);
  }
};

export const list = async (req, res, next) => {
  try {
    res.json(await jobService.listJobs(req.userId));
  } catch (err) {
    next(err);
  }
};

export const get = async (req, res, next) => {
  try {
    res.json(await jobService.getJob(req.userId, req.params.id));
  } catch (err) {
    next(err);
  }
};

export const tutorials = async (req, res, next) => {
  try {
    const { skills } = await jobService.getJob(req.userId, req.params.id);
    res.json(await suggestTutorials(skills));
  } catch (err) {
    next(err);
  }
};

export const update = async (req, res, next) => {
  try {
    res.json(await jobService.updateJob(req.userId, req.params.id, req.body));
  } catch (err) {
    next(err);
  }
};

export const remove = async (req, res, next) => {
  try {
    await jobService.deleteJob(req.userId, req.params.id);
    res.sendStatus(204);
  } catch (err) {
    next(err);
  }
};
