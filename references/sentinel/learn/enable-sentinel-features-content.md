# Enable Microsoft Sentinel SIEM and Initial Features and Content

> Source: https://learn.microsoft.com/en-us/azure/sentinel/enable-sentinel-features-content  
> Microsoft doc last updated: unknown


As part of the [Deployment guide for Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/deploy-overview), this procedure walks you through enabling Microsoft Sentinel, enabling the health and audit feature, and enabling the solutions and content you've identified according to your organization's needs. This article is intended for security architects and operations teams who have already completed workspace planning and are ready to activate the service. By the end of these steps, you'll have a functioning Microsoft Sentinel instance with health monitoring turned on and the solutions needed for your selected data sources deployed. This procedure covers initial enablement only; configuring data connectors, analytics rules, and other content is handled in subsequent steps of the deployment guide.

## Enable features and content

Use the following steps to enable Microsoft Sentinel features and content for your deployment.

| Step | Description |
| --- | --- |
| 1. [Enable the Microsoft Sentinel service](https://learn.microsoft.com/en-us/azure/sentinel/quickstart-onboard#enable) | In the Azure portal, enable Microsoft Sentinel to run on the Log Analytics workspace your organization planned as part of your workspace design. To onboard to Microsoft Sentinel by using the API, see the latest supported version of [Sentinel Onboarding States](https://learn.microsoft.com/en-us/en-us/rest/api/securityinsights/sentinel-onboarding-states). |
| 2. [Enable health and audit](https://learn.microsoft.com/en-us/azure/sentinel/enable-monitoring) | Enable health and audit at this stage of your deployment to make sure that the service's many moving parts are always functioning as intended and that the service isn't being manipulated by unauthorized actions. Learn more about the [health and audit](https://learn.microsoft.com/en-us/azure/sentinel/health-audit) feature. |
| 3. [Enable solutions and content](https://learn.microsoft.com/en-us/azure/sentinel/sentinel-solutions-deploy) | When you planned your deployment, you identified which data sources you need to ingest into Microsoft Sentinel. Now, you want to enable the relevant solutions and content so that the data you need can start flowing into Microsoft Sentinel. |
