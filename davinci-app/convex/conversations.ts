import { v } from 'convex/values';
import { mutation } from './_generated/server';

export const createConversation = mutation({
    args: {
        title: v.string(),
        threadId: v.string()
    },

    handler: async (ctx, args) => {
        const user = await ctx.auth.getUserIdentity();
        const userId = user?.tokenIdentifier!;

        return await ctx.db.insert("conversations", {
            title: args.title,
            threadId: args.threadId,
            userId: userId
        });
    }
})