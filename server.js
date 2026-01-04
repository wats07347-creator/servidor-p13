const { PeerServer } = require("peer");

const port = process.env.PORT || 9000;

const peerServer = PeerServer({
  port: port,
  path: "/p13phantom",
  proxied: true,
  allow_discovery: true,
  corsOptions: {
      origin: "*"
  }
});

console.log(`Servidor Táctico P13PHANTOM corriendo en puerto ${port}`);