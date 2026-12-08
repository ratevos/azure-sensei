# Move alerts from one incident case to another in the Microsoft Defender portal - Microsoft Defender XDR

> Source: https://learn.microsoft.com/en-us/defender-xdr/move-alert-to-another-incident-case  
> Microsoft doc last updated: unknown


Incident cases use alert correlation to group related alerts into a single incident case. If an alert is correlated to the wrong incident case, you can move the alert to another incident case so that analysts investigate and respond with the correct context.

When you move an alert, you must add a comment that explains the change. You can also submit feedback to Microsoft about the incorrect correlation type or irrelevant entities to help improve alert correlation.

Note

Incident cases are the recommended experience for managing incidents in the Microsoft Defender portal. The legacy incident experience remains available.

## Prerequisites

Before you begin, make sure that:

- Your tenant is onboarded to the Microsoft Defender portal.
- You have access to incident cases in the Defender portal.
- You have the **Security Data Manage** Microsoft Defender unified RBAC permission.
- You have access to the alert you want to move and both the current and destination incident cases.

Incident case permissions and scoping follow the same permissions model as the legacy incident experience. You can move alerts only between incident cases included in your assigned data sources and scopes.

For more information, see [Microsoft Defender unified role-based access control (RBAC)](https://learn.microsoft.com/en-us/en-us/defender-xdr/manage-rbac).

## Move an alert to another incident case

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com).
2. Select **Cases**.
3. Select **Incident**.
4. Open the incident case that contains the alert you want to move.
5. Under **Artifacts**, select **Alerts**.
6. Select the alert you want to move.
7. Select **Move alert to another incident**.

    
8. Search for and select the incident case that you want to move the alert to.

    
9. In **Comment**, enter a comment that explains why you're moving the alert.
10. Under **Submit feedback to Microsoft for this correlation change**, provide feedback about the correlation change.

    You can select:

    - The correlation types that are incorrect.
    - The entities that are irrelevant to the current correlation.
11. Select **Save**.

The alert is moved to the selected incident case. The alert is removed from the original incident case and becomes part of the destination incident case investigation context.
