# Configure Interactive and Long-term Data Retention in Microsoft Sentinel

> Source: https://learn.microsoft.com/en-us/azure/sentinel/configure-data-retention-archive  
> Microsoft doc last updated: unknown


In the [Enable UEBA](https://learn.microsoft.com/en-us/azure/sentinel/enable-entity-behavior-analytics) step of the deployment guide, you enabled the User and Entity Behavior Analytics (UEBA) feature to streamline your analysis process. In this article, you learn how to set up interactive and long-term data retention, to make sure your organization retains the data that's important in the long term. This article is part of the [Deployment guide for Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/deploy-overview).

## Configure data retention

Retention policies define when to remove data, or mark it for long-term retention, in a Log Analytics workspace. Long-term retention lets you keep older, less used data in your workspace at a reduced cost. To set up data retention plans, consult [Log retention plans in Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/log-plans), and use one or both of these methods, depending on your use case:

- [Configure interactive and long-term data retention for one or more tables](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/data-retention-configure) (one table at a time)
- [Configure data retention for multiple tables](https://github.com/Azure/Azure-Sentinel/tree/master/Tools/Archive-Log-Tool) at once
