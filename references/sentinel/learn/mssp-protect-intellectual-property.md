# Protect Managed Security Service Provider (MSSPs) Intellectual Property in Microsoft Sentinel

> Source: https://learn.microsoft.com/en-us/azure/sentinel/mssp-protect-intellectual-property  
> Microsoft doc last updated: unknown


This article describes the methods that managed security service providers (MSSPs) can use to protect intellectual property they've developed in Microsoft Sentinel, such as Microsoft Sentinel analytics rules, hunting queries, playbooks, and workbooks.

The method you choose depends on how each of your customers buys Azure; whether you act as a Cloud Solutions Provider (CSP), or the customer has an Enterprise Agreement (EA)/Pay-as-you-go (PAYG) account. The Cloud Solutions Providers (CSP) and Enterprise Agreements (EA) / Pay-as-you-go (PAYG) sections describe each of these methods separately.

## Protect MSSP intellectual property in Cloud Solutions Provider (CSP) environments

If you're reselling Azure as a Cloud Solutions Provider (CSP), you're managing the customer's Azure subscription. Thanks to [Admin-On-Behalf-Of (AOBO)](https://learn.microsoft.com/en-us/en-us/partner-center/azure-plan-manage), which lets partner admin agents manage a customer's subscription, users in the Admin Agents group (the Partner Center role whose members administer customer subscriptions) from your MSSP tenant are granted Owner access to the customer's Azure subscription, and the customer has no access by default.

