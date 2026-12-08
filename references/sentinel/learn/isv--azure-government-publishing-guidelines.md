# Microsoft Sentinel CCF for Azure Government

> Source: https://learn.microsoft.com/en-us/azure/sentinel/isv/azure-government-publishing-guidelines  
> Microsoft doc last updated: unknown


Publish your Microsoft Sentinel codeless connector framework (CCF) solution to make it available to Azure Government customers in the content hub. As a solution publisher, review the connector endpoints and enable Azure Government availability in Microsoft Partner Center.

Before you begin, complete public-cloud publishing and confirm that you have the required Partner Center role.

## Prerequisites

- Complete testing, certification, and publishing in the public cloud. If you haven't packaged and published a solution before, see [Build and publish Microsoft Sentinel SIEM solutions](https://learn.microsoft.com/en-us/azure/sentinel/isv/sentinel-integration-guide).
- You need the **Developer** role in Partner Center to upload packages and submit offers. This role provides the least-privileged access required for this procedure. For more information, see [Roles, permissions, and workspace access for users](https://learn.microsoft.com/en-us/en-us/partner-center/account-settings/permissions-overview#all-roles-applicable-to-microsoft-marketplace-program-or-microsoft-365-copilot-program).

## Prepare the CCF data connector for Azure Government

Most CCF polling, Google Cloud Platform (GCP), blob, and push data connectors don't need changes for Azure Government. However, check your connector instructions for references to public cloud endpoints. This check is especially important for CCF push connectors, whose instructions are more likely to reference those endpoints.

### Update solution templates for Azure Government

If your CCF data connector references an Azure public cloud endpoint, add the corresponding Azure Government endpoint. Customers can then choose the appropriate endpoint for their environment.

#### Example: NordStellar (Push) connector



The NordStellar CCF push connector instructions in the screenshot specify the OAuth bearer token scope `https://monitor.azure.com//.default`. This scope isn't valid in Azure Government and causes an authorization failure during connection setup. For Azure Government, customers must use `https://monitor.azure.us//.default` instead.

Include both endpoints in the connector instructions and identify the environment for each endpoint. This helps customers install and use the data connector and prevent connection failures.

The following table lists common Azure public cloud endpoints and their Azure Government equivalents:

| Service | Azure public cloud endpoint | Azure Government endpoint |
| --- | --- | --- |
| Azure Resource Manager | `https://management.azure.com` | `https://management.usgovcloudapi.net` |
| Microsoft Entra ID | `https://login.microsoftonline.com` | `https://login.microsoftonline.us` |
| Log Analytics | `https://api.loganalytics.io` | `https://api.loganalytics.us` |
| Key Vault | `https://<vault-name>.vault.azure.net` | `https://<vault-name>.vault.usgovcloudapi.net` |
| Storage | `https://<account>.blob.core.windows.net` | `https://<account>.blob.core.usgovcloudapi.net` |
| Azure Monitor | `https://monitor.azure.com` | `https://monitor.azure.us` |
| Azure portal | `https://portal.azure.com` | `https://portal.azure.us` |

For a complete list of Azure services and their public and government endpoints, see [Azure Government guidance for developers](https://learn.microsoft.com/en-us/en-us/azure/azure-government/compare-azure-government-global-azure#guidance-for-developers).

To update the CCF data connector's instructions, modify the connector content files and repackage the solution. For build and test guidance, see [Develop a SIEM solution for Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/isv/develop-siem-solutions-overview). For packaging steps, see [Package a SIEM solution for Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/isv/package-siem-solutions-overview).

Before you enable Azure Government availability in Partner Center, make sure the updated package is merged into the Azure-Sentinel repository's `master` branch. Follow the packaging guide's merge requirements.

## Enable Azure Government availability in Partner Center

After you confirm the solution template is ready for Azure Government, publish it from Partner Center. The Azure Government publishing procedure assumes you've already published the solution to the content hub in the public cloud. For first-time publishing instructions, see [Build and publish Microsoft Sentinel SIEM solutions](https://learn.microsoft.com/en-us/azure/sentinel/isv/sentinel-integration-guide#publish).

Azure Government availability can't be revoked after you publish the solution. Make sure you're ready to publish the offer to Azure Government before you enable availability.

Important

Partner Center recommends validating the solution in Azure Government whenever possible because service endpoints might differ. To stage and test the solution, [request a trial account](https://go.microsoft.com/fwlink/?linkid=2126894). Azure Government serves eligible US federal, state, local, and tribal customers and partners. As the publisher, you're responsible for applicable compliance controls, security measures, and best practices. For more information, see [Azure Government](https://go.microsoft.com/fwlink/?linkid=2126893).

To make the solution available in the Microsoft Sentinel content hub for Azure Government, follow these steps:

1. In Partner Center, open your marketplace offer, go to **Plan overview**, and select the plan.

    
2. On the **Plan setup** page, select **Azure Government** under **Azure regions**.

    
3. If you updated the solution templates for Azure Government, upload the latest package on the **Technical configuration** page. See Update solution templates for Azure Government.

    
4. Select **Save draft**, then **Review and publish**.
5. On the **Offer overview** page, confirm that the offer shows **Package provisioning (Azure Government)** and **Azure government links**.

    

After publishing completes and the changes propagate, the solution appears in the Microsoft Sentinel content hub for Azure Government tenants.

## Considerations

- Some Azure services and features aren't available in Azure Government. Check [Microsoft Sentinel feature availability](https://learn.microsoft.com/en-us/azure/sentinel/feature-availability) for the latest support information.
- If you need additional assistance publishing your Microsoft Sentinel SIEM solution to Azure Government, submit [our intake form](https://aka.ms/appassurerequest).
