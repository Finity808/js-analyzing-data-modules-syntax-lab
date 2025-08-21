// load datejs (adds date helpers like Date.today().toString(format))
require('datejs');

/**
 * combineUsers(...)
 * essentially: take any number of username arrays, merge them,
 * and return an object with { users: [...], merge_date: "M/D/YYYY" }.
 */
function combineUsers(...args) {
  // start the return object
  const combinedObject = { users: [] };

  // loop each array passed in and merge into combinedObject.users
  for (const arr of args) {
    // spread = expand items of each array into users (keeps order)
    combinedObject.users.push(...arr);
  }

  // add today's date in M/d/yyyy format using datejs
  combinedObject.merge_date = Date.today().toString('M/d/yyyy');

  // done
  return combinedObject;
}

module.exports = {
  ...(typeof combineUsers !== 'undefined' && { combineUsers })
};