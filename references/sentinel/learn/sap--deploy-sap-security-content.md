# Install a Microsoft Sentinel solution for SAP applications

> Source: https://learn.microsoft.com/en-us/azure/sentinel/sap/deploy-sap-security-content  
> Microsoft doc last updated: unknown


This article shows you how to install the Microsoft Sentinel solution for SAP applications from the content hub. The solution includes an SAP data connector, which collects logs from your SAP systems and sends them to your Microsoft Sentinel workspace, and out-of-the-box security content—including workbooks and analytics rules—that helps you gain insight into your organization's SAP environment and detect and respond to security threats. Installing your solution is a required step before you can configure your data connector. Before you start, make sure you meet the [prerequisites for deploying the Microsoft Sentinel solution for SAP applications](https://learn.microsoft.com/en-us/azure/sentinel/sap/prerequisites-for-deploying-sap-continuous-threat-monitoring).



Content in this article is relevant for your **security** team.

## Prerequisites

To deploy a Microsoft Sentinel solution for SAP applications from the content hub, you need:

- A Log Analytics workspace enabled for Microsoft Sentinel.
- Read and write permissions to the workspace. For more information, see [Roles and permissions in Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/roles).

Make sure that you also review the [prerequisites for deploying Microsoft Sentinel solution for SAP applications](https://learn.microsoft.com/en-us/azure/sentinel/sap/prerequisites-for-deploying-sap-continuous-threat-monitoring), especially [Azure prerequisites](https://learn.microsoft.com/en-us/azure/sentinel/sap/prerequisites-for-deploying-sap-continuous-threat-monitoring#azure-prerequisites).

## Install the solution

Installing the **Microsoft Sentinel Solution for SAP** makes the agentless data connector available to you from the Microsoft Sentinel **Configuration &gt; Data connectors** page. The solution also deploys security content, such as the **SAP -Audit Controls** workbook and SAP-related analytics rules.

1. In the Microsoft Sentinel **Content hub**, search for **SAP** to install the **SAP applications** solution.
2. On the **Microsoft Sentinel solution for SAP applications** page, select **Create** to define deployment settings. For example:

    
3. On the default **Basics** tab, scroll down to select where to install the solution.
4. Select **Review + create** or **Next** to browse through the solution components. When you're ready, select **Create**

    The deployment process can take a few minutes. After the deployment is finished, you can view the deployed content in Microsoft Sentinel.

For more information, see [Discover and manage Microsoft Sentinel out-of-the-box content](https://learn.microsoft.com/en-us/azure/sentinel/sentinel-solutions-deploy).

## View deployed content

When the SAP applications solution deployment is finished, display your new content by browsing again to the Microsoft Sentinel for SAP applications solution from the **Content hub**. Alternatively, to view the deployed content without returning to the Content hub:

- For the [built-in SAP workbooks](https://learn.microsoft.com/en-us/azure/sentinel/sap/sap-solution-security-content#built-in-workbooks), in Microsoft Sentinel, go to **Threat Management** &gt; **Workbooks** &gt; **Templates**.
- For a series of [SAP-related analytics rules](https://learn.microsoft.com/en-us/azure/sentinel/sap/sap-solution-security-content#built-in-analytics-rules), go to **Configuration** &gt; **Analytics** **Rule templates**.

Your data connector doesn't appear as connected until you [configure your data connector](https://learn.microsoft.com/en-us/azure/sentinel/sap/deploy-data-connector-agentless) and complete the connection.
