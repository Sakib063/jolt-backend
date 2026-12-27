import Job from '../models/Job.js';
import AppError from '../utils/AppError.js';

// Only these fields can be set by the client
const EDITABLE_FIELDS = [
  'title',
  'company',
  'description',
  'responsibilities',
  'qualifications',
  'education',
  'experience',
  'deadline',
  'howToApply',
  'contactEmail',
  'contactPhone',
  'benefits',
  'location',
  'jobType',
  'jobLink',
  'additionalLink',
  'notes',
  'skills',
  'status',
];

const pickFields = (data) =>
  Object.fromEntries(
    EDITABLE_FIELDS.filter((key) => data[key] !== undefined).map((key) => [key, data[key]])
  );

const orNotFound = (job) => {
  if (!job) throw new AppError('Job not found', 404);
  return job;
};

export const createJob = (user, data) => Job.create({ ...pickFields(data), user });

export const listJobs = (user) => Job.find({ user }).sort({ createdAt: -1 });

export const getJob = async (user, id) => orNotFound(await Job.findOne({ _id: id, user }));

export const updateJob = async (user, id, data) => {
  const job = await getJob(user, id);
  return job.set(pickFields(data)).save();
};

export const deleteJob = async (user, id) =>
  orNotFound(await Job.findOneAndDelete({ _id: id, user }));
