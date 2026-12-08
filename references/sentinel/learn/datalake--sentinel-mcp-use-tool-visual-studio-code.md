# Use a Microsoft Sentinel MCP tool in Visual Studio Code - Microsoft Security

> Source: https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-mcp-use-tool-visual-studio-code  
> Microsoft doc last updated: unknown


This article shows you how to add Microsoft Sentinel's Model Context Protocol (MCP) [collection of security tools](https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-mcp-tools-overview#available-collections) or your own custom tools to your AI agents in Visual Studio Code.

For information about how to get started with MCP tools, see the following articles:

- [Get started with Microsoft Sentinel MCP server](https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-mcp-get-started)
- [Create and use custom Microsoft Sentinel MCP tools](https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-mcp-create-custom-tool)

## Add a Microsoft Sentinel or custom tool collection

To add a Microsoft Sentinel tool collection or your own custom tools in Visual Studio Code, follow these steps:

1. **Add MCP server:**

    1. Press **Ctrl** + **Shift** + **P** then type or choose `MCP: Add Server`.

        
    2. Choose **HTTP (HTTP or Server-Sent Events)**.

        
    3. Enter the URL of the MCP server of the tool collection you want to access, which can be from one of the [available Microsoft Sentinel tool collections](https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-mcp-tools-overview#available-collections) or your own custom collection, then press **Enter**.
    4. Assign a friendly **Server ID** (for example, `Microsoft Sentinel MCP server`)
    5. Choose whether to make the server available in all Visual Studio Code workspaces or just the current one.
2. **Allow authentication.** When prompted, select **Allow** to authenticate using an account with at least a Security reader role.

    
3. **Open Visual Studio Code's chat.** Select **View** &gt; **Chat**, select the **Toggle Chat** icon  beside the search bar, or press **Ctrl** + **Alt** + **I**.
4. **Verify connection.** Set the chat to Agent mode then confirm by selecting the **Configure Tools** icon  that you see added under the MCP server you added.

    
