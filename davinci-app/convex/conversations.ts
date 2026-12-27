import { v } from 'convex/values';
import { mutation, query } from './_generated/server';

export const createConversation = mutation({
    args: {
        title: v.string(),
    },

    handler: async (ctx, args) => {
        const user = await ctx.auth.getUserIdentity();
        const userId = user?.tokenIdentifier!;

        return await ctx.db.insert("conversations", {
            title: args.title,
            userId: userId
        });
    }
});

export const fetchConversations = query({
    args: {},

    handler: async (ctx, args) => {
        const user = await ctx.auth.getUserIdentity();
        const userId = user?.tokenIdentifier!;

        return await ctx.db.query("conversations")
        .withIndex("by_user_id", q => q.eq("userId", userId))
        .collect();
    }
});

export const deleteConversation = mutation({
    args: {
        id: v.id("conversations")
    },

    handler: async (ctx, args) => {
        await ctx.db.delete("conversations", args.id);
    }
});