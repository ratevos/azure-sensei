# Respond to Threat Actors During Investigations and Threat Hunts in Microsoft Sentinel

> Source: https://learn.microsoft.com/en-us/azure/sentinel/respond-threats-during-investigation  
> Microsoft doc last updated: unknown


This article shows you how to take response actions against threat actors on the spot, during the course of an incident investigation or threat hunt, without pivoting or context switching out of the investigation or hunt. You accomplish this using playbooks based on the new entity trigger.

The entity trigger currently supports the following entity types:

- [Account entity reference](https://learn.microsoft.com/en-us/azure/sentinel/entities-reference#account)
- [Host entity reference](https://learn.microsoft.com/en-us/azure/sentinel/entities-reference#host)
- [IP address entity reference](https://learn.microsoft.com/en-us/azure/sentinel/entities-reference#ip)
- [URL entity reference](https://learn.microsoft.com/en-us/azure/sentinel/entities-reference#url)
- [DNS entity reference](https://learn.microsoft.com/en-us/azure/sentinel/entities-reference#dns-resolution)
- [File hash entity reference](https://learn.microsoft.com/en-us/azure/sentinel/entities-reference#file-hash)

Important

The **entity trigger** is currently in **PREVIEW**. See the [Supplemental Terms of Use for Microsoft Azure Previews](https://azure.microsoft.com/support/legal/preview-supplemental-terms/) for additional legal terms that apply to Azure features that are in beta, preview, or otherwise not yet released into general availability.

## Run playbooks with the entity trigger

When you're investigating an incident, and you determine that a given entity - a user account, a host, an IP address, a file, and so on - represents a threat, you can take immediate remediation actions on that threat by running a playbook on-demand. You can do likewise if you encounter suspicious entities while proactively hunting for threats outside the context of incidents.

1. Select the entity in whichever context you encounter it, and choose the appropriate means to run a playbook, as follows:

    - In the **Entities** widget on an incident's **Overview tab** in the [new incident details page](https://learn.microsoft.com/en-us/azure/sentinel/investigate-incidents#explore-the-incidents-entities) (now in Preview), or in its [**Entities tab**](https://learn.microsoft.com/en-us/azure/sentinel/investigate-incidents#entities-tab), choose an entity from the list, select the three dots next to the entity, and select **Run playbook (Preview)** from the pop-up menu.

        

        
    - In an incident's **Entities** tab, choose the entity from the list and select the **Run playbook (Preview)** link at the end of its line in the list.

        
    - From the **Investigation graph**, select an entity and select the **Run playbook (Preview)** button in the entity side panel.

        
    - From the **Entity behavior** page, select an entity. From the resulting entity page, select the **Run playbook (Preview)** button in the left-hand panel.

        

        
2. Selecting **Run playbook (Preview)** from any of the views described in step 1 opens the **Run playbook on *&lt;entity type&gt;*** panel.

    

    In the **Run playbook on *&lt;entity type&gt;*** panel, you'll see two tabs: **Playbooks** and **Runs**.
3. In the **Playbooks** tab, you'll see a list of all the playbooks that you have access to and that use the **Microsoft Sentinel Entity** trigger for the selected entity type (for example, user accounts). Select the **Run** button for the playbook you want to run it immediately.

    If you don't see the playbook you want to run in the list, it means Microsoft Sentinel doesn't have permissions to run playbooks in that resource group.

    To grant those permissions, select **Settings &gt; Settings &gt; Playbooks permissions &gt; Configure permissions**. In the **Manage permissions** panel, mark the check boxes of the resource groups containing the playbooks you want to run, and select **Apply**.

    For more information, see [Extra permissions required for Microsoft Sentinel to run playbooks](https://learn.microsoft.com/en-us/azure/sentinel/automation/automate-responses-with-playbooks#extra-permissions-required-for-microsoft-sentinel-to-run-playbooks).
4. You can audit the activity of your entity-trigger playbooks in the **Runs** tab. You'll see a list of all the times any playbook has been run on the entity you selected. It might take a few seconds for any just-completed run to appear in this list. Selecting a specific run will open the full run log in Azure Logic Apps.
