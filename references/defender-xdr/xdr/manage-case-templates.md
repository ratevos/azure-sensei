# Configure case templates in the Microsoft Defender portal - Microsoft Defender XDR

> Source: https://learn.microsoft.com/en-us/defender-xdr/manage-case-templates  
> Microsoft doc last updated: unknown


Use case templates to configure case management settings for supported case types in the Microsoft Defender portal. Case templates help admins standardize custom fields, custom statuses, and SLA policies for their organization's SecOps workflows.

For an overview of Case Management, see [Case management in the Microsoft Defender portal](https://learn.microsoft.com/en-us/defender-xdr/siem-defender-case-management).

## Configure custom fields

Use custom fields to capture organization-specific information on cases. Custom fields help analysts track the information your security operations center requires for triage, investigation, remediation, handoff, or reporting.

### Create a custom field

To create a custom field:

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com).
2. Select **Cases**.
3. Select **Case management settings**.
4. Select the case type you want to configure:

    - **Incidents**
    - **Generic**
5. Select **Custom fields**.
6. Select **Create**.

    
7. In **Field name**, enter a name for the custom field.
8. In **Field description**, enter a description.
9. In **Field type**, select the field type.
10. Configure the field options.

    Note

    Available options can vary depending on the field type.
11. To require analysts to fill in the field, select **Field required**.
12. If needed, set a default value.
13. Select **Save**.

### Edit a custom field

To edit a custom field:

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com).
2. Select **Cases**.
3. Select **Case management settings**.
4. Select the case type you want to configure:

    - **Incidents**
    - **Generic**
5. Select **Custom fields**.
6. Select the custom field you want to edit.
7. Select **Edit**.
8. Update the field settings.
9. Select **Save**.

### Disable a custom field

To disable a custom field:

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com).
2. Select **Cases**.
3. Select **Case management settings**.
4. Select the case type you want to configure:

    - **Incidents**
    - **Generic**
5. Select **Custom fields**.
6. Select the custom field you want to disable.
7. Select **Disable**.

### Delete a custom field

To delete a custom field:

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com).
2. Select **Cases**.
3. Select **Case management settings**.
4. Select the case type you want to configure:

    - **Incidents**
    - **Generic**
5. Select **Custom fields**.
6. Select the custom field you want to delete.
7. Select **Delete**.
8. Select **Confirm**.

## Configure custom statuses

Use custom statuses to add organization-specific statuses to the case lifecycle. Custom statuses are grouped under the **New**, **Open**, and **Closed** lifecycle categories.

Default statuses can't be deleted.

### Create a custom status

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com).
2. Select **Cases**.
3. Select **Case management settings**.
4. Select the case type you want to configure:

    - **Incident**
    - **Generic**
5. Select **Custom statuses**.

    
6. Under the lifecycle category where you want to add the status, select **Add**.
7. Enter a name for the custom status.
8. Select the check mark to add the status.
9. Select **Save**.

### Edit a custom status

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com).
2. Select **Cases**.
3. Select **Manage case templates**.
4. Select **Incident**.
5. Select **Custom statuses**.
6. Find the custom status you want to change.
7. Select **Edit**.
8. Update the status name.
9. Select the check mark.
10. Select **Save**.

### Reorder a custom status

You can change the order of custom statuses within their lifecycle category.

1. On the **Custom statuses** page, find the custom status you want to move.
2. Select **More options** (...).
3. Select **Move up** or **Move down**.
4. Select **Save**.

### Delete a custom status

You can't delete a custom status that's currently assigned to any cases. Before you delete the status, update all cases that use it to a different status.

1. On the **Custom statuses** page, find the custom status you want to delete.
2. Select **More options** (...).
3. Select **Delete**.
4. Select **Save**.

## Configure SLA policies

Use SLA policies to define and track response-time expectations for cases. SLA policies help teams monitor whether cases are handled within required timeframes and identify cases that are at risk or breached.

For more information about how SLA policies work, see [SLA policies for cases in the Microsoft Defender portal](https://learn.microsoft.com/en-us/defender-xdr/case-sla-policies).

### Create an SLA policy

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com).
2. Select **Cases**.
3. Select **Case management settings**.
4. Select the case type you want to configure:

    - **Incidents**
    - **Generic**
5. Select **SLA management**.
6. Select **Create**.

    
7. On the **Policy name** step, enter a policy name and description.
8. Select **Next**.
9. On the **Start & end criteria** step, define when the SLA timer starts and stops.

    
10. Select **Next**.
11. On the **Pause criteria** step, define when the SLA timer pauses.
12. Select **Next**.
13. On the **Timers** step, define the SLA time limits.

    
14. Set the time limit for when the SLA is exceeded.
15. If needed, set when the SLA is considered at risk.
16. Select **Next**.
17. On the **Recalculate** step, choose how the SLA timer responds when a case property used in timer conditions changes.

    - **Don't recalculate**: The timer continues running with the original time limit.
    - **Recalculate and carry on**: The timer switches to the new time limit and keeps the elapsed time.
    - **Recalculate and reset**: The timer switches to the new time limit and restarts from zero.
18. Select **Next**.
19. Review the policy settings.
20. Under **Applies to**, confirm the case type or case types that the SLA policy evaluates.
21. To start evaluating new cases immediately after creation, set the policy to **Active**.
22. Select **Create**.

### Edit an SLA policy

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com).
2. Select **Cases**.
3. Select **Case management settings**.
4. Select the case type you want to configure:

    - **Incidents**
    - **Generic**
5. Select **SLA management**.
6. Select the SLA policy you want to edit.
7. Select **Edit**.
8. Update the policy settings.
9. Select **Save**.

### Delete an SLA policy

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com).
2. Select **Cases**.
3. Select **Case management settings**.
4. Select the case type you want to configure:

    - **Incidents**
    - **Generic**
5. Select **SLA management**.
6. Select the SLA policy you want to delete.
7. Select **Delete**.
8. Select **Confirm**.
