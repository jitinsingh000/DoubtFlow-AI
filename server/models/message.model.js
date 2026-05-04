import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
    {
        chatId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Chat",
            required: true,
        },

        role: {
            type: String,
            enum: ["user", "assistant"],
            required: function () {
                return this.type === "chat";
            },
        },

        content: {
            type: String,
            required: function () {
                return this.type === "chat";
            },
        },

        type: {
            type: String,
            enum: ["chat", "ask"],
            default: "chat",
        },
        question: String,
        answer: String,
        context: String,
    },
    { timestamps: true }
);

export default mongoose.model("Message", messageSchema);