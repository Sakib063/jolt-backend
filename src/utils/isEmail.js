export const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

export default (value) => EMAIL_PATTERN.test(value);
