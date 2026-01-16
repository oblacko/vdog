import { Client } from "@modelcontextprotocol/sdk/client/index.js"
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js"

let mcpClient: Client | null = null

export async function getMCPClient(): Promise<Client> {
  if (mcpClient) {
    return mcpClient
  }

  const transport = new StdioClientTransport({
    command: "node",
    args: ["./lib/mcp/server/index.js"],
    env: {
      DATABASE_URL: process.env.DATABASE_URL!,
      GROK_API_KEY: process.env.GROK_API_KEY!,
      BLOB_READ_WRITE_TOKEN: process.env.BLOB_READ_WRITE_TOKEN!,
    },
  })

  mcpClient = new Client(
    {
      name: "grok-video-client",
      version: "0.1.0",
    },
    {
      capabilities: {},
    }
  )

  await mcpClient.connect(transport)
  return mcpClient
}

export async function callMCPTool(
  name: string,
  args: Record<string, any>
): Promise<any> {
  const client = await getMCPClient()
  const result = await client.callTool({
    name,
    arguments: args,
  })

  if (result.isError) {
    const errorContent = Array.isArray(result.content) 
      ? (result.content[0] as { text?: string })?.text 
      : undefined
    throw new Error(errorContent || "MCP tool error")
  }

  const content = Array.isArray(result.content) 
    ? (result.content[0] as { text?: string })?.text 
    : undefined
  return JSON.parse(content || "{}")
}
