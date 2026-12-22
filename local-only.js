/**
 * Blocks requests to the panels that do not come from this computer's own panel page.
 * The panels hold a token that can edit the channel, so other sites and other machines must not reach them.
 */
module.exports = function localOnly(port) {
  const hosts = [`localhost:${port}`, `127.0.0.1:${port}`];
  const origins = hosts.map(host => `http://${host}`);

  return (req, res, next) => {
    const { host, origin } = req.headers;
    if (!hosts.includes(host) || (origin && !origins.includes(origin))) {
      return res.status(403).json({ error: 'Request refused: open the panel on this computer.' });
    }
    next();
  };
};