If other users from the MSSP tenant, outside of the Admin Agents group, need to access the customer environment, we recommend that you use [Azure Lighthouse](https://learn.microsoft.com/en-us/azure/sentinel/multiple-tenants-service-providers). Azure Lighthouse allows you to grant users or groups with access to a specific scope, such as a resource group or subscription, using one of the built-in roles.

If you need to provide customer users with access to the Azure environment, we recommend that you grant them access at *resource group* level rather than the entire subscription, so that you can show/hide parts of the environment as needed.

For example:

- You might grant the customer with access to several resource groups where their applications are located, but still keep the Microsoft Sentinel workspace in a separate resource group, where the customer has no access.
- Use this method to enable customers to view selected workbooks and playbooks, which are separate resources that can reside in their own resource group.

Even with granting access at the resource group level, customers have access to log data for the resources they can access, such as logs from a VM, even without access to Microsoft Sentinel. For more information, see [Manage access to Microsoft Sentinel data by resource](https://learn.microsoft.com/en-us/azure/sentinel/resource-context-rbac).

Tip

If you need to provide your customers with access to the entire subscription, see the guidance in Protect MSSP intellectual property in Enterprise Agreement and Pay-as-you-go environments.

### Sample Microsoft Sentinel CSP architecture

The following image describes how the CSP permissions described in the Cloud Solutions Providers (CSP) section might work when providing access to CSP customers:



In this image:

- The users granted with **Owner** access to the CSP subscription are the users in the Admin Agents group, in the MSSP Microsoft Entra tenant.
- Other groups from the MSSP get access to the customer environment via Azure Lighthouse.
- Customer access to Azure resources is managed by Azure RBAC at the resource group level.

    Managing customer access at the resource group level allows MSSPs to hide Microsoft Sentinel components as needed, such as analytics rules and hunting queries.

For more information, also see the [Azure Lighthouse documentation](https://learn.microsoft.com/en-us/en-us/azure/lighthouse/concepts/cloud-solution-provider).

## Protect MSSP intellectual property in Enterprise Agreement and Pay-as-you-go environments

If your customer is buying directly from Microsoft, the customer already has full access to the Azure environment, and you can't hide anything that's in the customer's Azure subscription.

Instead, protect your intellectual property that you've developed in Microsoft Sentinel as follows, depending on the type of resource you need to protect:

### Analytics rules and hunting queries

Analytics rules and hunting queries are both contained within Microsoft Sentinel, and therefore can't be separated from the Microsoft Sentinel workspace.

Even if a user only has Microsoft Sentinel Reader permissions, they can view the query. Because Reader permissions still expose queries, we recommend hosting your analytics rules and hunting queries in your own MSSP tenant, instead of the customer tenant.

To do this, you need a workspace in your own tenant with Microsoft Sentinel enabled, and you also need to see the customer workspace via [Azure Lighthouse](https://learn.microsoft.com/en-us/azure/sentinel/multiple-tenants-service-providers).

To create an analytic rule or hunting query in the MSSP tenant that references data in the customer tenant, you must use the `workspace` statement as follows:

```kusto
workspace('<customer-workspace-explicit-identifier>').SecurityEvent
| where EventID == ‘4625’
```

When adding a `workspace` statement to your analytics rules, consider the following:

- **Use the customer's explicit workspace identifier**: Use the customer workplace identifier in the cross workspace query for best performance. For more information, see [Identifier formats for cross workspace queries](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/cross-workspace-query#arguments).
- **No alerts in the customer workspace**: Rules created in this manner don't create alerts or incidents in the customer workspace. Both alerts and incidents exist in your MSSP workspace only.
- **Create separate alerts for each customer**: When you create cross-workspace analytics rules, we also recommend that you use separate alert rules for each customer and detection, because the workspace statement is different in each case.

    You can add the customer name to the alert rule name to easily identify the customer where the alert is triggered. Separate alerts may result in a large number of rules, which you might want to manage using scripting, or [Microsoft Sentinel as Code](https://techcommunity.microsoft.com/t5/azure-sentinel/deploying-and-managing-azure-sentinel-as-code/ba-p/1131928).

    For example:

    
- **Create separate MSSP workspaces for each customer**: Creating separate rules for each customer and detection may cause you to reach the maximum number of analytics rules for your workspace (512). If you have many customers and expect to reach this limit, you may want to create a separate MSSP workspace for each customer.

    For example:

    

Important

The key to using cross-workspace analytics rules successfully is using automation to manage a large set of rules across your workspaces.

For more information, see [Cross-workspace analytics rules](https://techcommunity.microsoft.com/t5/azure-sentinel/what-s-new-cross-workspace-analytics-rules/ba-p/1664211)

### Workbooks

If you developed a Microsoft Sentinel workbook that you don't want your customer to copy, first make sure that you have access to your customer workspaces via Azure Lighthouse. Then host the workbook in your MSSP tenant and modify it to use those customer workspaces.

For example:



For more information, see [Cross-workspace workbooks](https://learn.microsoft.com/en-us/azure/sentinel/extend-sentinel-across-workspaces-tenants#use-cross-workspace-workbooks).

If you want the customer to be able to view the workbook visualizations, while still keeping the code secret, we recommend that you export the workbook to Power BI.

Exporting your workbook to Power BI:

- **Makes the workbook visualizations easier to share**: You can send the customer a link to the Power BI dashboard, where they can view the reported data, without requiring Azure access permissions.
- **Enables scheduling**: Configure Power BI to send emails periodically that contain a snapshot of the dashboard for that time.

For more information, see [Import Azure Monitor log data into Power BI](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/log-powerbi).

### Playbooks

You can protect your playbooks as follows, depending on where the analytic rules that trigger the playbook have been created:

- **Analytics rules created in the MSSP workspace**: Make sure to create your playbooks in the MSSP tenant, and that you get all incident and alert data from the MSSP workspace. You can attach the playbooks whenever you create a new rule in your workspace.

    For example:

    
- **Analytics rules created in the customer workspace**: Use Azure Lighthouse to attach analytics rules from the customer's workspace to a playbook hosted in your MSSP workspace. In this case, the playbook gets the alert and incident data, and any other customer information, from the customer workspace.

    For example:

    

In both cases, if the playbook needs to access the customer’s Azure environment, use a user or service principal that has that access via Lighthouse.

However, if the playbook needs to access non-Azure resources in the customer’s tenant, such as Microsoft Entra ID, Office 365, or Microsoft Defender XDR, create a service principal with appropriate permissions in the customer tenant, and then add that identity in the playbook.

Note

If you use automation rules together with your playbooks, you must set the automation rule permissions on the resource group where the playbooks live. For more information, see [Permissions for automation rules to run playbooks](https://learn.microsoft.com/en-us/azure/sentinel/automate-incident-handling-with-automation-rules#permissions-for-automation-rules-to-run-playbooks).
