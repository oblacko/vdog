import { Server } from "@modelcontextprotocol/sdk/server/index.js"
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js"
import {
  CallToolRequestSchema,
  ListResourcesRequestSchema,
  ListToolsRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js"
import { tools } from "./tools/index.js"
import { resources } from "./resources/index.js"

const server = new Server(
  {
    name: "grok-video-server",
    version: "0.1.0",
  },
  {
    capabilities: {
      tools: {},
      resources: {},
    },
  }
)

// List available tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: Object.values(tools).map((tool) => ({
      name: tool.name,
      description: tool.description,
      inputSchema: tool.inputSchema,
    })),
  }
})

// Call a tool
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const tool = tools[request.params.name as keyof typeof tools]
  if (!tool) {
    throw new Error(`Tool ${request.params.name} not found`)
  }

  try {
    const result = await (tool.handler as (args: Record<string, unknown>) => Promise<any>)(request.params.arguments || {})
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result),
        },
      ],
    }
  } catch (error) {
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify({
            error: error instanceof Error ? error.message : "Unknown error",
          }),
        },
      ],
      isError: true,
    }
  }
})

// List available resources
server.setRequestHandler(ListResourcesRequestSchema, async () => {
  return {
    resources: Object.values(resources).map((resource) => ({
      uri: resource.uri,
      name: resource.name,
      description: resource.description,
      mimeType: resource.mimeType,
    })),
  }
})

// Read a resource
server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
  const resource = Object.values(resources).find(
    (r) => r.uri === request.params.uri
  )

  if (!resource) {
    throw new Error(`Resource ${request.params.uri} not found`)
  }

  try {
    const content = await resource.handler()
    return {
      contents: [
        {
          uri: resource.uri,
          mimeType: resource.mimeType || "application/json",
          text: JSON.stringify(content),
        },
      ],
    }
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : "Failed to read resource"
    )
  }
})

async function main() {
  const transport = new StdioServerTransport()
  await server.connect(transport)
  console.error("Grok Video MCP Server running on stdio")
}

main().catch(console.error)
