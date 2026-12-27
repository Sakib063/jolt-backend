// Turns Bangla digits into 0-9, so that phone numbers can be compared and dialled
export default (text) => text.replace(/[০-৯]/g, (digit) => digit.charCodeAt(0) - 0x09e6);
