# Connect your TIP with the upload API (Preview) - Microsoft Sentinel

> Source: https://learn.microsoft.com/en-us/azure/sentinel/connect-threat-intelligence-upload-api  
> Microsoft doc last updated: unknown


Many organizations use threat intelligence platform (TIP) solutions to aggregate threat intelligence feeds from various sources. From the aggregated feed, the data is curated to apply to security solutions such as network devices, EDR/XDR solutions, or security information and event management (SIEM) solutions such as Microsoft Sentinel. The industry standard for describing cyberthreat information is called, "Structured Threat Information Expression" or STIX. By using the upload API which supports STIX objects, you use a more expressive way to import threat intelligence into Microsoft Sentinel.

The upload API ingests threat intelligence into Microsoft Sentinel without the need for a data connector. This article describes what you need to connect a TIP or custom solution to Microsoft Sentinel. For more information on the API details, see the reference document [Microsoft Sentinel upload API](https://learn.microsoft.com/en-us/azure/sentinel/stix-objects-api).



For more information about threat intelligence, see [Threat intelligence](https://learn.microsoft.com/en-us/azure/sentinel/understand-threat-intelligence).

Important

The Microsoft Sentinel threat intelligence upload API is in preview. See the [Supplemental Terms of Use for Microsoft Azure Previews](https://azure.microsoft.com/support/legal/preview-supplemental-terms/) for more legal terms that apply to Azure features that are in beta, preview, or otherwise not yet released into general availability.

After **March 31, 2027**, Microsoft Sentinel will no longer be supported in the Azure portal and will be available only in the Microsoft Defender portal. All customers using Microsoft Sentinel in the Azure portal will be [redirected to the Defender portal and will use Microsoft Sentinel in the Defender portal only](https://learn.microsoft.com/en-us/azure/sentinel/overview#microsoft-sentinel-in-the-azure-portal-retirement-timeline). Starting in **July 2025**, many new customers are [automatically onboarded and redirected to the Defender portal](https://learn.microsoft.com/en-us/azure/sentinel/overview#changes-for-new-customers-starting-july-2025).

If you're still using Microsoft Sentinel in the Azure portal, we recommend that you start planning your [transition to the Defender portal](https://learn.microsoft.com/en-us/azure/sentinel/move-to-defender) to ensure a smooth transition and take full advantage of the [unified security operations experience offered by Microsoft Defender](https://learn.microsoft.com/en-us/en-us/defender-xdr/isoc-overview). For more information, see [It’s Time to Move: Retiring Microsoft Sentinel’s Azure portal for greater security](https://techcommunity.microsoft.com/blog/microsoft-security-blog/planning-your-move-to-microsoft-defender-portal-for-all-microsoft-sentinel-custo/4428613).

Note

For information about feature availability in US Government clouds, see the Microsoft Sentinel tables in [Cloud feature availability for US Government customers](https://learn.microsoft.com/en-us/en-us/azure/security/fundamentals/feature-availability).

## Prerequisites

- You must have read and write permissions to the Microsoft Sentinel workspace to store your threat intelligence STIX objects.
- You must be able to register a Microsoft Entra application.
- Your Microsoft Entra application must be granted the Microsoft Sentinel Contributor role at the workspace level.

## Steps to configure the upload API connection

Follow these steps to import STIX objects from your TIP or custom solution into Microsoft Sentinel:

1. Register a Microsoft Entra application, and then record its application ID.
2. Generate and record a client secret for your Microsoft Entra application.
3. Assign your Microsoft Entra application the Microsoft Sentinel Contributor role or the equivalent.
4. Configure your TIP solution or custom application.

## Register a Microsoft Entra application

The [default user role permissions](https://learn.microsoft.com/en-us/en-us/azure/active-directory/fundamentals/users-default-permissions#restrict-member-users-default-permissions) allow users to create application registrations. If the application registration permission was switched to **No**, you need permission to manage applications in Microsoft Entra. Any of the following Microsoft Entra roles include the required permissions:

- Application administrator
- Application developer
- Cloud application administrator

For more information on registering your Microsoft Entra application, see [Register an application](https://learn.microsoft.com/en-us/en-us/azure/active-directory/develop/quickstart-register-app#register-an-application).

After you register your application, record its application (client) ID from the application's **Overview** tab.

## Assign a role to the application

The upload API ingests threat intelligence objects at the workspace level and requires the role of Microsoft Sentinel Contributor.

1. From the Azure portal, go to **Log Analytics workspaces**.
2. Select **Access control (IAM)**.
3. Select **Add** &gt; **Add role assignment**.
4. On the **Role** tab, select the **Microsoft Sentinel Contributor** role, and then select **Next**.
5. On the **Members** tab, select **Assign access to** &gt; **User, group, or service principal**.
6. Select members. By default, Microsoft Entra applications aren't displayed in the available options. To find your application, search for it by name.

    
7. Select **Review + assign**.

For more information on assigning roles to applications, see [Assign a role to the application](https://learn.microsoft.com/en-us/en-us/azure/active-directory/develop/howto-create-service-principal-portal#assign-a-role-to-the-application).

## Configure your threat intelligence platform solution or custom application

The following configuration information is required by the upload API:

- Application (client) ID
- Microsoft Entra access token with [OAuth 2.0 authentication](https://learn.microsoft.com/en-us/en-us/azure/active-directory/fundamentals/auth-oauth2)
- Microsoft Sentinel workspace ID

Enter these values in the configuration of your integrated TIP or custom solution where required.

1. Submit the threat intelligence to the upload API. For more information, see [Microsoft Sentinel upload API](https://learn.microsoft.com/en-us/azure/sentinel/stix-objects-api).
2. Within a few minutes, threat intelligence objects should begin flowing into your Microsoft Sentinel workspace. Find the new STIX objects on the **Threat intelligence** page, which is accessible from the Microsoft Sentinel menu.
