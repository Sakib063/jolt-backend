import mongoose from 'mongoose';
import { JOB_STATUS } from '../constants/jobStatus.js';
import { JOB_TYPE } from '../constants/jobType.js';
import { EMAIL_PATTERN } from '../utils/isEmail.js';
import isHttpUrl from '../utils/isHttpUrl.js';
import compressedText from './compressedText.js';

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
    description: { ...compressedText, required: true },
    responsibilities: compressedText,
    qualifications: compressedText,
    education: { type: String, trim: true },
    experience: { type: String, trim: true },
    benefits: compressedText,
    location: { type: String, trim: true },
    jobType: { type: Number, enum: Object.values(JOB_TYPE) },
    deadline: { type: String, trim: true },
    howToApply: compressedText,
    contactEmail: { type: String, trim: true, match: [EMAIL_PATTERN, 'Invalid contact email'] },
    contactPhone: { type: String, trim: true },
    jobLink: { ...link },
    additionalLink: link,
    notes: compressedText,
    skills: [{ type: String, trim: true }],
    status: {
      type: Number,
      enum: Object.values(JOB_STATUS),
      default: JOB_STATUS.PENDING,
      required: true,
    },
  },
  { timestamps: true, versionKey: false, id: false, toJSON: { getters: true } }
);

export default mongoose.model('Job', jobSchema);
