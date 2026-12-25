const ALIASES = { js: 'javascript', ts: 'typescript' };

// Gives different spellings one key: "React", "ReactJS" and "React.js" all become "react"
export default (skill) => {
  const key = skill
    .toLowerCase()
    .replace(/\.net\b/g, 'dotnet')
    .replace(/[\s._-]/g, '')
    .replace(/(?<=.)js$/, '');
  return ALIASES[key] ?? key;
};
