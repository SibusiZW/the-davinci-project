import { MCPClient } from '@mastra/mcp';

export const davinciMcpClient = new MCPClient({
    id: 'davinci-mcp-client',
    servers: {
        github: {
            url: new URL("https://api.githubcopilot.com/mcp/"),
            requestInit: {
                headers: {
                    Authorization: `Bearer ${process.env.GITHUB_PERSONAL_ACCESS_TOKEN!}`,
                    "X-MCP-Readonly": "true"
                }
            }
        },

        microsoftLearn: {
            url: new URL("https://learn.microsoft.com/api/mcp")
        },

        firecrawl: {
            url: new URL("https://mcp.firecrawl.dev/v2/mcp"),
            requestInit: {
                headers: {
                    Authorization: `Bearer ${process.env.FIRECRAWL_API_KEY!}`
                }
            }
        }
    }
});