const express = require("express");
const os = require("os");
const dns = require("dns");

const readFileData = require("./read");

const app = express();
const PORT = 4000;

/* Test Route */
app.get("/test", (req, res) => {
  res.send("Test route is working!");
});

/* Read File Route */
app.get("/readfile", (req, res) => {
  try {
    const data = readFileData();
    res.send(data);
  } catch (error) {
    res.status(500).send("Error reading file");
  }
});

/* System Details Route */
app.get("/systemdetails", (req, res) => {
  const totalMemory = (os.totalmem() / (1024 ** 3)).toFixed(0);
  const freeMemory = (os.freemem() / (1024 ** 3)).toFixed(0);

  const cpuInfo = os.cpus();

  res.json({
    platform: os.platform(),
    totalMemory: `${totalMemory} GB`,
    freeMemory: `${freeMemory} GB`,
    cpuModel: cpuInfo[0].model,
    cpuCores: cpuInfo.length   // Bonus
  });
});

/* Get IP Address Route */
app.get("/getip", (req, res) => {
  dns.lookup("masaischool.com", { all: true }, (err, addresses) => {
    if (err) {
      res.status(500).send("DNS lookup failed");
    } else {
      res.json({
        hostname: "masaischool.com",
        ipAddresses: addresses   // IPv4 + IPv6 (Bonus)
      });
    }
  });
});

/* Start Server */
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});




// const express = require("express");

// const app = express();
// const PORT = 4000;

// app.get("/test", (req, res) => {
//   res.send("Test route is working!");
// });

// app.listen(PORT, () => {
//   console.log("SERVER STARTED");
// });
