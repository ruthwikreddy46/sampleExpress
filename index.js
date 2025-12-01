require("dotenv").config();          
const express = require("express");
const path = require("path");
const axios = require("axios");

const app = express();
const port = process.env.PORT || 5000;

console.log("Server will run on PORT:", port);

// ODATA FROM .env
const BASEURL = process.env.BASEURL;
const METAURL = process.env.METAURL;
const VBRKURL = process.env.VBRKURL;
const VBRPURL = process.env.VBRPURL;
const USERNAME = process.env.Username;
const PASSWORD = process.env.Password;


app.use(express.static(path.join(__dirname, "public")));


app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/odataservice", async (req, res) => {
  try {
    const response = await axios.get(BASEURL, {
      auth: {
        username: USERNAME,
        password: PASSWORD
      },
      headers: {
        "Content-Type": "application/xml"
      }
    });

    res.set("Content-Type", "application/json");
    res.send(response.data);

  } catch (err) {
    console.error("OData Error:", err.message);
    res.status(500).send("Failed to fetch OData service");
  }
});

app.get("/metadata", async (req, res) => {
  try {
    const response = await axios.get(METAURL, {
      auth: {
        username: USERNAME,
        password: PASSWORD
      },
      headers: {
        "Content-Type": "application/xml"
      }
    });

    res.set("Content-Type", "application/xml");
    res.send(response.data);

  } catch (err) {
    console.error("OData Error:", err.message);
    res.status(500).send("Failed to fetch metadata");
  }
});

app.get("/VBRKSet", async (req, res) => {
  try {
    const response = await axios.get(VBRKURL, {
      auth: {
        username: USERNAME,
        password: PASSWORD
      },
      headers: {
        "Content-Type": "application/xml"
      }
    });

    res.set("Content-Type", "application/json");
    res.send(response.data);

  } catch (err) {
    console.error("OData Error:", err.message);
    res.status(500).send("Failed to fetch VBRKSet");
  }
});
app.get("/VBRPSet", async (req, res) => {
  try {
    const response = await axios.get(VBRPURL, {
      auth: {
        username: USERNAME,
        password: PASSWORD
      },
      headers: {
        "Content-Type": "application/xml"
      }
    });

    res.set("Content-Type", "application/json");
    res.send(response.data);

  } catch (err) {
    console.error("OData Error:", err.message);
    res.status(500).send("Failed to fetch VBRPSet");
  }
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
