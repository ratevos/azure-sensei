# Connect your threat intelligence platform - Microsoft Sentinel

> Source: https://learn.microsoft.com/en-us/azure/sentinel/connect-threat-intelligence-tip  
> Microsoft doc last updated: unknown


Note

This data connector will be deprecated and will stop collecting data in **June 2026**. We recommend transitioning to the new Threat Intelligence Upload Indicators API data connector as soon as possible to ensure uninterrupted data collection. For more information, see [Connect your threat intelligence platform to Microsoft Sentinel with the upload API](https://learn.microsoft.com/en-us/azure/sentinel/connect-threat-intelligence-upload-api).

Many organizations use threat intelligence platform (TIP) solutions to aggregate threat indicator feeds from various sources. From the aggregated feed, the data is curated to apply to security solutions such as network devices, EDR/XDR solutions, or security information and event management (SIEM) solutions such as Microsoft Sentinel. By using the TIP data connector, you can use your TIP solution to import threat indicators into Microsoft Sentinel.

Because the TIP data connector works with the [Microsoft Graph Security tiIndicators API](https://learn.microsoft.com/en-us/en-us/graph/api/resources/tiindicator) to import threat indicators, you can use the connector to send indicators to Microsoft Sentinel (and to other Microsoft security solutions like Defender XDR) from any other custom TIP that can communicate with that API.



Note

For information about feature availability in US Government clouds, see the Microsoft Sentinel tables in [Cloud feature availability for US Government customers](https://learn.microsoft.com/en-us/en-us/azure/security/fundamentals/feature-availability).

Learn more about [threat intelligence](https://learn.microsoft.com/en-us/azure/sentinel/understand-threat-intelligence) in Microsoft Sentinel, and specifically about the [TIP products](https://learn.microsoft.com/en-us/azure/sentinel/threat-intelligence-integration#integrated-threat-intelligence-platform-products) that you can integrate with Microsoft Sentinel.

Important

After **March 31, 2027**, Microsoft Sentinel will no longer be supported in the Azure portal and will be available only in the Microsoft Defender portal. All customers using Microsoft Sentinel in the Azure portal will be [redirected to the Defender portal and will use Microsoft Sentinel in the Defender portal only](https://learn.microsoft.com/en-us/azure/sentinel/overview#microsoft-sentinel-in-the-azure-portal-retirement-timeline).

If you're still using Microsoft Sentinel in the Azure portal, we recommend that you start planning your [transition to the Defender portal](https://learn.microsoft.com/en-us/azure/sentinel/move-to-defender) to ensure a smooth transition and take full advantage of the [unified security operations experience offered by Microsoft Defender](https://learn.microsoft.com/en-us/en-us/defender-xdr/isoc-overview).

## Prerequisites

Before you begin, make sure you have the following roles and permissions:

- To install, update, and delete standalone content or solutions in the **Content hub**, you need the Microsoft Sentinel Contributor role at the resource group level.
- To grant permissions to your TIP product or any other custom application that uses direct integration with the Microsoft Graph TI Indicators API, you must have the Security Administrator Microsoft Entra role or the equivalent permissions.
- To store your threat indicators, you must have read and write permissions to the Microsoft Sentinel workspace.

## Register an application and enable the TIP connector

To import threat indicators to Microsoft Sentinel from your integrated TIP or custom threat intelligence solution, follow these steps:

1. Obtain an application ID and client secret from Microsoft Entra ID.
2. Input this information into your TIP solution or custom application.
3. Enable the TIP data connector in Microsoft Sentinel.

## Sign up for an application ID and client secret from Microsoft Entra ID

Whether you're working with a TIP or a custom solution, the tiIndicators API requires some basic information to allow you to connect your feed to the API and send threat indicators. The three pieces of information you need are:

- Application (client) ID
- Directory (tenant) ID
- Client secret

You can get the application ID, tenant ID, and client secret from Microsoft Entra ID through app registration, which includes the following three steps:

- Register an app with Microsoft Entra ID.
- Specify the permissions required by the app to connect to the Microsoft Graph tiIndicators API and send threat indicators.
- Get consent from your organization to grant the Microsoft Graph tiIndicators API permissions to this application.

### Register an application with Microsoft Entra ID

Register an app in Microsoft Entra ID to obtain the application ID and tenant ID needed for TIP integration.

1. In the Azure portal, go to **Microsoft Entra ID**.
2. On the menu, select **App Registrations**, and then select **New registration**.
3. Choose a name for your application registration, select **Single tenant**, and then select **Register**.

    
4. On the screen that opens, copy the **Application (client) ID** and **Directory (tenant) ID** values. You need the application ID and tenant ID later to configure your TIP or custom solution to send threat indicators to Microsoft Sentinel. The third piece of information you need, the client secret, comes later.

### Specify the permissions required by the application

Grant the application the API permission it needs to send threat indicators.

1. Go back to the main page of **Microsoft Entra ID**.
2. On the menu, select **App Registrations**, and then select your newly registered app.
3. On the menu, select **API Permissions** &gt; **Add a permission**.
4. On the **Select an API** page, select the **Microsoft Graph** API. Then choose from a list of Microsoft Graph permissions.
5. At the prompt **What type of permissions does your application require?**, select **Application permissions**. Application permissions are used by applications that authenticate with app ID and app secrets (API keys).
6. Select **ThreatIndicators.ReadWrite.OwnedBy**, and then select **Add permissions** to add the **ThreatIndicators.ReadWrite.OwnedBy** permission to your app's list of permissions.

    

### Get consent from your organization to grant these permissions

1. To grant consent, a privileged role is required. For more information, see [Grant tenant-wide admin consent to an application](https://learn.microsoft.com/en-us/en-us/entra/identity/enterprise-apps/grant-admin-consent?pivots=portal).

    
2. After consent is granted to your app, you should see a green check mark under **Status**.

After your app is registered and permissions are granted, you need to get a client secret for your app.

1. Go back to the main page of **Microsoft Entra ID**.
2. On the menu, select **App Registrations**, and then select your newly registered app.
3. On the menu, select **Certificates & secrets**. Then select **New client secret** to receive a secret (API key) for your app.

    
4. Select **Add**, and then copy the client secret.

    Important

    You must copy the client secret before you leave this screen. You can't retrieve this secret again if you go away from this page. You need the client secret when you configure your TIP or custom solution.

## Enter the application ID, tenant ID, and client secret into your TIP solution or custom application

You now have all three pieces of information you need to configure your TIP or custom solution to send threat indicators to Microsoft Sentinel:

- Application (client) ID
- Directory (tenant) ID
- Client secret

Enter these values in the configuration of your integrated TIP or custom solution where required.

1. For the target product, specify **Azure Sentinel**. (Specifying **Microsoft Sentinel** results in an error.)
2. For the action, specify **alert**.

After you finish configuring your TIP or custom solution with the application ID, tenant ID, and client secret, threat indicators are sent from your TIP or custom solution, through the Microsoft Graph tiIndicators API, targeted at Microsoft Sentinel.

## Enable the TIP data connector in Microsoft Sentinel

The last step in the integration process is to enable the TIP data connector in Microsoft Sentinel. Enabling the TIP data connector allows Microsoft Sentinel to receive the threat indicators sent from your TIP or custom solution. These indicators are available to all Microsoft Sentinel workspaces for your organization. To enable the TIP data connector for each workspace, follow these steps:

1. For Microsoft Sentinel in the [Azure portal](https://portal.azure.com), under **Content management**, select **Content hub**. For Microsoft Sentinel in the [Defender portal](https://security.microsoft.com/), select **Microsoft Sentinel** &gt; **Content management** &gt; **Content hub**.
2. Find and select the **Threat Intelligence** solution.
3. Select the **Install/Update** button.

    For more information about how to manage the solution components, see [Discover and deploy out-of-the-box content](https://learn.microsoft.com/en-us/azure/sentinel/sentinel-solutions-deploy).
4. To configure the TIP data connector, select **Configuration** &gt; **Data connectors**.
5. Find and select the **Threat Intelligence Platforms - BEING DEPRECATED** data connector, and then select **Open connector page**.
6. Because you already finished the app registration and configured your TIP or custom solution to send threat indicators, select **Connect** to finish enabling the TIP data connector.

Within a few minutes, threat indicators should begin flowing into this Microsoft Sentinel workspace. You can find the new indicators on the **Threat intelligence** pane, which you can access from the Microsoft Sentinel menu.
