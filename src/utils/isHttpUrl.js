export default (value) => /^https?:\/\//i.test(value) && URL.canParse(value);
