# Authenticate playbooks to Microsoft Sentinel

> Source: https://learn.microsoft.com/en-us/azure/sentinel/automation/authenticate-playbooks-to-sentinel  
> Microsoft doc last updated: unknown


Microsoft Sentinel playbooks are based on workflows built in [Azure Logic Apps](https://learn.microsoft.com/en-us/en-us/azure/logic-apps/logic-apps-overview), a cloud service that helps you schedule, automate, and orchestrate tasks and workflows across systems throughout the enterprise.

Azure Logic Apps must connect separately and authenticate independently to each resource, of each type, that it interacts with, including to Microsoft Sentinel itself. Logic Apps uses [specialized connectors](https://learn.microsoft.com/en-us/en-us/connectors/connector-reference/) for this purpose, with each resource type having its own connector.

This article describes the connection and authentication types supported by the [Microsoft Sentinel connector](https://learn.microsoft.com/en-us/en-us/connectors/azuresentinel/) for Azure Logic Apps. Playbooks can use supported authentication methods to interact with Microsoft Sentinel and access your Microsoft Sentinel data.

## Prerequisites

We recommend that you read the following articles before this one:

- [Automate threat response with Microsoft Sentinel playbooks](https://learn.microsoft.com/en-us/azure/sentinel/automation/automate-responses-with-playbooks)
- [Create and manage Microsoft Sentinel playbooks](https://learn.microsoft.com/en-us/azure/sentinel/automation/create-playbooks)
- [Azure Logic Apps for Microsoft Sentinel playbooks](https://learn.microsoft.com/en-us/azure/sentinel/automation/logic-apps-playbooks)
- [Supported triggers and actions in Microsoft Sentinel playbooks](https://learn.microsoft.com/en-us/azure/sentinel/automation/playbook-triggers-actions)

To give a managed identity access to other resources, like your Microsoft Sentinel workspace, your signed-in user must have a role with permissions to write role assignments, such as **Owner** or **User Access Administrator** of the Microsoft Sentinel workspace.

## Authentication methods for Microsoft Sentinel playbooks

The Microsoft Sentinel connector in Logic Apps, and its component triggers and actions, can operate on behalf of any identity that has the necessary permissions (read and/or write) on the relevant workspace. The connector supports multiple identity types:

- Managed identity (Preview). For example, use this method to lower the number of identities you need to manage.
- Service principal (Microsoft Entra application). Registered applications provide an enhanced ability to control permissions, manage credentials, and enable certain limitations on the use of the connector.
- Microsoft Entra user

### Permissions required

Regardless of the authentication method, the following permissions are required by the authenticated identity to use various components of the Microsoft Sentinel connector. "Write" actions include actions like such as updating incidents or adding a comment.

| Roles | Use triggers | Use "Read" actions | Use "Write" actions |
| --- | --- | --- | --- |
| **[Microsoft Sentinel Reader](https://learn.microsoft.com/en-us/en-us/azure/role-based-access-control/built-in-roles#microsoft-sentinel-reader)** | ✓ | ✓ | **-** |
| **[Microsoft Sentinel Responder](https://learn.microsoft.com/en-us/en-us/azure/role-based-access-control/built-in-roles#microsoft-sentinel-responder)/[Microsoft Sentinel Contributor](https://learn.microsoft.com/en-us/en-us/azure/role-based-access-control/built-in-roles#microsoft-sentinel-contributor)** | ✓ | ✓ | ✓ |

For role definitions, see [Roles and permissions in Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/roles). For required setup before using playbooks, see [Microsoft Sentinel playbook prerequisites](https://learn.microsoft.com/en-us/azure/sentinel/automation/automate-responses-with-playbooks#prerequisites).

## Authenticate with a managed identity

Authenticating as a managed identity allows you to give permissions directly to the playbook, which is a Logic App workflow resource. Microsoft Sentinel connector actions taken by the playbook then operate on the playbook's behalf, as if it were an independent object with its own permissions on Microsoft Sentinel.

**To authenticate with a managed identity**:

1. Enable managed identity on the Logic Apps workflow resource. For more information, see [Enable system assigned identity in the Azure portal](https://learn.microsoft.com/en-us/en-us/azure/logic-apps/create-managed-service-identity#enable-system-assigned-identity-in-azure-portal).

    Your logic app can now use the system-assigned identity, which is registered with Microsoft Entra ID and is represented by an object ID.
2. Use the following steps to grant the logic app's system-assigned managed identity access to your Microsoft Sentinel workspace:

    1. From the Microsoft Sentinel menu, select **Settings**.
    2. Select the **Workspace settings** tab. From the workspace menu, select **Access control (IAM)**.
    3. From the button bar at the top, select **Add** and choose **Add role assignment**. If the **Add role assignment** option is disabled, you don't have permissions to assign roles.
    4. In the new panel that appears, assign the appropriate role:

        - [**Microsoft Sentinel Responder**](https://learn.microsoft.com/en-us/en-us/azure/role-based-access-control/built-in-roles#microsoft-sentinel-responder): Playbook has steps that update incidents or watchlists
        - [**Microsoft Sentinel Reader**](https://learn.microsoft.com/en-us/en-us/azure/role-based-access-control/built-in-roles#microsoft-sentinel-reader): Playbook only receives incidents
    5. Under **Assign access to**, select **Logic App**.
    6. Select the subscription the playbook belongs to, and then select the playbook name.
    7. Select **Save**.

    For more information, see [Give identity access to resources](https://learn.microsoft.com/en-us/en-us/azure/logic-apps/create-managed-service-identity#give-identity-access-to-resources).
3. Enable managed identity authentication in the Microsoft Sentinel connector for Azure Logic Apps:

    1. In the Logic Apps designer, add a Microsoft Sentinel Logic Apps connector step. If the connector is already enabled for an existing connection, select the **Change connection** link. For example:

        
    2. In the resulting list of connections, select **Add new**.
    3. Create a new connection by selecting **Connect with managed identity (preview)**. For example:

        
    4. Enter a name for this connection, select **System-assigned managed identity**, and then select **Create**.

        
    5. Select **Create** to finish creating your connection.

## Authenticate as a service principal (Microsoft Entra application)

A service principal is the identity object created in Microsoft Entra ID for a registered application, allowing the application to authenticate and access resources on its own behalf. Create a service principal by registering a Microsoft Entra application. We recommend that you use a registered application as the connector's identity instead of a user account.

**To use your own application with the Microsoft Sentinel connector**:

1. Register the application with Microsoft Entra ID and create a service principal. For more information, see [Create a Microsoft Entra application and service principal that can access resources](https://learn.microsoft.com/en-us/en-us/entra/identity-platform/howto-create-service-principal-portal).
2. Get credentials for future authentication. In the registered application page, get the application credentials for signing in:

    - **Client ID**, under **Overview**
    - **Client secret**, under **Certificates & secrets**
3. Grant the app with permissions to work with the Microsoft Sentinel workspace:

    1. In the Microsoft Sentinel workspace, go to **Settings** &gt; **Workspace Settings** &gt; **Access control (IAM)**
    2. Select **Add role assignment**, and then select the role you wish to assign to the application.

        For example, to allow the application to perform actions that make changes in the Microsoft Sentinel workspace, like updating an incident, select the **Microsoft Sentinel Contributor** role. For actions that only read data, the **Microsoft Sentinel Reader** role is sufficient.
    3. Find the required application and save your changes.

        By default, Microsoft Entra applications aren't displayed in the available options. To find your application, search for the name and select it.
4. Use the registered application's tenant ID, client ID, and client secret to authenticate to the Microsoft Sentinel connector in Logic Apps.

    1. In the Logic Apps designer, add a Microsoft Sentinel Logic Apps connector step.
    2. If the connector is already enabled for an existing connection, select the **Change connection** link. For example:

        
    3. In the resulting list of connections, select **Add new**, and then select **Connect with Service Principal**. For example:

        
    4. Enter the required parameter values, which are available in the registered application's details page:

        - **Tenant**: under **Overview**
        - **Client ID**: under **Overview**
        - **Client Secret**: under **Certificates & secrets**

        For example:

        
    5. Select **Create** to finish creating your connection.

## Authenticate as a Microsoft Entra user

To make a connection as a Microsoft Entra user:

1. In the Logic Apps designer, add a Microsoft Sentinel Logic Apps connector step. If the connector is already enabled for an existing connection, select the **Change connection** link. For example:

    
2. In the resulting list of connections, select **Add new**, and then select **Sign in**.

    
3. Enter your credentials when prompted, and then follow the remaining instructions on the screen to create a connection.

## View and edit playbook API connections

API connections are used to connect Azure Logic Apps to other services, including Microsoft Sentinel. Each time a new authentication is made for a connector in Azure Logic Apps, a new **API connection** resource is created, containing the details provided when configuring access to the service. The same API connection can be used in all the Microsoft Sentinel actions and triggers in the same Resource Group.

**To view API connections**, do one of the following:

- In the Azure portal, search for *API connections*. Locate the API connection for your playbook using the following data:

    - **Display name**: The friendly name you give the connection every time you create one.
    - **Status**: The API connection's status.
    - **Resource group**: API connections for Microsoft playbooks are created in the playbook (Azure Logic Apps) resource's resource group.
- In the Azure portal, view all resources and filter the view by **Type** = **API connector**. This method allows you to select, tag, and delete multiple connections at once.

**To change the authorization of an existing connection**, enter the connection resource, and select **Edit API connection**.
