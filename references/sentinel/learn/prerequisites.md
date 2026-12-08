# Prerequisites for deploying Microsoft Sentinel

> Source: https://learn.microsoft.com/en-us/azure/sentinel/prerequisites  
> Microsoft doc last updated: unknown


Before deploying Microsoft Sentinel, make sure that your Azure tenant meets the requirements listed in this article. This article is part of the [Deployment guide for Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/deploy-overview).

## Licensing and subscription requirements

| Requirement | Description |
| --- | --- |
| **Licensing, tenant, or individual account** | A [Microsoft Entra ID license and tenant](https://learn.microsoft.com/en-us/en-us/azure/active-directory/develop/quickstart-create-new-tenant), or an [individual account with a valid payment method](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn), are required to access Azure and deploy resources. |
| **Azure subscription** | An [Azure subscription](https://learn.microsoft.com/en-us/en-us/azure/cost-management-billing/manage/create-subscription) is required to track resource creation and billing. |
| **Permissions** | Assign [relevant permissions](https://learn.microsoft.com/en-us/en-us/azure/role-based-access-control/) to your subscription. For new subscriptions, designate an [owner/contributor](https://learn.microsoft.com/en-us/en-us/azure/role-based-access-control/rbac-and-directory-admin-roles). - To maintain the least privileged access, assign roles at resource group level. - For more control over permissions and access, set up custom roles. For more information, see [Role-based access control](https://learn.microsoft.com/en-us/en-us/azure/role-based-access-control/custom-roles) (RBAC).- For extra separation between users and security users, consider [resource-context](https://learn.microsoft.com/en-us/azure/sentinel/resource-context-rbac) or [table-level RBAC](https://techcommunity.microsoft.com/t5/azure-sentinel/table-level-rbac-in-azure-sentinel/ba-p/965043).  For more information about other roles and permissions supported for Microsoft Sentinel, see [Permissions in Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/roles). |

## Workspace requirements

A [Log Analytics workspace](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/quick-create-workspace) is required to house the data that Microsoft Sentinel ingests and analyzes for detections, analytics, and other features. For more information, see [Design a Log Analytics workspace architecture](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/workspace-design?toc=/azure/sentinel/TOC.json&amp;bc=/azure/sentinel/breadcrumb/toc.json).

The Log Analytics workspace must not have a resource lock applied, and the workspace pricing tier must be pay-as-you-go or a commitment tier. Log Analytics legacy pricing tiers and resource locks aren't supported when enabling Microsoft Sentinel. For more information about pricing tiers, see [Simplified pricing tiers for Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/enroll-simplified-pricing-tier#prerequisites).

[Network security perimeters](https://learn.microsoft.com/en-us/en-us/azure/private-link/network-security-perimeter-concepts) aren't supported for Log Analytics workspaces enabled for Microsoft Sentinel. If a network security perimeter is enabled on the workspace, analytic rules are automatically disabled.

### Dedicated resource group (recommended)

To reduce complexity, we recommend a dedicated [resource group](https://learn.microsoft.com/en-us/en-us/azure/azure-resource-manager/management/manage-resource-groups-portal) for your Log Analytics workspace enabled for Microsoft Sentinel. This resource group should only contain the resources that Microsoft Sentinel uses, including the Log Analytics workspace, any playbooks, workbooks, and so on.

A dedicated resource group allows for permissions to be assigned once, at the resource group level, with permissions automatically applied to dependent resources. With a dedicated resource group, access management of Microsoft Sentinel is efficient and less prone to improper permissions. Reducing permission complexity ensures users and service principals have the permissions required to complete actions and makes it easier to keep less privileged roles from accessing inappropriate resources.

Implement extra resource groups to control access by tiers. Use the extra resource groups to house resources only accessible by groups with higher permissions. Use multiple tiers to separate access between resource groups even more granularly.
