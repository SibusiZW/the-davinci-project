import { action } from './_generated/server';
import { openrouter } from '../lib/openrouter';
import { v } from 'convex/values';

export const generateTitle = action({
    args: {
        message: v.string()
    },
    handler: async (ctx, args) => {
        const res = await openrouter.chat.send({
            chatRequest: {
                model: "google/gemma-4-31b-it:free",
                messages: [
                    { role: "user", content: `Just respond with a short title i can give a coversation based on this message: ${args.message}` }
                ]
            }
        });

        return res.choices[0]?.message.content!;
    }
})