
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { docClient } from "../dynamo.js";

export const addQuiz = async (req, res) => {
    try {
        console.log("Adding quiz to DynamoDB", process.env.DYNAMO_TABLE);
        const item = {
            Quizid: "quiz123",
            Questionid: `question_${Date.now()}`,
            Options: ["Option1", "Option2", "Option3", "Option4"],
            Answer: "Option1",
            timestamps: new Date().toISOString(),
        }

        const result = await docClient.send(
            new PutCommand({
                TableName: 'Quizmaster',
                Item: item,
            })
        );
        res.status(200).json({ message: "Quiz added successfully", data: item });
            } catch (err) {
                console.error("Error adding quiz to DynamoDB:", err);
                res.status(500).json({ error: err.message });
            }
        };

        