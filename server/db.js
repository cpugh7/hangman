const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient } = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient({
  region: process.env.AWS_REGION || "us-east-1",
  endpoint: process.env.DYNAMO_ENDPOINT || "http://dynamodb-local:8000",
  credentials: {
    accessKeyId: "fakeKey",
    secretAccessKey: "fakeSecret",
  },
});

const docClient = DynamoDBDocumentClient.from(client);

module.exports = { docClient };