import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    conversations: defineTable({
        title: v.string(),
        userId: v.string()
    }).index("by_user_id", ["userId"]),

    messages: defineTable({
        conversationId: v.id("conversations"),
        ai: v.string(),
        human: v.string()
    }).index("by_conversation_id", ["conversationId"])
})