# Prepare for multiple workspaces and tenants in Microsoft Sentinel

> Source: https://learn.microsoft.com/en-us/azure/sentinel/prepare-multiple-workspaces  
> Microsoft doc last updated: unknown


Important

After **March 31, 2027**, Microsoft Sentinel will no longer be supported in the Azure portal and will be available only in the Microsoft Defender portal. All customers using Microsoft Sentinel in the Azure portal will be [redirected to the Defender portal and will use Microsoft Sentinel in the Defender portal only](https://learn.microsoft.com/en-us/azure/sentinel/overview#microsoft-sentinel-in-the-azure-portal-retirement-timeline).

If you're still using Microsoft Sentinel in the Azure portal, we recommend that you start planning your [transition to the Defender portal](https://learn.microsoft.com/en-us/azure/sentinel/move-to-defender) to ensure a smooth transition and take full advantage of the [unified security operations experience offered by Microsoft Defender](https://learn.microsoft.com/en-us/en-us/defender-xdr/isoc-overview).

To prepare for your deployment, you need to determine whether a multiple workspace architecture is relevant for your environment. In this article, you learn how Microsoft Sentinel can extend across multiple workspaces and tenants so you can determine whether this capability suits your organization's needs. This article is part of the [Deployment guide for Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/deploy-overview).

Use one of the following sets of setup instructions, depending on which portal you're using to extend Microsoft Sentinel across workspaces:

| Portal | References |
| --- | --- |
| Microsoft Defender portal | - [Multiple Microsoft Sentinel workspaces in the Defender portal](https://learn.microsoft.com/en-us/en-us/azure/sentinel/workspaces-defender-portal)- [Microsoft Defender multitenant management](https://learn.microsoft.com/en-us/en-us/defender-xdr/mto-overview) |
| Azure portal | - [Extend Microsoft Sentinel across workspaces and tenants](https://learn.microsoft.com/en-us/azure/sentinel/extend-sentinel-across-workspaces-tenants)- [Centrally manage multiple Log Analytics workspaces enabled for Microsoft Sentinel with workspace manager](https://learn.microsoft.com/en-us/azure/sentinel/workspace-manager) |

## The need to use multiple workspaces

When you onboard Microsoft Sentinel, your first step is to select your Log Analytics workspace. While you can get the full benefit of the Microsoft Sentinel experience with a single workspace, in some cases, you might want to extend your workspace to query and analyze your data across workspaces and tenants.

This table lists some of these scenarios and, when possible, suggests how you might use a single workspace for the scenario.

| Requirement | Description | Ways to reduce workspace count |
| --- | --- | --- |
| **Sovereignty and regulatory compliance** | A workspace is tied to a specific region. To keep data in different [Azure geographies](https://azure.microsoft.com/global-infrastructure/geographies/) to satisfy regulatory requirements, split up the data into separate workspaces. In Microsoft Sentinel, data is mostly stored and processed in the same geography or region, with some exceptions, such as when using detection rules that leverage Microsoft's Machine learning. In such cases, data might be copied outside your workspace geography for processing. |  |
| **Data ownership** | The boundaries of data ownership, for example by subsidiaries or affiliated companies, are better delineated using separate workspaces. |  |
| **Multiple Azure tenants** | Microsoft Sentinel supports data collection from Microsoft and Azure SaaS resources only within its own Microsoft Entra tenant boundary. Therefore, each Microsoft Entra tenant requires a separate workspace. |  |
| **Granular data access control** | An organization might need to allow different groups, within or outside the organization, to access some of the data collected by Microsoft Sentinel. For example:<br>- Resource owners' access to data pertaining to their resources<br>- Regional or subsidiary SOCs' access to data relevant to their parts of the organization | Use [resource Azure RBAC](https://learn.microsoft.com/en-us/azure/sentinel/resource-context-rbac) or [table level Azure RBAC](https://techcommunity.microsoft.com/t5/azure-sentinel/table-level-rbac-in-azure-sentinel/ba-p/965043) |
| **Granular retention settings** | Historically, multiple workspaces were the only way to set different retention periods for different data types. This is no longer needed in many cases, thanks to the introduction of table level retention settings. | Use [table level retention settings](https://techcommunity.microsoft.com/t5/azure-sentinel/new-per-data-type-retention-is-now-available-for-azure-sentinel/ba-p/917316) or automate [data deletion](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/personal-data-mgmt#exporting-and-deleting-personal-data) |
| **Split billing** | By placing workspaces in separate subscriptions, they can be billed to different parties. | Usage reporting and cross-charging |
| **Legacy architecture** | The use of multiple workspaces might stem from a historical design that took into consideration limitations or best practices which don't hold true anymore. It might also be an arbitrary design choice that can be modified to better accommodate Microsoft Sentinel.Examples include:<br>- Using a per-subscription default workspace when deploying Microsoft Defender for Cloud<br>- The need for granular access control or retention settings, the solutions for which are relatively new | Re-architect workspaces |

When determining how many tenants and workspaces to use, consider that most Microsoft Sentinel features operate by using a single workspace or Microsoft Sentinel instance, and Microsoft Sentinel ingests all logs housed within the workspace.

### Managed Security Service Provider (MSSP)

In case of an MSSP, many if not all of the above requirements apply, making multiple workspaces, across tenants, the best practice. Specifically, we recommend that you create at least one workspace for each Microsoft Entra tenant to support built-in, [service to service data connectors](https://learn.microsoft.com/en-us/azure/sentinel/connect-data-sources#service-to-service-integration-for-data-connectors) that work only within their own Microsoft Entra tenant.

- Connectors that are based on diagnostics settings can't be connected to a workspace that isn't located in the same tenant where the resource resides. This applies to connectors such as [Azure Firewall](https://learn.microsoft.com/en-us/azure/sentinel/data-connectors-reference#azure-firewall), [Azure Storage](https://learn.microsoft.com/en-us/azure/sentinel/data-connectors-reference#azure-storage-account), [Azure Activity](https://learn.microsoft.com/en-us/azure/sentinel/data-connectors-reference#azure-activity) or [Microsoft Entra ID](https://learn.microsoft.com/en-us/azure/sentinel/connect-azure-active-directory).
- [Partner data connectors](https://learn.microsoft.com/en-us/azure/sentinel/data-connectors-reference) are often based on API or agent collections, and therefore are not attached to a specific Microsoft Entra tenant.

Use [Azure Lighthouse](https://learn.microsoft.com/en-us/en-us/azure/lighthouse/how-to/onboard-customer) to help manage multiple Microsoft Sentinel instances in different tenants.

## Microsoft Sentinel multiple workspace architecture

As implied by the requirements above, there are cases where a single SOC needs to centrally manage and monitor multiple Log Analytics workspaces enabled for Microsoft Sentinel, potentially across Microsoft Entra tenants.

- An MSSP Microsoft Sentinel Service.
- A global SOC serving multiple subsidiaries, each having its own local SOC.
- A SOC monitoring multiple Microsoft Entra tenants within an organization.

To address these cases, Microsoft Sentinel offers multiple-workspace capabilities that enable central monitoring, configuration, and management, providing a single pane of glass across everything covered by the SOC. This diagram shows an example architecture for such use cases.



This model offers significant advantages over a fully centralized model in which all data is copied to a single workspace:

- Flexible role assignment to the global and local SOCs, or to the MSSP its customers.
- Fewer challenges regarding data ownerships, data privacy and regulatory compliance.
- Minimal network latency and charges.
- Easy onboarding and offboarding of new subsidiaries or customers.
