export default class AppError extends Error {
  constructor(message, status, options) {
    super(message, options);
    this.status = status;
  }
}
