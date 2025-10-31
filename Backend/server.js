const express = require("express");
const app = express();
require("dotenv").config();
var cors = require("cors");
const port = process.env.PORT || 5005;
const bodyParser = require("body-parser");

const InnovationlabRouter = require("./routes/InnovationLab/innovationLabRoutes");
const AutomationReqRouter = require("./routes/InnovationLab/AutomationRequestsRoutes");
const AiEnthusiastsRouter = require("./routes/InnovationLab/AiEnthusiastsRoutes");
const messageRouter = require("./routes/InnovationLab/messageRoutes");
const commentReactionRouter = require("./routes/InnovationLab/commentReactionRoutes");

app.use(express.raw({ type: 'application/octet-stream', limit: '10mb' }));
app.use(express.static('uploads'))
app.use(cors());
app.get("/", (req, res) => {
  res.send("Hello");
});

// app.use(bodyParser.json());
// limit size is added to resolve payload too large error(solution link):https://stackoverflow.com/questions/59485258/getting-error-payloadtoolargeerror-request-entity-too-large-in-case-of-using-ex
app.use(bodyParser.json({ limit: "25mb" }));
app.use(bodyParser.urlencoded({ limit: "25mb", extended: true }));
app.use("/api",InnovationlabRouter);
app.use("/api",AutomationReqRouter);
app.use("/api",AiEnthusiastsRouter);
app.use("/api",messageRouter);
app.use("/api",commentReactionRouter);

const start = async () => {
  try {
    app.listen(port, () =>
      console.log(`Server is listening on port ${port}...`)
    );
  } catch (error) {
    console.log(error);
  }
};

start();
