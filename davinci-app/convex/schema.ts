import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    conversations: defineTable({
        title: v.string(),
        threadId: v.string(),
        userId: v.string()
    }),

    messages: defineTable({
        conversationId: v.id("conversations"),
        ai: v.string(),
        human: v.string()
    })
})