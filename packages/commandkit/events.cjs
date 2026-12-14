const { getCommandKit } = require('./dist/context/async-context.js');

exports.useEvents = function useEvents() {
  const commandkit = getCommandKit(true);
  return commandkit.events;
};
