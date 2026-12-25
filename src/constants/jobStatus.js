// Only the number is stored in the database, so never renumber existing entries
export const JOB_STATUS = Object.freeze({
  PENDING: 1,
  ROUND_ONE: 2,
  ROUND_TWO: 3,
  ROUND_THREE: 4,
  ROUND_FOUR: 5,
  REJECTED: 6,
});
