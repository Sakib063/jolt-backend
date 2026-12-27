const services = {};

/** Runs a call to an outside service and remembers how it went, for the health page. */
export const track = async (name, call) => {
  try {
    const result = await call();
    services[name] = { status: 'working', checkedAt: new Date() };
    return result;
  } catch (err) {
    services[name] = { status: 'failing', checkedAt: new Date() };
    throw err;
  }
};

export const serviceStatus = (name, configured) => {
  if (!configured) return { status: 'not set up' };
  return services[name] ?? { status: 'not used yet' };
};
