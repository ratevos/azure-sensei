# Define an access restriction policy for Standard-plan playbooks

> Source: https://learn.microsoft.com/en-us/azure/sentinel/automation/define-playbook-access-restrictions  
> Microsoft doc last updated: unknown


This article describes how to define an [access restriction policy](https://learn.microsoft.com/en-us/en-us/azure/app-service/overview-access-restrictions) for Microsoft Sentinel Standard-plan playbooks, so that they can support private endpoints.

Define an access restriction policy to ensure that only Microsoft Sentinel has access to the Standard logic app containing your playbook workflows.

For more information, see:

- [Secure traffic between Standard logic apps and Azure virtual networks using private endpoints](https://learn.microsoft.com/en-us/en-us/azure/logic-apps/secure-single-tenant-workflow-virtual-network-private-endpoint)
- [Supported logic app types](https://learn.microsoft.com/en-us/azure/sentinel/automation/logic-apps-playbooks#supported-logic-app-types)

Important

The new version of access restriction policies is currently in **PREVIEW**. See the [Supplemental Terms of Use for Microsoft Azure Previews](https://azure.microsoft.com/support/legal/preview-supplemental-terms/) for additional legal terms that apply to Azure features that are in beta, preview, or otherwise not yet released into general availability.

After **March 31, 2027**, Microsoft Sentinel will no longer be supported in the Azure portal and will be available only in the Microsoft Defender portal. All customers using Microsoft Sentinel in the Azure portal will be [redirected to the Defender portal and will use Microsoft Sentinel in the Defender portal only](https://learn.microsoft.com/en-us/azure/sentinel/overview#microsoft-sentinel-in-the-azure-portal-retirement-timeline). Starting in **July 2025**, many new customers are [automatically onboarded and redirected to the Defender portal](https://learn.microsoft.com/en-us/azure/sentinel/overview#changes-for-new-customers-starting-july-2025).

If you're still using Microsoft Sentinel in the Azure portal, we recommend that you start planning your [transition to the Defender portal](https://learn.microsoft.com/en-us/azure/sentinel/move-to-defender) to ensure a smooth transition and take full advantage of the [unified security operations experience offered by Microsoft Defender](https://learn.microsoft.com/en-us/en-us/defender-xdr/isoc-overview). For more information, see [It’s Time to Move: Retiring Microsoft Sentinel’s Azure portal for greater security](https://techcommunity.microsoft.com/blog/microsoft-security-blog/planning-your-move-to-microsoft-defender-portal-for-all-microsoft-sentinel-custo/4428613).

## Define an access restriction policy

Perform the following steps to define an access restriction policy for a Standard-plan playbook.

1. Note

    To open the automation page in the [Microsoft Defender portal](https://security.microsoft.com/), use the path for your package:

    - In Microsoft Sentinel in the Defender portal: **Microsoft Sentinel** &gt; **Configuration** &gt; **Automation**.
    - In ISOC main navigation menu: **Automation**.

    For Microsoft Sentinel in the [Azure portal](https://portal.azure.com), select the **Configuration** &gt; **Automation** page.
2. On the **Automation** page, select the **Active playbooks** tab.
3. Filter the list for Standard-plan apps. Select the **Plan** filter and clear the **Consumption** checkbox, and then select **OK**. For example:

    
4. Select a playbook to which you want to restrict access. For example:

    
5. Select the logic app link on the playbook screen. For example:

    
6. From the navigation menu of your logic app, under **Settings**, select **Networking**. For example:

    
7. In the **Inbound traffic configuration** area, select **Public network access**.
8. In the **Access Restrictions** page, select the **Enabled from select virtual networks and IP addresses** checkbox.

    
9. Under **Site access and rules**, select **+ Add**. The **Add rule** panel opens on the side. For example:

    
10. In the **Add rule** pane, enter the following details.

    The name and optional description should reflect that this rule allows only Microsoft Sentinel to access the logic app. Leave the fields not mentioned below as they are.

    | Field | Enter or select |
    | --- | --- |
    | **Name** | Enter `SentinelAccess` or another name of your choosing. |
    | **Action** | Allow |
    | **Priority** | Enter `1` |
    | **Description** | Optional. Add a description of your choosing. |
    | **Type** | Select **Service Tag**. |
    | **Service Tag***(will appear only after youselect **Service Tag** above.)* | Search for and select **AzureSentinel**. |
11. Select **Add rule**.

## Review a sample access restriction policy

After following the procedure in this article, your policy should look as follows:
