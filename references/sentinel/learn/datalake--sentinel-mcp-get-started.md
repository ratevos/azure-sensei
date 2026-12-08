# Get started with Microsoft Sentinel MCP server - Microsoft Security

> Source: https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-mcp-get-started  
> Microsoft doc last updated: unknown


This article shows you how to set up and use Microsoft Sentinel's Model Context Protocol (MCP) collection of security tools to enable natural language queries against your security data. Sentinel's support for MCP enables security teams to bring AI into their security operations by allowing AI models to access security data in a standard way. For more information on how AI is used within Microsoft Sentinel's unified MCP server, see [Application card: Microsoft Sentinel MCP server](https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-mcp-application-card).

Sentinel's [collection](https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-mcp-tools-overview) of security tools works with multiple clients and automation platforms. You can use these tools to search for relevant tables and retrieve data, analyze entities, triage incidents, hunt for threats, and other tasks.

## Prerequisites

Most of the tools in the Microsoft Sentinel MCP server require you to be onboarded to the [Microsoft Sentinel data lake](https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-lake-onboarding) to use them.

Other tools might also need you to be onboarded to at least one of the following products:

- [Microsoft Sentinel in Microsoft Defender portal](https://learn.microsoft.com/en-us/en-us/azure/sentinel/microsoft-sentinel-onboard)
- [Microsoft Defender XDR or Microsoft Defender for Endpoint](https://learn.microsoft.com/en-us/en-us/defender-xdr/isoc-overview)
- [Microsoft Security Copilot](https://learn.microsoft.com/en-us/en-us/copilot/security/microsoft-security-copilot)

For more information about a tool collection's specific product prerequisites, see their respective articles.

You also need the **Security reader** role to list and invoke Sentinel's collection of MCP tools. The [triage tool collection](https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-mcp-triage-tool) lets you use any tool your existing permissions grant you.

## Add Microsoft Sentinel's collection of MCP tools

For more information on how to add Microsoft Sentinel's collection of MCP tools, see the articles for the following AI-powered code editors and agent-building platforms:

- [Microsoft Security Copilot](https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-mcp-use-tool-security-copilot#add-a-microsoft-sentinel-tool-collection)
- [Microsoft Copilot Studio](https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-mcp-use-tool-copilot-studio#add-a-microsoft-sentinel-tool-collection)
- [Microsoft Foundry](https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-mcp-use-tool-azure-ai-foundry#add-a-microsoft-sentinel-tool-collection)
- [Visual Studio Code](https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-mcp-use-tool-visual-studio-code)

## Test your added tools with sample prompts

After adding Microsoft Sentinel's collection of tools, use the following sample prompts to interact with data in your Microsoft Sentinel data lake.

- Find the top three users that are at risk and explain why they're at risk.
- Find sign-in failures in the last 24 hours and give me a brief summary of key findings.
- Identify devices that showed an outstanding number of outgoing network connections.
- Help me understand if the user &lt;user object ID&gt; is compromised.
- Investigate users with a password spray alert in the last seven days and tell me if any of them are compromised.
- Find all the URL IOCs from &lt;threat analytics report&gt; and analyze them to tell me everything Microsoft knows about them.

To understand how agents invoke these tools to answer these prompts, see [How Microsoft Sentinel MCP tools work alongside your agent](https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-mcp-data-exploration-tool#how-microsoft-sentinel-mcp-tools-work-alongside-your-agent).

## Turn off Microsoft Sentinel MCP tool access

To turn off your access to Microsoft Sentinel's collection of MCP tools, contact customer support.
