import { v } from "convex/values";
import { mutation } from "./_generated/server";

export const createMessage = mutation({
    args: {
        aiMessage: v.string(),
        humanMessage: v.string(),
        conversationId: v.id("conversations")
    },
    handler: async (ctx, args) => {
        return await ctx.db.insert("messages", {
            ai: args.aiMessage,
            human: args.humanMessage,
            conversationId: args.conversationId        
        });
    }
})