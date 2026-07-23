function parseDate(input) {
  const date = new Date(input);
  if (isNaN(date.getTime())) {
    throw new Error(`Invalid date string: ${input}`);
  }
  return date;
}

module.exports = { parseDate };
