const express = require("express");
const cors = require("cors");
const { GetCommand, PutCommand, UpdateCommand } = require("@aws-sdk/lib-dynamodb");
const { docClient } = require("./db");

const app = express();
const TABLE_NAME = process.env.TABLE_NAME || "Players";

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ ok: true });
});

app.post("/login", async (req, res) => {
  try {
    const name = req.body.name?.trim().toLowerCase();

    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }

    const existingPlayer = await docClient.send(
      new GetCommand({
        TableName: TABLE_NAME,
        Key: { name },
      })
    );

    if (existingPlayer.Item) {
      return res.json(existingPlayer.Item);
    }

    const newPlayer = {
      name,
      wins: 0,
      losses: 0,
      winningPercentage: 0,
    };

    await docClient.send(
      new PutCommand({
        TableName: TABLE_NAME,
        Item: newPlayer,
      })
    );

    res.status(201).json(newPlayer);
  } catch (error) {
    console.log("LOGIN error:", error.message);
    res.status(500).json({ message: "Login error", error: error.message });
  }
});

app.put("/players/:name", async (req, res) => {
  try {
    const name = req.params.name.trim().toLowerCase();
    const wins = Number(req.body.wins) || 0;
    const losses = Number(req.body.losses) || 0;

    const totalGames = wins + losses;
    const winningPercentage =
      totalGames === 0 ? 0 : Math.round((wins / totalGames) * 100);

    const result = await docClient.send(
      new UpdateCommand({
        TableName: TABLE_NAME,
        Key: { name },
        UpdateExpression:
          "SET wins = :wins, losses = :losses, winningPercentage = :winningPercentage",
        ExpressionAttributeValues: {
          ":wins": wins,
          ":losses": losses,
          ":winningPercentage": winningPercentage,
        },
        ReturnValues: "ALL_NEW",
      })
    );

    res.json(result.Attributes);
  } catch (error) {
    console.log("PUT player error:", error.message);
    res.status(500).json({ message: "Error updating player", error: error.message });
  }
});

module.exports = app;