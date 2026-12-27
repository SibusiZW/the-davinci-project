import { v } from "convex/values";
import { action } from "./_generated/server";
import axios from "axios";

export const generateAgentResponse = action({
    args: {
        prompt: v.string(),
        threadId: v.string()    },

    handler: async (ctx, args) => {
        const user = await ctx.auth.getUserIdentity();

        const { data, status } = await axios.post(`${process.env.MASTRA_AGENT_URL!}/api/agents/davinci-agent/generate`, {
            messages: args.prompt,
            memory: {
                thread: args.threadId,
                resource: user?.tokenIdentifier!
            }
        });

        return {
            res: data.text as string,
            statusCode: status
        }
    }
})