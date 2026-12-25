import mongoose from 'mongoose';
import { JOB_STATUS } from '../constants/jobStatus.js';
import { JOB_TYPE } from '../constants/jobType.js';
import isHttpUrl from '../utils/isHttpUrl.js';

const link = {
  type: String,
  trim: true,
  validate: {
    validator: (value) => !value || isHttpUrl(value),
    message: '{PATH} must be a valid http(s) URL',
  },
};

const jobSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    responsibilities: { type: String, trim: true },
    qualifications: { type: String, trim: true },
    education: { type: String, trim: true },
    experience: { type: String, trim: true },
    benefits: { type: String, trim: true },
    location: { type: String, trim: true },
    jobType: { type: Number, enum: Object.values(JOB_TYPE) },
    deadline: { type: String, trim: true },
    howToApply: { type: String, trim: true },
    jobLink: { ...link },
    additionalLink: link,
    notes: { type: String, trim: true },
    skills: [{ type: String, trim: true }],
    status: {
      type: Number,
      enum: Object.values(JOB_STATUS),
      default: JOB_STATUS.PENDING,
      required: true,
    },
  },
  { timestamps: true, versionKey: false }
);

export default mongoose.model('Job', jobSchema);
