# Work with Microsoft Sentinel incidents in many workspaces at once

> Source: https://learn.microsoft.com/en-us/azure/sentinel/multiple-workspace-view  
> Microsoft doc last updated: unknown


To take full advantage of Microsoft Sentinel’s capabilities, Microsoft recommends using a single-workspace environment. However, there are some use cases that require having several workspaces, in some cases – for example, that of a [Managed Security Service Provider (MSSP)](https://learn.microsoft.com/en-us/azure/sentinel/multiple-tenants-service-providers) and its customers – across multiple tenants. **Multiple workspace view** lets you see and work with security incidents across several workspaces at the same time, even across tenants, allowing you to maintain full visibility and control of your organization’s security responsiveness.

Note

For information about feature availability in US Government clouds, see the Microsoft Sentinel tables in [Cloud feature availability for US Government customers](https://learn.microsoft.com/en-us/en-us/azure/security/fundamentals/feature-availability).

If you onboard Microsoft Sentinel to the Microsoft Defender portal, see:

- [Multiple Microsoft Sentinel workspaces in the Defender portal](https://learn.microsoft.com/en-us/en-us/azure/sentinel/workspaces-defender-portal)
- [Microsoft Defender multitenant management](https://learn.microsoft.com/en-us/en-us/defender-xdr/mto-overview)

## Enter multiple-workspace view

When you open Microsoft Sentinel, you're presented with a list of all the workspaces to which you have access rights, across all selected tenants and subscriptions. Selecting the name of a single workspace brings you into that workspace. To choose multiple workspaces, select all the corresponding checkboxes, and then select the **View incidents** button at the top of the page.

Important

Multiple Workspace View now supports a maximum of 100 concurrently displayed workspaces.

In the list of workspaces, you can see the directory, subscription, location, and resource group associated with each workspace. The directory corresponds to the tenant.



## Work with incidents across workspaces

Multiple workspace view is currently available only for incidents. The multiple workspace view incidents page looks and functions in most ways like the regular [Incidents](https://learn.microsoft.com/en-us/azure/sentinel/investigate-cases) page, with the following important differences:



- The counters at the top of the page - *Open incidents*, *New incidents*, *Active incidents*, etc. - show the numbers for all of the selected workspaces collectively.
- You see incidents from all of the selected workspaces and directories (tenants) in a single unified list. You can filter the list by workspace and directory, in addition to the filters from the regular **Incidents** screen.
- You need to have read and write permissions on all the workspaces from which you've selected incidents. If you have only read permissions on some workspaces, you see warning messages if you select incidents in those workspaces. You aren't able to modify those incidents or any others you've selected together with those (even if you do have permissions for the others).
- If you choose a single incident and select **View full details** or **Actions** &gt; **Investigate**, you'll from then on be in the data context of the selected incident's workspace and no others.
