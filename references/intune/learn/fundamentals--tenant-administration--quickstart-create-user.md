# Create a user in Intune and assign a license - Microsoft Intune

> Source: https://learn.microsoft.com/en-us/intune/fundamentals/tenant-administration/quickstart-create-user  
> Microsoft doc last updated: 2026-01-20


In this article, you create a user and then assign the user an Intune license. When you use Intune, each person you want to have access to company data must have their own user account. To manage access control, Intune admins can configure users at any time.

This article is [part of an Evaluate and Try series](https://learn.microsoft.com/en-us/intune/fundamentals/try-overview) that helps you evaluate Microsoft Intune's capabilities.

## Prerequisites

**Licensing requirements**

> 
> - A Microsoft Intune subscription. [Sign up for a free trial account](https://learn.microsoft.com/en-us/intune/fundamentals/free-trial-sign-up).
> 

**Roles requirements**

> 
> Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) and the [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?LinkId=698854) with the following role:
> 
> - Built-in **[User Administrator](https://learn.microsoft.com/en-us/en-us/entra/identity/role-based-access-control/permissions-reference#user-administrator)** Microsoft Entra role
> 

## Create a user

A user needs a user account to enroll in Intune device management. You use this user account in other steps in this series.

To create a new user:

1. In the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Users** &gt; **All users** &gt; **New user**:

    
2. In the **Name** box, enter a name, such as *Dewey Kellum*:

    
3. In the **User name** box, enter a user identifier, such as `Dewey@contoso.onmicrosoft.com`.

    Note

    If you didn't configure your customer domain name, use the verified domain name you used to create the Intune subscription (or [free trial](https://learn.microsoft.com/en-us/intune/fundamentals/free-trial-sign-up#sign-up-for-a-free-trial)).
4. Select **Show password** and remember the automatically generated password so that you can sign in to a test device.
5. Select **Create**.

## Assign a license to a user

After you create a user, assign an Intune license to the user in the [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?LinkId=698854). When you assign a license, the user can enroll their device into Intune.

To assign an Intune license to a user:

1. In the [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?LinkId=698854), select **Users** &gt; **Active Users**, and then select the user you created.
2. Select the **Licenses and Apps** tab.
3. In **Select location**, select a location for the user. It might be already set.
4. In **Licenses**, select the **Intune** check box. You can select any other license that includes Intune. The [product name](https://learn.microsoft.com/en-us/en-us/entra/identity/users/licensing-service-plan-reference) you see is also the service plan in Azure management.

    

    Note

    This setting uses one of your licenses for the user. If you're using a trial environment, you reassign this license to a real user in a live environment.
5. Select **Save changes**.

The new active Intune user shows that they're using an **Intune** license.

For more information, see [Add users individually or in bulk](https://learn.microsoft.com/en-us/en-us/microsoft-365/admin/add-users/add-users).

## Assign licenses to many users or groups

The following steps allow you to assign Intune licenses to multiple users all at once:

1. In the [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?LinkId=698854), select **Billing** &gt; **Licenses**. You see all licensable products that are available for your organization.
2. Select the license you want to assign.
3. Select **Users** or **Groups**, and then select **Assign licenses**.
4. Select all the users or all the groups you want to assign the license to &gt; **Assign licenses**. A notification shows the status and outcome of the process. If the assignment to the group can't be completed (for example, because of preexisting licenses in the group), you can select the notification to view details.

    The user accounts now have the permissions needed to use the service and enroll devices into management.

Tip

You can also assign Intune licenses to users by using School Data Sync (SDS). For more information, see [Overview of School Data Sync](https://learn.microsoft.com/en-us/en-us/schooldatasync/school-data-sync-overview).

## Clean up resources

You can continue using this user in other steps of this series. When finished with this series, you can delete the user.

To delete the user:

1. In the [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?LinkId=698854), select **Users** &gt; **Active users**.
2. Select the user you want to delete &gt; **Delete user** &gt; **Close**.
