# Required ABAP authorizations for the Microsoft Sentinel solution for SAP applications

> Source: https://learn.microsoft.com/en-us/azure/sentinel/sap/required-abap-authorizations  
> Microsoft doc last updated: unknown


This article lists the ABAP authorizations required for the SAP user account used by the Microsoft Sentinel agentless data connector.

To create a role with the required authorizations, load the authorizations from the [**MSFTSEN\_SENTINEL\_READER**](https://raw.githubusercontent.com/Azure/Azure-Sentinel/master/Solutions/SAP/Sample%20Authorizations%20Role%20File/MSFTSEN_SENTINEL_READER.SAP) file.

The following table lists the authorizations in the reader role. If you manually define a role, include all the listed authorizations.

## Agentless data collection

The following authorization objects are required for agentless data collection.

| Authorization object | Field | Value |
| --- | --- | --- |
| S\_ADMI\_FCD | S\_ADMI\_FCD | AUDD |
| S\_RFC | ACTVT | Execute |
| S\_RFC | RFC\_NAME | /OSP/SYSTEM\_TIMEZONE |
| S\_RFC | RFC\_NAME | BAPI\_USER\_GET\_DETAIL |
| S\_RFC | RFC\_NAME | RFCPING |
| S\_RFC | RFC\_NAME | RFC\_METADATA\_GET |
| S\_RFC | RFC\_NAME | RFC\_READ\_TABLE |
| S\_RFC | RFC\_NAME | RSAU\_API\_GET\_LOG\_DATA |
| S\_RFC | RFC\_NAME | SIAG\_ROLE\_GET\_AUTH |
| S\_RFC | RFC\_TYPE | Function group |
| S\_RFC | RFC\_TYPE | Function module |
| S\_SAL | SAL\_ACTVT | SHOW\_LOG |
| S\_TABU\_NAM | ACTVT | Display |
| S\_TABU\_NAM | TABLE | AGR\_1251 |
| S\_TABU\_NAM | TABLE | AGR\_DEFINE |
| S\_TABU\_NAM | TABLE | AGR\_USERS |
| S\_TABU\_NAM | TABLE | CDHDR |
| S\_TABU\_NAM | TABLE | CDPOS |
| S\_TABU\_NAM | TABLE | PAHI |
| S\_TABU\_NAM | TABLE | T000 |
| S\_TABU\_NAM | TABLE | USR02 |
| S\_TABU\_NAM | TABLE | USRSTAMP |
| S\_TCODE | TCD | SUIM |
| S\_USER\_GRP | ACTVT | Display |
| S\_USER\_GRP | ACTVT | Lock |
| S\_USER\_GRP | CLASS | SUPER |
| S\_USER\_UID | ACTVT | Display |
| S\_USER\_UID | CLASS | SUPER |
| S\_USER\_UID | EXTUID\_TYPGU | \* |
