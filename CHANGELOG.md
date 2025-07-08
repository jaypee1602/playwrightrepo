# Changelog

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres
to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Any bug fixes based on user/tester tickets should be referenced as such. The following types of changes are there:

- `Added` for new features.
- `Changed` for changes in existing functionality.
- `Deprecated` for soon-to-be removed features.
- `Removed` for now removed features.
- `Fixed` for any bug fixes.
- `Security` in case of vulnerabilities.
- `Internal` things that are frontend internal
- `Dependency updates` for any dependency changes

## unreleased
### Added
- feat: Tracing can be switched on via an environment variable at the build time
- feat: error HANDLING for graphql [WEB-1640]

### Fixed
- fix: Documents: Support BE to display finished important documents [WEB-1639]
- fix: Document-Assign: Add Frontend Validation to Input [WEB-1622]
- fix: teal-ui: fix tooltip component [WEB-1601]
- fix: Matching: Matching proposals display already matched items - No error displayed on approval  [WEB-1640]
- fix: Workflow: Edit amount of existing position does not work [WEB-1642]
- fix: Fixed payed with column [WEB-1638]

## [3.63.0] - 2025-06-26
### Added
- feat: Document-Assign: Add "Buchungstext" input field to document-assign modal [WEB-1591]
- feat: Tracing can be switched on via an environment variable at the build time
- feat: codegen graphql types [WEB-1161]

### Fixed
- fix: English Translations on Documents Page …/documents/all_categories [WEB-1567]
- fix: Review: Refresh mechanism is broken [WEB-1609]

## [3.62.5] - 2025-06-23
### Fixed
- fix: account numbers on document-assign [WEB-1484]
  
## [3.62.4] - 2025-06-23
### Fixed
- fix: hide email management tab on user rights page [WEB-1424]


## [3.62.3] - 2025-06-20
### Fixed
- fix: xml file preview navigation buttons issue [WEB-1611]


## [3.62.2] - 2025-06-17
### fixed
- fix: fix translation on matching page
- fix: email upload management UI issues [WEB-1611]
- fix: truncate fileName in document assign modal

## [3.62.1] - 2025-06-17
### fixed
- fix: perPage size fo matched page

## [3.62.0] - 2025-06-16
### Fixed
- fix: Booking Review: Fix Labels [WEB-1580]
- fix: Dashboard: Fix Labels on 'General' Tab [WEB-1575]
- fix: Translations: English labels for contract types fallback to German [WEB-1581]
- fix: Account Sheets: Cost Centers are displaying wrong information [WEB-1510]
- fix: Refactor /wealth/financial-assets/active [WEB-1558]

### Added
- feat: Matching: Match document to internal account (Verrechnungskonto) [WEB-1483]
- feat: Matching: Display document-assigns in separate tab [WEB-1484]
- feat: Workflow: Adapt Deletion Modal Text so its more useful [WEB-1545]
- feat Dashboard Widgets: Rename 'Ergebnis'/'Profit' and 'Cost' widget heading [WEB-1506]


## 3.61.0
### Added
- feat: SuSa Tab: Use GraphQL Endpoint Instead of REST [WEB-1513]
- feat: Account Sheet: Implement Datepicker (year and month) [WEB-1440]
- feat: Email Upload: UI for Whitelist & Workspace Email [WEB-1424]
- feat: Migrate SuSa Balance Sheet (Bilanz) Tab to New GraphQL API [WEB-1520]
- feat: FE - Migrate SuSa Profit & Loss (GuV) Tab to New GraphQL API [WEB-1522]

### Fixed 
- fix: Partner Default Booking Accounts: Default Booking Accounts get overwritten by Speedflow Accounts [WEB-1511]
- fix: TX Assign Tab: Month Tabs not working [WEB-1547]
- fix: Bookings Review: Relabel "Belegfeld" → "Belegfeld 2" / "Posting Text" → "Posting Text 2" [WEB-1556]
- fix Translations: Translation service is not working correctly [WEB-1560]

## [3.60.1] - 2025-05-07
### Added 
- feat:  Documents: Prevent users from deleting documents that have linked Payment Instances (PIs) [WEB-1470]
- feat: FE – Partner: Improve Booking Account Selection in Workflow, Settings & Speedflow [WEB-1507]

### Fixed
- fix: Reporting: list default sorting: creation date (newest first) [WEB-868]
- fix: Dashboard Widgets: Change Sums to display total values from Jan 01 until the current date [WEB-1471]
- fix: Booking Review: Allow changing USTVA Month, USTVA Year, Booking Account of matched PIs [WEB-95]
- fix: Review: Booking account field not editable for Person units in booking review [WEB-1449]
- fix: Workflow: Document preview sits below workflow table when filters are active [WEB-1450]
- fix: Payment Mathods: "Last Updated" uses wrong time zone and wrong format [WEB-1260]
- fix: Account Sheets: Show custom quota as percentage value and not as "eigene" [WEB-1473]

## [3.59.1] - 2025-04-24
### Added
- feat: Workflow: Display XML-only E-Invoices [WEB-1038]
- feat: Setup tailwind
- feat: Add Mono Icons to TealUI
- feat: Account Sheet: Implement missing filters for Account Sheets [WEB-1409]
- feat: Account-Sheets: Columns have a filter component [WEB-1410]
- feat: Account-Sheets: Implement range filter (e.g. amount) [WEB-1436]
- feat: Account-Sheets: Implement multiselect filter [WEB-1437]
- feat: Account-Sheets: Implement FTS [WEB-1438]
- feat: Teal UI: Create Modal component [WEB-1441]
- feat: Teal UI: Create Popover component [WEB-1455]

## [3.58.2] - 2025-04-11
### Fixed
- fix: Changing tenant does not cause refresh [WEB-1463]

## [3.58.1] - 2025-04-10
### Fixed
- fix: workflow: stepper titles font [WEB-100]
- FE - Refreshing Unit Dashboard resets active tab to “General” [WEB-1456]
- FE - Dashboard: Improve performance arrow colors of widget graphs [WEB-1458]
- FE - Dashboard: Sorting and removing does not work [WEB-1452]


## [3.58.0] - 2025-04-10
### Added
- workflow: Simplify Partner Step in Workflow by Collapsing Less Important Fields [WEB-1326]
- feat: booking review modal: display percentage of Eigene input tax [WEB-31]
- Matching: Make Table Paginators Sticky [WEB-1321]
- Account Sheet UI/UX [WEB-1412] [WEB-1416]
- Matching: introduce a column "paid with" on matching page [WEB-1246]
- Unit Dashboard: Implement updated widgets [WEB-1445]
- Auto-Matching: Show and sort by confidence [WEB-1280]
- Partner: Users need to be able to edit the default booking account for debitors and creditors [WEB-1284]

### Fixed
- Booking Review: Unable to Edit Total Amount for 'Already Paid' Payment Instances [WEB-1192]
- Matching: Clicking on 'Unallocated revenue' causes empty transactions table [WEB-1427]
- Workflow: Missing Default Empty Position on Step 3 for Incoming Invoices and Contracts [WEB-1442]
- Payments: the list on payment page doesnt update some times [WEB-1418]
- Configure es lint to throw errors for important rules [WEB-1429]
- workflow: 'Leistung bestätigen' tooltip has no popup [WEB-1451]


## [3.57.0] - 2025-03-31
### Added
- feat:  Workflow: Pre-fill Default Booking Account for Selected Partner in Workflow (Step 3) [WEB-1317]
- feat:  Workflow: Implement Speedflow for Invoice Processing [WEB-823]
- feat:  Workflow: Speedflow: Implement partner creation modal flow [WEB-1267]
- feat:  Account Sheet: Implement Account Sheets Feature [WEB-795]
- feat:  Create Account Sheet Service [WEB-1294]
- feat:  Create Account Sheet View [WEB-1295]
- feat:  TealUI

### ADDED
- fix: Depot:Security Chart Data Error Handling [WEB-1299]

## [3.56.0] - 2025-03-13
### Added
- feat: Story book [WEB-1282]
- feat: Incomplete Initialization of Grafana Faro Web SDK [WEB-1279]
- feat: Matching: Implement Filters for Receipt Number and Amounts in Matching Page [WEB-1243]

### Fixed 
- fix: colors after storybook [WEB-1308]
- fix: Remove dispo note and the dispo limit from the transfer view [WEB-1296]
- fix: Review: Fix status check so "Matched" & "Exported" also mark PIs as paid. [WEB-1253]
- fix: Review: Cost center input does not display any options [WEB-1283]
- fix: Matching: Searching for a partner in the Matching page ignores "Buchhaltung beginnen ab" [WEB-1232]
- fix: Review: Unable to Update Scheduled Payments in Non-First Month [WEB-1165]

## [3.55.0] - 2025-02-26
### Fixed
- fix: Workflow: 'Storin' / 'Ablegen' of Last Document in Workflow Table Causes Empty State [WEB-1189]
- fix: booking accounts missing in list [WEB-1239]
- fix: cost center is not displayed in list and modal [WEB-1247]
- fix: fix padding of bank accounts [WEB-1270]
- fix: FE - Tech: Speed up the lint action [WEB-1271]

### Dependency updates
- refactor: Migrate to ESLint 9 [WEB-1272]
- refactor: Migrate to apollo-angular 10 [WEB-1273]


## [3.54.1] - 2025-02-17
### Fixed
- FE - Unit Page: Only send date (not UTC time) with 'Buchhaltung beginnen ab' Input [WEB-1256]
- fix: booking review: table displays UStVA dates in English [WEB-166]
- review: remove document number and date columns from list [WEB-1248]
- review: review button sometimes localized as 'review' and sometimes in 'prüfung' in German localization [WEB-1249]
- FE - Review: We don't show all available reviews, year switcher not working as expected [WEB-1217]


## [3.54.0] - 2025-02-13
### Fixed
 - fix: depot page fixes && upgrades

### Added
- feat: cypress 

## [3.53.0] - 2025-02-06
### Added
- FE - Navigation: Introduce 'Vermögen' tab [WEB-1214]
- FE - Depot: Display Updated Securities Account Performance [WEB-975]


## [3.52.0] - 2025-01-31
### Added
- feat: FE - add navigation button for password management [WEB-1199-fe]


## [3.51.0] - 2025-01-30
### Added
- feat: bank page: warning banners for bank login [WEB-718]

### Fixed
- fix years format for dateTime pipe [fix-datetime-format]


## [3.50.1] - 2025-01-29
### Fixed
- fix: Workflow/Documents: Incorrect Handling of Fractional Numbers in Recurring Payments Extension [WEB-1179-hotfix]


## [3.50.0] - 2025-01-27
### Added
- feat: matching: FE - Add Name-Based Filtering to transactions table [WEB-1139]
- feat: Transaction & Matching: Use graphql and Implement Filtering and Sorting [WEB-979]
- feat: notification when e invoice can't be processed [WEB-1121]

### Fixed
- fix: transaction: filter reset after tx assign [WEB-93]
- fix: manual bookings: users can’t find the desired booking accounts [WEB-1157]
- fix: workflow: FE - wrong page number after upload [WEB-1163]
- fix: workflow: FE - opening preview of a document while editing it causes unexpected modal [WEB-1158]
- fix: Workflow/Documents: Incorrect Handling of Fractional Numbers in Recurring Payments Extension [WEB-1179]
- fix: Bank update call should only update the current connection [WEB-1112]


## [3.49.1] - 2025-01-17
### Fixed
- documents: Add "Extend Bookings" functionality to completed documents - fix [WEB-1085]


## [3.49.0] - 2025-01-16
### Added
- documents: Add "Extend Bookings" functionality to completed documents [WEB-1085]


## [3.48.2] - 2025-01-13
### Fixed
- fix: payments page: sorting makes no sense and changes on refresh [WEN-1079]
- fix: documents: Indexing Error when not on first table page [WEB-1071]
- fix: Whole page reloads every time users make one change [WEB-1076]
- fix: first file selections doesn’t work and finder/explorer appears again [WEB-1082]
- fix: workflow: sub category not correctly displayed in dropdown in workflow [WEB-1122]
- fix: documents: fe - `currentPageNumber` Does Not Reset When Switching Document Tabs [WEB-1164]
- fix: workflow: fromIndex > toIndex error when uploading documents on second page [WEB-1113]
- fix: invalid accounts listed in workflow [WEB-1123]
- fix: workflow: error appears when new partner is added [WEB-125]
- fix: FA: Loan asset values need to be deducted, not added, on the dashboard summary [WEB-1077]
- fix: workflow: Filtering list with a partner that is not used results in the upload screen [WEB-1104]
- fix: I expect tx-assigned transactions to disappear [WEB-1129]
- fix: Matching: Applied filter reset (partly) after matching [WEB-1019]
- fix: Matching: Banktransaction Table paginator resets to first page after matching [WEB-1055]
- fix: I want e-invoice journal entries to be pre-filled regarding the default accounts [WEB-1125]
- fix: I can regenerate auto matching candidates [master_WEB-1124_generate-matchings-button]

## [3.48.1] - 2024-12-18
### Added
- DEVOPS-0: multiple, redundant pods for frontend [hpa_release]


## [3.48.0] - 2024-12-13
### Added
- feat: Add 'Extend Bookings' Button for One-Year Extension [WEB-991]
- feat: introduce proposed matchings [WEB-1048]
- feat: Depot - Display Purchase Price and Performance on Card (Dashboard & Settings) [WEB-1004]
- feat: Depot - Display Kaufpreis on all sidesheet views [WEB-1105]

### Fixed
- fix: Use ledger account instead of partner in the workflow [WEB-1092]
- fix: Partners: Dropdown needs to preselect IBAN which is preferred:true [WEB-1084]
- fix: Partners: Ensure a Preferred IBAN is Always Set [WEB-1045]
- fix: we need additional check in the frontend if there is no preffered iban [WEB-1096]
- fix: Remove matching from list after matching is deleted [WEB-1018]
- fix: Accounting: Correct the labels and translation strings for SUSA tables [WEB-934]
- fix: workflow: missing asterisk (*) for 'Firmenname' [WEB-99]
- fix: Loan, Depot, Bank Account - Inputs not formatted as currency [WEB-1010]
- fix: matching items not cleared when switching to a unit without matches [WEB-1086]
- fix: Handle Telemetry Initialization Error When URL Is Undefined [WEB-1111]
- fix: matching: opening multiple modals at the same time [WEB-468]


## [3.47.4] - 2024-11-28
### Fixed
- fix: Add Kaufpreis as Input to Sidesheet [WEB-1003]
- fix: Fin Asset: Create Asset button inactive after saving edited asset [WEB-1056]


## [3.47.3] - 2024-11-25
### Fixed
- fix: Add Kaufpreis as Input to Sidesheet [WEB-1003]

## [3.47.2] - 2024-11-22
### Fixed
- fix: partner query [WEB-1030, WEB-1050, WEB-1052]
- fix: Fin Asset - Create Asset Button inactive when viewing other Fin Asset [WEB-1034]
- fix: Export table grows and shrinks when you switch back and forth between years [WEB-1036]

## [3.47.1] - 2024-11-18
### Fixed
- fix: Sorting on Bank Transfers site is broken (Dev, Stag, Prod) [WEB-990]
- fix: users should not be able to change unitID of existing assets [WEB-1007]
- fix: report: rename cash to konten [WEB-1033]
- fix: use pagination in matching page [WEB-914]

## [3.47.0] - 2024-11-07
### Added
- feat: implement grafana faro [grafana-final-changes]


## [3.46.1] - 2024-11-07
### Fixed
- fix: can't finish important documents in workflow [WEB-982]


## [3.46.0] - 2024-11-07
### Added
- feat: matching: filtering/sorting payment instances [WEB-757]
- feat: Add Mortgage Fields to Property Assets [WEB-956]

### Fixed
- fix: Workflow - Document - sort PIs by due date [WEB-967]
- fix: Allow users to cancel the bank update modal [WEB-969]
- fix: I can enter ownership percentages > 100% in financial assets [WEB-989]


## [3.45.4] - 2024-10-31
### Fixed
- Prefill Market Value for Financial Assets Based on User Input [WEB-910]
- fix: Clear query parameters between router calls [WEB-970]


## [3.45.3] - 2024-10-29
### Fixed
- image file is missed for financial asset type [WEB-943]


## [3.45.2] - 2024-10-28
### Fixed
- fix: tabs on depot page should use aliasName if available [WEB-912]
- fix: fin assets: clean up financial asset types  [WEB-943]
- fix: positions are not updated if positions are empty [WEB-946]
- fix: typo "Gründungskapital" [WEB-964]
- fix: transaction assign is broken for unit type PERSON [WEB-906]
- fix: Dashboard - Unit - Financial Assets: Lists wrong assets [WEB-962]
- fix: input fields that should not allow negative values allow negative values [WEB-932]
- fix: Dashboard - Tab order customization is buggy on production [WEB-945]


### Dependency updates
- update: npm packages [Dependency updates]

## [3.45.1] - 2024-10-17
### Fixed
- env file

## [3.45.0] - 2024-10-17
### Added
- feat: fin assets: new categories [WEB-727-m]
- feat: dashboard: customize order on general tab [WEB-642]
- feat: susa: display the BWA table [WEB-882]

### Fixed
- fix: Input Fields with € values should be formated as currencies [WEB-904]
- fix: Company sidesheet does not display market value [WEB-905]
- fix: use correct file name when downloading booking exports [WEB-916]

## [3.44.0] - 2024-10-03
### Dependency updates
- update: npm packages [deps-after-release-v3.42.0-dev]

### Added
- feat: feat: I can view securities/positions of a depot [WEB-652]
- feat: I can click on the depots listed in the dashboard widget and can see the positions [WEB-652]
- redesign: bank connections page [WEB-719]
- feat: tx assign: removal of VAT field in outgoing invoices [WEB-809]
- feat: workflow: Bring users to the document they just uploaded [WEB-881]

### Fixed
- fix: payments page broken due to missing partner data [WEB-762]
- fix: workflow: empty screen after the last document is finished [WEB-782]
- fix: matching: display of remaining amounts in partial payments [WEB-816]
- fix: booking review: incorrect paid status [WEB-767]
- fix: reporting page ui fixes [WEB-867]

## [3.43.4] - 2024-09-20
### Fixed
- fix: bank import redirect url issue [WEB-876]
- fix: workflow not showing edit forms on the right [WEB-877]
- fix: setup wizard shows permission check exception [WEB-878]
- fix: missing amounts for tx assign bookings in review [WEB-802]

## [3.43.3] - 2024-09-19
### Fixed
- fix: unit (Person) name not visible in config flow table for reports [WEB-862]
- fix: hide archived fin assets when creating reports [WEB-860]


## [3.43.2] - 2024-09-16
### Fixed
- fix: edit report returns invalid download url [WEB-857]
- fix: permission error on unit creation [WEB-856]
- revert: bank accounts should only be shown after SYNCED event [WEB-829]


## [3.43.1] - 2024-09-13
### Fixed
- fix: bank accounts should only be shown after SYNCED event [WEB-829]


## [3.43.0] - 2024-09-12
### Added
- feat: introduce report page and creation modal [WEB-839-new]


## [3.42.0] - 2024-08-15
### Added
- feat: bank: support importing additional accounts for existing banks [WEB-706]

### Fixed
- fix: workflow: filter retention after editing a record [WEB-789]
- fix: bank update: incorrect redirect URL handling based on API response [WEB-776]
- fix: wizard: issue with user rights (step 4) [WEB-783]
- fix: booking review: manual bookings can't be set to 'reviewed' [WEB-752]
- fix: matching: "Buchhaltung beginnen ab" filter not persisting after tx assign [WEB-714]


## [3.41.0] - 2024-07-29
### Dependency updates
- update: npm packages
- update: angular 18
- update: material 18

## [3.40.0] - 2024-07-29
### Added
- feat: show bank name in action item and update modal [WEB-702]

### Fixed
- fix: booking review: prevent the deletion or editing of matched PI's [WEB-722]
- fix: transaction assign: support RC VAT % for for companies/real estate [WEB-777]
- fix: booking review: edit form is hidden for manual bookings [WEB-631]
- fix: booking review: manual bookings are grouped in one checkbox [WEB-778]

## [3.39.0] - 2024-07-29g
### Fixed
- fix: switching years on the review sends an invalid graphql request [WEB-761]
- fix: payment page: pay button cannot be clicked after one of two selected payments has been deselected [WEB-753]
- fix: fin assets: decimal point interpreted as comma [WEB-59]
- fix: booking review: editing a scheduled payment with single payment [WEB-739]
- fix: booking review: prevent the deletion or editing of matched PI's [WEB-722]
- fix: editing JE in booking review leads to wrong date tabs [WEB-638]
- fix: workflow: empty page after completion the last document on 2nd page and afterwards [WEB-742]
- fix: matching: tx assign with RC bookings no longer selectable [WEB-751]

### Added 
- feat: dashboard: remove "überfällig" numbers [WEB-699]
- feat: dashboard: fin assets iteration [WEB-584] 

## [3.38.2] - 2024-07-11
### Fixed
- fix: bank wizard issues [WEB-595-fix]


## [3.38.1] - 2024-07-11
### Fixed
- fix: wizard: issue after importing banks [WEB-556]
- fix: open bank wizard instead of finapi [WEB-595]
- fix: bank update wizard/action item: failed update using wizard via action some time after login [WEB-485]


## [3.38.0] - 2024-07-10
### Fixed
- fix: booking review page graphql [WEB-623, WEB-665, WEB-558, WEB-581, WEB-673, WEB-638, WEB-661, WEB-697]
- fix: workflow: PI details are not displayed after update a PI or add another PI [WEB-704]
- fix: payment: PI persists on page after status is changed to paid [WEB-685]
- fix: can't create JE due to rounding error, bricks document [WEB-737]
- fix: refine and correct booked tax accounts in the workflow [WEB-721]
- fix: workflow should only show JE with source type UPV [WEB-690]
- fix: booking review: editing doesn't support reverse charge [WEB-641]

### Added
- feat: design: mouse cursor to pointer for clickable Icon Buttons [WEB-683]
- feat: Financial Assets - Yacht and Real Estate [WEB-734]
- feat: workflow: selecting USt% before booking account [WEB-577]
- feat: show account number in SuSa [WEB-720]
- feat: follow up: UI issues according to new material version [WEB-660, WEB-687]
- feat: feat: workflow: filter accounts by tax scenario [WEB-601]
- feat: fin assets: location and purchase date of FA [WEB-545]



## [3.37.1] - 2024-06-18
### Fixed
- fix: bank import failure not translated [WEB-696]


## [3.37.0] - 2024-06-07
### Added
- feat: users can enter negative marketValues when creating financial assets [WEB-680]

### Fixed
- fix: frontend calls wrong backend after login [WEB-643]
- fix: workflow: rename 'Kostenstelle' to 'Kostenstelle 2' [WEB-488]
- fix: matching: date tabs issue [WEB-617]
- fix: user rights: display of admin rights incorrect [WEB-580]
- fix: close icon on document preview not properly clickable [WEB-636]
- fix: workflow: 'paid' check box is disabled on document upload modal [WEB-629]
- fix: wizard: bank accounts are pre selected [WEB-500]
- fix: workflow: bank accounts not displayed in Vorerfassung selection [WEB-497]
- fix: workflow: cancel action on confirm-dialog doesn't work as expected [WEB-616]
- fix: typo on user page [WEB-626]
- fix: websockets pings are not working as expected [WEB-603]
- fix: workflow: extended view for contracts shows incorrect date [WEB-678]
- fix: the unit drop down on the user rights page is always empty [WEB-637]
- fix: user rights: perf issues when fetching all user rights [WEB-632]
- fix: wrong due amount for reverse charge documents [WEB-639]
- fix: matching: assign button issue on transaction filter [WEB-633]
- fix: granting admin permission to user sets wrong permissions to the user [WEB-621]

### Dependency updates
- update: npm packages


## [3.36.1] - 2024-05-02
### Fixed
- fix: regression issue for transactions page [WEB-628]


## [3.36.0] - 2024-04-30
### Added 
- tech: improve performance by using the graphql payment instance financial query [WEB-470]
- tech: improve wizard performance [WEB-498]
- feat: dashboard: fin asset: document button [WEB-551]
- feat: user rights: removal of transferring user rights from edit mode [WEB-566]
- feat: dashboard: document button for wealth widget [WEB-541]
- feat: user rights: as a user I can manage user admin rights [WEB-607]
- feat: user rights: invite user as admin [WEB-567]
- feat: add proper page titles instead of "Do24" [WEB-597]
- feat: fix UI issues according to new material version [WEB-543]

### Fixed
- fix: browser tab freezes [WEB-625]
- fix: performance: changing permissions (frontend) [WEB-475]
- fix: matching: "Buchhaltung beginnen ab" filter not persisting after refresh [WEB-628]
- fix: workflow: on document upload or infoUnit deletion the pageNumber in the URL isnt updated correctly [WEB-493]
- fix: setup wizard: adding/creating new users does not work [WEB-502]
- fix: Meine Aufgaben: links redirects to the same state workflow [WEB-25]

### Dependency updates
- update: npm packages


## [3.35.3] - 2024-04-24
### Dependency updates
- update: npm packages
### Fixed
- fix: can't review document [WEB-535]

## [3.35.2] - 2024-04-23
### Fixed
- fix: booking review broken: [WEB-618]

## [3.35.1] - 2024-04-16
### Fixed
- fix: cost center page [WEB-376]

## [3.35.0] - 2024-04-12
### Fixed
- UI fixes according to new material version
### added
- feat: documents: introduce category tabs [WEB-544]
- feat: booking review: split edit form for each scheduled payments [WEB-524]


## [3.34.0] - 2024-03-04
### Added
- feat: redesign & display financial assets on the cost centers page [WEB-376]
### Dependency updates
 - feat: update Angular 16 and material ui

## [3.33.1] - 2024-03-05
### Fixed
- fix: matching: sorting 'Betrag' on Belege side leads to an error [WEB-478]
- fix: documents: pagination issue [WEB-550]
- fix: use execution date instead of due date for scheduled payments on payments page [WEB-405]


## [3.33.0] - 2024-02-22
### Added
- feat: documents: introduce column and filter for financial assets [WEB-539]
- perf: implement pagination for archive page [WEB-258]
- feat: rename 'Archive' to 'Dokumente' [WEB-538]
- feat: import: enter and import Leistungszeitraum [WEB-517]

### Fixed
- fix: error after reviewing journal entry of transaction assign [WEB-530]
- fix:(WEB-346) manual booking: workflow document is displayed #1617 [WEB-346]


## [3.31.2] - 2024-02-12
### Fixed
- fix: frontend doesn't handle bulk delete payment instances results [WEB-481]
- fix: matching: PI table: partner and document number infos are missing [WEB-448]

## [3.32.1] - 2024-02-09
### Added
- fix: dashboard: wealth widget [WEB-491]

## [3.32.0] - 2024-02-09
### Added 
- feat: dashboard: wealth widget [WEB-491]
- feat: show "important document title" in archive page [WEB-505]
- tech: frontend sends expired JWT to the backend [WEB-521]

### Fixed
- fix: frontend doesn't handle bulk delete payment instances results [WEB-481]
- fix: white screen after login, needs page reload [WEB-361]
- fix: booking review: editing the VAT leads to logout [WEB-477]
- fix: important documents: disappears after refreshing page [WEB-415-1]
- fix: workflow: currency format in step 3 [WEB-504]
- fix: workflow: step 3 total amount summary does not count in scheduled PI amounts [WEB-490]
- fix: Booking-review: month tabs sorting issue [WEB-522]
- fix: replace remote CSS resources with local ones [WEB-397]


## [3.31.2] - 2024-01-23
### Fixed 
- fix: booking review: PI in scheduled payments are hidden [WEB-476]
- fix: workflow: after matching a scheduled payment position, the matched amount is added to the workflow document [WEB-441]

## [3.31.1] - 2024-01-16
### Fixed
- fix: dashboard: fin assets are not displayed correctly on the sub page [WEB-486]
- fix: Image cropper: conver transparent background in to white [WEB-450]
- fix: translation key for payment label [WEB-457]
- fix:  fix: prevent browsers from caching content indefinitely #1582  [WEB-361-white_screen_and_caching]
- fix: Removes SSL redirect service

## [3.31.0] - 2024-01-12
### Fixed
- fix: CORS error for graphql routes on dev/staging [WEB-474]
- fix: payment page: IBAN not displayed when editing it without refresh [WEB-467]
- fix: workflow: reverse charge calculation in background (logic) [WEB-466]
- fix: workflow: typing 'äöü' for Firmenname is not possible [WEB-399]
- fix: payment: status tag displays technical label [WEB-457]


### Added 
- feat: fin asset: as a user I would like to crop/adjust the profile picture [WEB-450]
- tech: remove account.regularPaymentInstanceId from InfoUnit object && fix Scheduled payments actions [WEB-471]

## [3.30.0] - 2024-01-11
### Added
- feat: addition of document subcategories [WEB-445]

### Fixed
- fix: remove button spinner for bank wizard [WEB-357]


## [3.29.0] - 2024-01-10
- feat: rename "Was haben Sie verdient?" widget [WEB-463]
- fix: translations of system messages, tooltips etc. [WEB-203]
- fix: booking review: editing VAT percentage and VAT return date for scheduled payment instances [WEB-455]
- fix: adding an iban on the payments page still shows an error [WEB-453]
- fix: action item: show the bank update wizard at the top [WEB-458]
- fix: transaction assign entry is displayed with creation date instead of payment date [WEB-412]


### Added
- feat: update translations [WEB-366]
- feat: use graphql for document counts on archive page [WEB-462]
- redesign: action items [WEB-357]
- feat: bank update wizard [WEB-356]
- feat: change widget title from "Vermögensstruktur" to "Bilanz" [WEB-461]


## [3.28.1] - 2023-12-26
### Fixed
- remove "GI" string from susa page

## [3.28.0] - 2023-12-21
### Added
- feat: add file name to documents table [WEB-394]
- feat: add partner IBAN info on payment page [WEB-386]
- feat: view JE for coming years on susa page [WEB-169]
- feat: wizard: filter users (selected on step4) on step 5 [WEB-393]
- feat: wizard: filter bank accounts (selected on step 3) on step 5 [WEB-392]

### Fixed
- fix: add abortRedirectUrl to finApi web forms [web-398]
- fix: non-owner users can import banks [WEB-388]
- fix: user doesn't get granted bank permissions in wizard [WEB-390]


## [3.27.1] - 2023-12-11
### Fixed
- fix: broken texts after release v3.27.0

## [3.27.0] - 2023-12-11
### Added
- feat: change the order of the nav items on the nav bar [WEB-383]
- feat: handle feedback about failed bank import (in wizard) [WEB-381]
- feat: show proper workspace names in the dropdown [WEB-367]
- feat: enable selection of UStVA year +2 years [WEB-143]

### Fixed
- fix: workflow page is white if it needs a long time to load [WEB-385]
- fix: broken UI elements on Matched page [WEB-374]
- fix: fix: workspace select dropdown shows invalid data [WEB-350]
- tech: remove infoUnits request from unit dashboard [WEB-384]
- fix: Buchhaltung beginnen ab filter lost after switching tabs on Matching page [WEB-380]


## [3.26.8] - 2023-11-24
### Fixed
- fix: responsiveness on financial assets (settings) page [WEB-119]
- fix: navigation can exceed window and hide overflow elements [WEB-365]
- feat: show due date instead of document date on matching page [WEB-373]
- Positionen can't be saved for document with autopopulated Konto [WEB-368]


## [3.26.7] - 2023-11-24
### Fixed
- fix: wizard: user drop without admin user issue [WEB-250]

## [3.26.6] - 2023-11-24
### Fixed
- fix: user select dropdown issue [WEB-250]


## [3.26.5] - 2023-11-23
### Fixed
- fix(QA Failed): Move all hardcoded texts in i18n [WEB-240]
- fix: booking review: can't review manual booking [WEB-333]
- fix: error message appears after updating manual booking entry [WEB-10]
- fix: manual booking server side pagination [WEB-341]
- fix: wizard: giving user permission to refObject [WEB-274]
- fix: wizard: giving user read permission for bank is not saved [WEB-343]
- fix: redesigned user page (and permissions): user dropdown update [WEB-250]
- fix: wizard: shows 'bank import successful' message even without importing a bank [WEB-335]
- fix: renew bank login action item only appears after page refresh [WEB-354]


## [3.26.4] - 2023-11-20
### Fixed
 - fix: hotfix manual booking modal

## [3.26.3] - 2023-11-16
### Fixed
- fix: workflow: incorrect button label for revenue contracts and outgoing invoices [WEB-7]
- fix: wizard doesn't consider 'inUse' flag when assigning bank accounts [WEB-3]
- fix: unit names are not enforced to be unique [WEB-248]
- fix: removed action items only disappear from the notification area after page refresh [WEB-330]
- fix: booking review: preview of document is not displayed [WEB-8]
- fix: workflow: saving position with empty brutto [WEB-190]
- fix: booking review: changes of USt year applies only after page refresh [WEB-34]
- fix: dashboard: incorrect tooltips on Vermögensstruktur widget [WEB-175]
- fix: scrollLazy load [WEB-317]
- feat: profile picture for financial assets [WEB-245]

### Added
- tech: Remove cache for every newly generated Angular build [WEB-349]

## [3.26.2] - 2023-11-09
### Fixed
- fix: broken string in language selection prevents translation to be shown [WEB-332]


## [3.26.1] - 2023-11-09
### Fixed
- fix:: download BIG files [DWA-1101]
- fix: user is not allowed to change the unit of a financial asset [WEB-329]

## [3.26.0] - 2023-11-08
### Added
- design: redesigned user page (and permissions) [DWA-879]
- feat: 'Sie' instead of 'Du' adressing in the app [DWA-1148]
- Move all hardcoded texts in i18n [DWA-1104]

### Fixed
- fix: RENEW_BANK_LOGIN action item redirect issue [DWA-1162]
- fix: workflow stepper issue for non admin user with limited permissions [DWA-1170]
- fix: misplaced title on Überweisungen button on Zahlen page [DWA-1161]

### Dependency updates
- update snyk


## [3.24.0] - 2023-10-27
### Fixed
- fix: fin asset: form file upload issues [DWA-1150]
### Added
- feat: Financial assets file upload [DWA-1074]

## [3.23.3] - 2023-10-26
### Fixed
- fix: booking review: manual booking can't be opened [DWA-1146]
- fix: manual booking: page load errors and issues with journal entries [DWA-1143]
- fix: manual booking: new created bookings are not saved [DWA-1095]
- tech: remove InfoUnit request from  booking review page [DWA-997]
- fix: booking review: CORS crash on refresh [DWA-1139]
- fix: manual booking: loading of bookings is slow [DWA-1094]
- fix: workflow: incorrect document count in Meine Aufgaben sidebar [DWA-1131]
- fix: wizard: user cannot proceed if he initially intends to add a new user but later decides not to [DWA-1137]
- fix: booking review: journal entry type is not showing [DWA-1140]
- fix: wizard: success message displayed without bank import [DWA-1138]
- fix: matching: negative amounts should be displayed as negative on 'Zugeordnete Umsätze' [DWA-973]

## [3.23.2] - 2023-10-06
### Fixed
- fix: permissions issue on user rights page [DWA-1103]
- fix: dashboard: user should remain on FA details after page refresh [DWA-1088]

## [3.23.1] - 2023-09-27
### Added
- fix: hotfix sent status during pagination

## [3.23.0] - 2023-09-22
### Added
- feat: implements pagination for booking review page [DWA-953]

## [3.22.0] - 2023-09-15
### Added
- feat: dashboard: i want a overview of all my financial assets of a unit [DWA-1077]

### Removed
- feat: remove permission by category [DWA-1085]

## [3.21.0] - 2023-09-14
### Added
- feat: dashboard: financial assets widget [DWA-1076]

### Fixed
- fix: workflow: deletion of multiple positions is impossible [DWA-1036]
- fix: financial assets: order of market and paid prices should be reversed [DWA-1082]

## [3.20.2] - 2023-09-08
### Fixed
- fix: change deploy.sh file location [release-v3.20.2]

## [3.20.1] - 2023-09-08
### Internal
- chore: deployment automation [release-v3.20.1]


## [3.20.0] - 2023-09-07

### Added
- feat: as a user, I want to archive financial assets [DWA-975]
- feat: archive tab for financial assets [DWA-1067]
- feat: entering the acquisition value in financial assets [DWA-1069]

### Fixed
- fix: PDF document preview not displayed in Chrome/Arc Browser [DWA-1066]
- fix: inconsistent action items between frontend and backend [DWA-984]
- fix: incorrect display and redirection of RENEW_BANK_LOGIN action item [DWA-986]
- fix: workflow: step 3 can't be saved when 'Erweitere Ansicht' is switched [DWA-1010]


## [3.19.1] - 2023-08-30
### Fixed
- fix: bank should automatically appear after import is done [DWA-582]
- fix: performance issue with scheduled payments [DWA-869]
- fix: editing of important documents [DWA-804]
- fix: wizard: admin user should not appear in user- and bank rights selection [DWA-910]
- fix: financial assets: categories UI improvements [DWA-1061]

## [3.19.0] - 2023-08-18
### Added
- feat: as a user, i want to upload documents for my financial assets [DWA-970]
- feat: introduce a page to manage my financial assets [DWA-968]

## [3.18.1] - 2023-08-17
### Fixed
- fix: workflow: 3rd step - second position has limited tax options [DWA-1035]

## [3.18.0] - 2023-07-23
### Added
- feat: pagination for matching  and zahlen pages [DWA-957, DWA-932]

### Refactor
- refactor: front end file structure || sonarCloud eslint bugs/warnings [offsite]

## [3.17.1] - 2023-07-13
### Fixed
- fix: an invalid or illegal string was specified error on stage [DWA-990]

## [3.17.0] - 2023-07-07
### Added
- feat: as a user, I want a single button that combines all my bank updates [DWA-960]
- feat: notify user of failed bank updates or imports [DWA-901-final]
- feat: use new endpoints for 'Meine Aufgaben' [DWA-928]

### Fixed
- fix: workflow: entering net not possible [DWA-909]
- fix: summary popup appears during workflow process [DWA-950]
- fix: wizard: unable to continue after step 5 when bank account rights are assigned [DWA-914]
- fix: calculation of VAT is wrong in workflow [DWA-906]
- fix: container should be displayed when there's no data for workflow page [DWA-958]

## [3.16.1] - 2023-06-30
### Added
- fix: workflow: position fix [DWA-955]

## [3.16.0] - 2023-06-27
### Added
- feat: new labels for category [DWA-952]

### Fixed
- fix: matching page data table fix [DWA-944]

## [3.15.0] - 2023-06-23
### Added
- fix: frontend spams backend with requests [DWA-815]
- feat: pagination info units [DWA-858]
- feat: as a user I can update all banks at once [DWA-888]

### Fixed
- fix: unable to create new manual booking entry [DWA-904]
- fix: wizard visible to non-admin user [DWA-913]
- fix: non admin users can't upload documents [DWA-926]

## [3.14.0] - 2023-06-09
### Fixed
- fix: matching with contracts [DWA-802]
- fix: matching: selection of documents are removed after switching the transaction page [DWA-841]
### Added
- feat: I want to be able to delete the input of a position when it hasn't been saved yet [DWA-842]

## [3.13.0] - 2023-06-05
### Added
- feat: wizard component [DWA-854]

## [3.12.0] - 2023-06-01
### Added
- feat: workflow/booking review: editing the amounts in modal [DWA-763]
- feat: site logo should be clickable [DWA-615]
- feat: as a user, I want the cards and orgchart elements to be clickable [DWA-850]

## [3.11.1] - 2023-05-23
### Fixed
- fix: login page is not loading (hot fix) [DWA-781]

## [3.11.0] - 2023-05-22
### Added
- feat: move Bankverbindung/Kassenbücher to navigation item Finanzen [DWA-816]

### Fixed
- fix: user rights: +Nutzer dropdown [DWA-611]
- fix: workflow: display error of preliminary VAT return dates for scheduled payment instances [DWA-612]
- fix: login page is not loading [DWA-781]

## [3.10.0] - 2023-05-11
### Added
- feat: remove the second line of area A for scheduled payments [DWA-512]
- feat: introduce redesigned tooltips [DWA-807]
- feat: filter bank account type in workflow [DWA-814]

### Fixed
- fix: payment page: date format [DWA-819]
- fix: change icons [DWA-555] [DWA-825]
- fix: user should be able to create a user name with äöüß [DWA-811]

## [3.9.1] - 2023-05-07
### Fixed
- fix: dashboard graph

## [3.9.0] - 2023-05-05
### Added
- feat: show alias name in bank account overview widget [DWA-681]

### Fixed
- fix: borders of Bankumsätze are invisible [DWA-752]
- fix: booking review page: translate labels into german [DWA-665]
- fix: payments page: missing tooltip for payments marked as "in bearbeitung" [DWA-797]

## [3.8.0] - 2023-05-02
### Added
- feat: change navigation header of do24 app [DWA-710]

### Fixed
- fix: payments with öäü in the name of a contract partner are not possible [DWA-758]
- fix: transactions are not displayed [DWA-786]
- fix: matching: unit should be selected as default [DWA-762]
- fix: booking review edit form make more stable [DWA-782]
- fix: display and order of date on Zahlen page [DWA-714]
- fix: click outside Bankumsätze table makes table refresh [DWA-753]
- fix: switching workspaces can cause info units to not be pre-selected [DWA-754]
- fix: booking review: change of the amount is updated only after refreshing [DWA-770]
- fix: UI: workflow: horizontally align partner name with partner title in summary info [DWA-766]

## [3.7.2] - 2023-04-24
### Fixed
- fix: matching tab counter shows incorrect value when user is on another tab [DWA-733]
- fix: workflow: 4th step is empty after re-saving 3rd step [DWA-777]
- fix matching table: UI improvement for too long words [DWA-772]
- tech: make currency of journal entry mandatory [DWA-779]
- fix: not matched table negative mount color minus symbol [DWA-771]
- fix: ask for confirmation in step 1 with unsaved changes [DWA-699]


## [3.7.1] - 2023-04-14
### Fixed
- fix: edit mode on booking review looks broken after deletion of JE [DWA-734]
- fix: Booking review edit: after delete all positions you can't add new one [DWA-776]
- fix: booking review edit modal:  matching journalEntries remove from form [DWA-736]
- fix: matching: table UI improvements [DWA-706]


## [3.7.0] - 2023-04-07
### Added
- feat: update due amount of partially matched payment instances [DWA-718]
- feat: transaction payment info tables upgrade [DWA-715 DWA-716]
- feat: remove vat dropdown for person [DWA-713]

### Fixed
- fix: remove scroll on the Dashboard unit view for Lieferanten [DWA-737]
- fix: update Vorsteuer value with ref object and invoice type [DWA-746]
- fix: only include UPV bookings in summary of document [DWA-702]

## [3.6.11] - 2023-03-31

### Fixed
- fix: categories tab becomes empty after uploading new document [DWA-707]
- fix: booking review: position disappears when pressing enter when editing [DWA-745]
- fix: booking review: document should be editable until it is marked as paid [DWA-747]
- fix: empty page after a document was finalised on the workflow page [DWA-705]
- fix: error message appears when user click on Booking Review icon on Transactions page [DWA-708]

## [3.6.10] - 2023-03-24
### Fixed
- fix: booking review: tx assign cannot be edited and set to reviewed [DWA-684]
- fix: booking review: there should be the information of a PI and a matching JE but it's missing [DWA-723]
- fix: required fields should be highlighted on booking review modal [DWA-735]
- fix: chart X axis [DWA-675]
- fix: bank filter on matching page does not filter existing matchings [DWA-719]
- fix: matching: table shows only one of two transactions [DWA-729]
- fix: betrag amount on matching page [DWA-744]

## [3.6.9] - 2023-03-17
### Fixed
- fix: booking review: list tables starting with oldest date [DWA-586]
- fix: loader on Booking Review [DWA-709]
- fix: belege table header sticky [DWA-687]
- fix: remove refObject from transaction table [DWA-711]
- fix: partially matched [DWA-722]



## [3.6.8] - 2023-03-14

### Fixed
- fix: OCR workflow [DWA-614]
- fix matching open amount [DWA-721]

## [3.6.7] - 2023-03-10
### Added
- feat: update labels on booking review page [DWA-650]
- feat: filters for transactionAssign table [DWA-695]
- feat: update journal entry removing flow in booking review page [DWA-574]


### Fixed
- fix: matching page tables design improve [DWA-653]
- fix: change font for filter dropdown [DWA-651]

## [3.6.6] - 2023-03-05

### Added
- feat: add bank accounts filter to the matched table [DWA-696]
- feat: update datev fields for info units/journal entries [DWA-650]

### Fixed
- fix: open info Unit after upload / auto scroll  [DWA-627]
- fix: transaction delete/table border / fix currency format[DWA-653]
- fix: matching button style [DWA-691]
- 
## [3.6.5] - 2023-02-24
### Added
- feat: add bank accounts filter to the matching page [DWA-651]

### Fixed
- fix: Partner IBAN save without space [DWA-625]
- fix: Zahlen page Styles [DWA-630]
- fix: matchin page styles [DWA-652]
- fix: Month Tab UI  [DWA-654]
- fix: style outline select bottom padding [DWA-651]
- fix: booking review: modals not working in Safari [DWA-683]


## [3.6.4] - 2023-02-14
### Added

### Fixed
- Fix: Workflow: Inaccurate validation of a Konto field [DWA-637-workflow-konto-field-validation]
- Fix: booking review modal: editing mode: calculation component is not sticky [DWA-647-booking-calculation-sticky-issue]
- Fixed: top charts widget [DWA-562]


## [3.6.3] - 2023-02-14
### Added
- Feat: Overdue amounts for sidebar block 2 [DWA-565-overdue-amounts]
- Feat: matching page tabs, month filters [DWA-653-transaction-table]
- Feat: show/hide functionality of widgets [DWA-640-show-hide-functionality-of-widgets]
- Feat: top charts widget  [DWA-562-top-charts-widget]
- Feat: balance widget  [DWA-538-balance-widget]
- Feat: what did I earn?  widget [DWA-542-what-did-I-earn-widget]
- Feat: assets structure widget [DWA-543-assets-structure-widget]


### Fixed
- fix: ref object client number validation [DWA-360-ref-numver-fix]
- Style: sidebar height and shadow updates [DWA-564-sidebar-updates]
- Fix: Update partners widget sorting logic [DWA-539-DWA-540-update-partners-widget-sorting]
- Fix: Zahlen disabled cancel/paid action [DWA-630-payment-status]
- fix: workflow: empty workflow, as the user can click on "weiter" without filing required fields [DWA-637-DWA-629-worklow-buttons]
- fix: workflow: save button clickable although nothing was changed [DWA-637-DWA-629-worklow-buttons]
- fix: after logout by timeout user can see some page before logout actually happens [DWA-424-session-end-logic-update]
- fix: weird workflow step numbering [DWA-635-stepper-component-numbering]
- fix: dashboard styles org chart [DWA-563-fix-org-chart]
- Fix: matching page data on sidebar. Widgets margin-bottoms [DWA-670-mathing-page-data-on-sidebar]
- Fix: Sidebar block 1 navlink routerlink value updates [DWA-670-sidebar-block-1-navlink]
- Fix: Dashboard visual updates [DWA-564-dashboard-visual-updates]
- Fix: Dashboard visual updates vol.2 [DWA-564-dashboard-visual-updates]

## [3.6.2] - 2023-01-27
### Added
- feat: skeleton for dashboard frame [DWA-558-dashboard-skeleton]
- feat: feat: sidebar: block 1: Meine Aufgaben [DWA-564-dashboard-sidebar-block-1]
- organization chart [DWA-563-organization-chart]
- feat: sidebar: block 2: Offene Rechungen & Bankkontenübersicht [DWA-565-dashboard-sidebar-block-2]
- feat: creditors widget [DWA-539-DWA-540-create-partners-widget]
- feat: debitors widget [DWA-539-DWA-540-create-partners-widget]
- feat: bank widget  [DWA-541-bank-widget)]
- feat: user can select vat applicability on transaction assign [DWA-530-vat-dropdown-on-transaction-assign]
- feat: InfoUnit modal on matching page [DWA-554-transaction-doc-info]
- feat: balance widget [DWA-538-balance-widget]
- feat: top chart widget [DWA-562-top-chart]
- feat: unit tab [DWA-559-unit-tab]
- feat: assets structure widget design [DWA-543-assets-structure-widget]
- what did I earn? widget design [DWA-542-what-did-I-earn-widget]
### Removed
- Zahlugen page deleted [DWA-365-zahlungen-page]

### Fixed
- workflow: credit debit sum up [DWA-532-cred-deb-sum]
- fix: workflow: preview of previous info unit opens after upload another file [DWA-510-update-info-unit-selection]
- fix: document upload button [DWA-418-upload-button-styles]
- fix: old "edit" icon design [DWA-419-edit-button]
- fix: show bank import notification [DWA-363-bank-import-notification]
- UStVA Monat should be equal to Bis [DWA-501-bis-field]
- zahlen page get payments with statuses [DWA-333-get-all-status]
- refObject ClientNumber validation [DWA-361-validation-input-numbers]
- feat: sidebar: block 1: Meine Aufgaben. Fix clickable area radius [DWA-564-sidebar-block-1-clickable-area]
- fix: workflow: changing the data in the "Ust-Bet*" field for RC, IG Erw [DWA-566-ust-bet-disable-state-update] 
- fix: matching does not work [DWA-569-matching-doesnt-work]
- Fix: Style: Update font family for new widgets [DWA-539-DWA-540-DWA-541-update-font-for-widgets]
- fix: workflow: error message blocking workflow process [DWA-601-workflow-loader-issue-on-error]
- fix: workflow: TaskStatusArray issue [DWA-510-fix-taskstatusarray-issue]
- fix: Style: Update gutters for new widgets [DWA-539-DWA-540-DWA-541-update-gutters-for-widgets]
- fix: Style: General style fixes for new dashboard components [new-dashboard-widget-general-fixes]
- fix: workflow wum up [DWA-609-workflow]
- fix: dashboard layout responseive [DWA-646-chart-responsive]

### Changed
- replace icon button with button with label on booking review modal [DWA-471-booking-review-modal-icons]

## [3.6.1] - 2022-12-15

### Added
- new delete api for scheduled payments [DWA-523-2-delete-all-scheduled]

### Fixed
- fix: recurring info unit can't be created if From To dates aren't set [DWA-521-add-validation-of-info-unit]
- fix: displayed status not reflecting document status[DWA-522-stepper-component-issue]
- fix: matching page info unit amount > transactionAmount [DWA-416-reduce-dropdown]
- fix: date format, workflow scheduled payment [DWA-520-date-format)]
- fix: show bank import notification [DWA-363-bank-import-success-message]
- fix: displayed status not reflecting document status[DWA-522-button-disabled-status-update]
- fix: file name and format are broken on Booking page modal pop up [DWA-495-booking-page-modal-filename]
- fix: workflow: changing the data in the "Ust-Bet*" field should be possible for every selection except for 0% [DWA-483-update-ust-bet-logic]
- fix: transaction table header [DWA-312-transaction-table-header)]
- fix booking review: UST% value displays broken on modal pop up [DWA-529-ust-value-displays-broken]
- fix: click on filter option on Booking Review page is not visibl[DWA-442-filter-option-on-booking-review]
- fix: booking review incorrect Leistungsdatum date format [DWA-481-incorrect-leistungsdatum-date-format]
- fix change table content instead of journal entries we display payment instances [DWA-502-journal-entries-instead-of-payment-instances]
- fix: info unit has 12 scheduled payment instances but in the modal there are only shown 2 of them [DWA-507-scheduled-payment-instances-modal]
- fix: journal entries aren't displayed in Dokumente page [DWA-436-journal-entries-display]
- fix: scheduled payment instance with preliminary VAT return date november 2022 is displayed in the month tab of december 2022 [DWA-506-sort-by-date-types]

### Changed
- replace the calculation component for editing payment instances in the booking review [DWA-472-calculation-component]

## [3.5.11] - 2022-11-22

### Fixed
- Merge button disable logic [DWA-417-matching-page-fix]
- change infoUnit status on delete/create scheduled payments [DWA-347-status-ondelete]
- fix: workflow: brutto calculated wrong with RC, IG Erw [DWA-514-workflow-brutto-issue]
- netAmount for Booking review Model Journal Entry [DWA_466_netto_for_JE_modal)]
- fix: workflow: brutto calculated wrong with RC, IG Erw reopened [DWA-514-workflow-brutto-issue]
- fix: calculation of brutto are incorrect when editing info unit [DWA-514-workflow-brutto-issue]
- fix Zahlen page, sidebar, checkboxes, onPay click [DWA-494-zahlen-page-2]

### Added
- payment status labels on Zahlen page [DWA-527-zahlen-status-label]

## [3.5.10] - 2022-11-10

### fixed
- fixed calculation netto amount calculator [DWA-423-neto-calculator]
- workflow: approved documents are listed when loading the page, then disappear after a second [DWA-488]
- UStVA field apparently not enforced to be mandatory [DWA-358]
- workflow/booking review: when "USt%" is selected, the amount of "USt-Bet" does not change [DWA-422]
- fixed date components [DWA-497-datefield-ui]
### Changed
- refactoring stepper component [DWA-356-357-stepper-component]

### Removed
- remove USD currency from manual / booking review [DWA-473]

### Internal 
- add resource limits [DEVOPS-20]
- resolve all peer dependencies


### Dependency updates 

- upgraded `@storybook/builder-webpack5` to `6.5.13`
- upgraded `@angular/animations` to `14.2.10`
- upgraded `@angular/cdk` to `14.2.7`
- upgraded `@angular/common` to `14.2.10`
- upgraded `@angular/compiler` to `14.2.10`
- upgraded `@angular/core` to `14.2.10`
- upgraded `@angular/forms` to `14.2.10`
- upgraded `@angular/material` to `14.2.7`
- upgraded `@angular/material-moment-adapter` to `14.2.7`
- upgraded `@angular/platform-browser` to `14.2.10`
- upgraded `@angular/platform-browser-dynamic` to `14.2.10`
- upgraded `@angular/router` to `14.2.10`
- upgraded `@angular-devkit/build-angular` to `14.2.9`
- upgraded `@angular/cli` to `14.2.9`
- upgraded `@angular/compiler-cli` to `14.2.10`
- upgraded `@angular/elements` to `14.2.10`
- upgraded `@angular/language-service` to `14.2.10`
- upgraded `@opentelemetry/instrumentation-fetch` to `0.34.0`

- ## [3.5.9] - 2022-11-09

### Fixed
- no ability to create manual booking entity [DO24-246]


## [3.5.8] - 2022-11-08

### Internal
- fix entrypoint [DEVOPS-41]

## [3.5.7] - 2022-11-08

### Changed
- make improvements to “USt%”, “UStVA Monat” fields [DWA-458]
- paddings and styling improvements in the modal [DWA-459]
- editing booking information improvements [DWA-464]
- change order of fields: “Buchungstext 1” comes before “Buchungstext 2” booking review [DWA-457]
- width of table with journal entry information (grey container) is not responsive [DWA-460]
- tabs booking review element is to big/not responsive in its width [DWA-461]
- the status tag in header improvements booking review [DWA-462]
- editing booking information improvements [DWA-467]
- addings and styling improvements in the modal booking review [DWA-469]
- wrong data information in the table modal booking review [DWA-474]
- booking review table, outgoing invoice or contract (outgoing) a payment instance (regular or scheduled) can have only one booking account number [DWA-475]
- booking review table, checkbox clickable area increase [DWA-464]
- booking review table, alternate coloring design [DWA-464]
- booking review table, JE with same payment instance have the same style [DWA-464]
- booking review table, new columns "“USt%” && “UStVA-Datum” [DWA-464]
- booking review table, fix KONTO && GEGEKONTO values [DWA-464]

### Fixed 
- no ability to create manual booking entity [DWA-479]
- weiter button disabled logic fix [DWA-476]


 ## [3.5.6] - 2022-10-25

### Added
- journalExport [tax_vat_scenarios]
- add QUOTA on booking review [tax_vat_scenarios]
- add alternating table design: alternating coloring of rows booking review table [DWA-276]
- add checkbox in table header to enable checking all checkboxes at once booking review table [DWA-276]
- add table pagination booking review table  [DWA-276]
- tooltips for booking table items  [DWA-276]
- display the percentage(s) of the “USt%” booking review modal [DWA-276]

### Changed
- refactor business logic functions for JE [tax_vat_scenarios]
- update filter choice chips with hover state booking review [DWA-276]
- set filter to preliminary VAT return date by default booking review page [DWA-276]
- translate dropdown menu into german booking review page [DWA-276]
- properly ordered JE by the date booking review table [DWA-276]

### Removed
- delete the attatchement as category/column booking review table []
- delete “action” as category/column []

### Fixed 
-  pre filling fields on workflow page [DWA-432]
-  scheduled payment instances dates [DWA-383]

 ## [3.5.5] - 2022-10-10

### Changed
- workflow UI improvements [DWA-367]
- booking review UI improvements [DWA-276]
- hide approved documents on UPV [DWA-355]

## Internal
- split up API service [DWA-351]

## [3.4.5] - 2022-08-09

### Added
- close popup after files upload [DWA-309]
- cost center notification on success [DWA-323]
- close pop up after create [DWA-323]
- apply a tax quota to a journal entry [DWA-284]
- internalTaxID for UST [DWA-329]
- booking review reverse charge taxation [DWA-161]
- finis important documents on workflow page [DWA-16]

### Removed
- manual booking journal entries multiple positions [DWA-302]

### Changed
- redesign of the booking review page [DWA-276]
- dashboard widget only shows unpaid amounts [DWA-38]

### Fixed 
- save button close Create new Cashbook pop up [DWA-324]
- drag'n'drop upload on Workflow page [DWA-336]

### Dependency updates
- added `d3-scale` v `4.0.2`
- upgraded `@angular/language-service` to `14.2.0`
- upgraded `@ngrx` to `14.0.2`
- upgraded `@ngrx/schematics"` to `14.3.0`
- upgraded `@angular/cli` to `14.2.1`
- upgraded `@types/node` to `18.7.14`
- upgraded `@swimlane/ngx-graph` to `8.0.1`
- upgraded `luxon` to `3.0.1`
- upgraded `@types/luxon` to `3.0.1`
- upgraded `rxjs` to `7.5.6`
- upgraded `@storybook` to `6.5.9`
- upgraded `uuid` to `3.4`
- upgraded `zone.js` to `0.11.8`
- upgraded `@angular-eslint` to `14.0.2`
- upgraded `@angular/cdk, @angular/material, @angular/material-moment-adapter` to `14.2.0"`
- upgraded `@ngneat/until-destroy` to `9.2.1`
- upgraded `@angular/animations, @angular/common, @angular/compiler, @angular/core, @angular/forms, @angular/platform-browser, @angular/platform-browser-dynamic, @angular/router` to `14.2.0`
- upgraded `jest` to `28.1.6`
- upgraded `jest-environment-jsdom` to `29.0.1`
- upgraded `jest-marbles` to `3.0.3`
- upgraded `jest-preset-angular` to `12.2.0`
- upgraded `lint-staged` to `13.0.3`
- upgraded `ng-packagr` to `14.0.3`
- upgraded `ts-node` to `10.9.1`
- upgraded `typescript` to `4.7.4`
- upgraded `@typescript-eslint/eslint-plugin` to `5.35.1`
- upgraded `@jufab/opentelemetry-angular-interceptor` to `1.1.0-2`
- upgraded `@storybook/manager-webpack5` to `6.5.10`
- upgraded `rrule ` to `2.7.1`
- upgraded `ngx-image-compress` to `13.1.13`
- upgraded `@swimlane/ngx-graph` to `8.0.2`
- upgraded `tslib` to `2.4.0`
- upgraded `@ngrx/effects, @ngrx/entity, @ngrx/store, store-devtools` to `14.3.0`
- upgraded `@opentelemetry/instrumentation-fetch, @opentelemetry/exporter-trace-otlp-http, @opentelemetry/instrumentation, @opentelemetry/instrumentation-xml-http-request` to `0.32.0`
- upgraded `@opentelemetry/sdk-trace-base` to `1.6.0`
- upgraded `@opentelemetry/api` to `1.1.0`
- upgraded `@opentelemetry/context-zone-peer-dep, core, exporter-zipkin, propagator-b3, propagator-jaeger,sdk-trace-web, semantic-conventions, resources` to `1.6.0`
- upgraded `@opentelemetry/exporter-trace-otlp-http` to `1.1.0`
- upgraded `@typescript-eslint/eslint-plugin` to `5.36.0`
- upgraded `ngx-drag-drop` to `14.0.0`
- upgraded `angular-resizable-element` to `6.0.0`
- upgraded `mobile-drag-drop` to `3.0.0-beta.0`
- upgraded `@storybook/addon-links` to `^6.5.10`
- upgraded `@babel/core` to `^7.18.13`
- upgraded `@ngneat/spectator` to `^11.1.3`
- upgraded `webpack-bundle-analyzer` to `^4.6.1`

## [3.4.4] - 2022-07-15

### Fixed
- updating a bank connection [DWA-288]
- ongoing bank import notification [DWA-287]
- payment process [DWA-294]


## [3.4.3] - 2022-07-9
### Fixed
- updating a bank connection
- bank import notification

## [3.3.3] - 2022-07-6

### Added
- cancel payment status
- change payment status to paid
- change payment status to not paid

### Fixed
- bank import redirection

## [3.2.3] - 2022-06-29
### Changed
- finApi bank import

## [3.1.3] - 2022-06-24

### Fixed
- workflow Detailerfassung
- workflow partner
- matching view matchings tables

## [3.0.3] - 2022-06-15
### Changed
- release yml

## [3.0.0] - 2022-06-15

### Added
- payment instances

### Fixed
- booking review page

## [2.5.1] - 2022-05-25

### Fixed
- finApi callback url base path

## [2.5.0] - 2022-03-30

### Changed
- finApi bank import

## [2.4.3] - 2022-03-30

### Dependency updates
- upgraded `node-forge` to `1.3.1`

## [2.4.2] - 2022-03-30

### Added
- redesigned workflow
- redesigned modals
- refObject to transaction grid
- confirmation dialog before logging out
- tooltip to JE when tax type is RC
- introduced redesigned document summary
- redesigned transaction assign modal
- redesigned the 'workspaces' page
- new icons set
- avatar component
- sort bank transactions by most recent

### Changed
- prefill UStVa based on service date
- don't log out a user on 401 error
- caret and dropdown styles to form selects
- prevent admin permission removal if it's the only user with admin
- redesigned workflow modals

### Fixed
- second partial matching
- length restrictions for mandator/alias numbers for refObjects

## [2.4.1] - 2022-02-16

### Added
- refObject column to the 'transactions' grid

### Fixed
- the 'ust betrag' is not calculated when entering the 'brutto' amount on the 'workflow' page
- filtering transactions hides all transactions
- issue when the transactions of a different refObject are shown on the 'matchings' page

## [2.4.0] - 2022-02-07

### Added
- only show UPV accounts for the transaction assign
- stepper component

### Dependency updates
- upgraded `@angular/language-service` to `~13.2.0`
- upgraded `@storybook/angular` to `^6.4.17`
- upgraded `eslint` to `^8.8.0`
- upgraded `lint-staged` to `^12.3.3`
- upgraded `@angular/cli` to `~13.2.1`
- upgraded `@storybook/addon-essentials` to `^6.4.17`
- upgraded `@storybook/addon-links` to `^6.4.18`
- upgraded `jest-preset-angular` to `^11.1.0`
- upgraded `nginx` in the `Dockerfile` to `1.21.6-alpine`
- upgraded `jwalton/gh-ecr-login` for gitHub actions to `v2`
- upgraded `@angular-builders/custom-webpack` to `^13.1.0`
- upgraded `@typescript-eslint/parser` to `^5.10.2`
- upgraded `ng-packagr` to `^13.2.1`
- upgraded `typescript` to `~4.5.5`
- updated `glob-parent` to `5.1.2` by `npm-force-resolutions`
- updated `ssri` to `6.0.2` by `npm-force-resolutions`
- updated `ansi-regex` to `5.0.1` by `npm-force-resolutions`
- updated `browserslist` to `>=4.16.5` by `npm-force-resolutions`
- updated `postcss` to `>=8.2.13` by `npm-force-resolutions`

### Changed
- redesigned form selects
- amounts for matching 

## [2.3.0] - 2022-01-28

### Added
- upload state for documents
- introduced navigation bar for mobile
- possibility to approve scheduled payments
- implemented files cropping on upload

### Internal
- updated some dependencies
- added 'NPM Force Resolutions' to fix security vulnerabilities
- use Angular Material’s chips module instead of the "ngx-chips" library which is unmaintained now

### Changed
- replaced Digital Office favicon
- redesigned form input fields
- renamed 'Banks accounts payments' page title

### Removed
- telephone number validation

### Fixed
- bank cards 'disposition' title color
- a 'green' button jumping on hover
- navigation highlighting for dropdowns in menu

## [2.2.1] - 2022-01-10

### Fixed
- no ability to save new 'Ref Object'

## [2.2.0] - 2022-01-07

### Added
- a user can select what they want to pay per information unit
- server side sorting for transactions 

### Changed
- limit and status transactions filtering

### Fixed
- payment disappears only after page refresh on the 'Zahlen' page

### Removed
- the 'Zahlungen Vorschau' widget

## [2.1.0] - 2021-12-27

### Added
- implemented possibility to limit transactions
- the admin role has all info unit permissions
- side sheet

### Fixed
- document preview section is too small
- payment list page is broken

### Changed
- partial matching is not updated via put but recreated

## [2.0.2] - 2021-12-09

### Fixed
- url to main.js in the docker file 

## [2.0.1] - 2021-12-09

### Fixed
- webpack config url

## [2.0.0] - 2021-12-08

### Changed
- updated to Angular version 13
- updated to Angular Material version 13
- updated some dependencies (ESLint, Jest, NgRx, Storybook, etc.)

### Fixed
- ESLint errors
- tests errors

### Removed
- Webpack 'ignore plugin' to avoid build errors

## [1.1.0] - 2021-12-03

### Added
- allowed payment for bank account with overdraft and negative balance
- a user can add more than one position that is scheduled
- implemented tracing
- applied tax quotas are displayed in the UPV and accounting pages
- introduced 'side sheet' component

### Fixed
- table filtration for 'To Date' field when entering value via keyboard
- documents list on matching should have proper number format for monetary amount
- can't add users anymore

### Changed
- bank panel condition for the 'bank' panel displaying

### Removed
- infoUnits pay permission

## [1.0.1] - 2021-11-19

### Fixed
- the 'match' link doesn't work properly in the 'task manager' widget

### Changed
- updated ESLint's dependencies and the 'angular-oauth2-oidc' dependency

## [1.0.0] - 2021-11-19

### Added
- possibility to select the 'keine' option for taxes
- moved 'Kassenbücher anlegen' to 'Einstellungen' and renamed it to 'Kassenbücher' (cash books)
- added bank account as a (filterable) column to the transactions table on the matching page
- displayed regular journal entries even when editing the scheduled payments
- provided localized date format (not only 'de' format)
- added USt and Ust amount to summaries (on ‘documents’ and UPV pages)
- the scheduled payment component does not ask for confirmation before abandoning unsaved changes
- initialised components library
- initialised storybook for components
- introduced redesigned navigation header
- introduced new font
- provided custom overdraft limit for bank accounts
- introduced redesigned buttons
- introduced redesigned checkboxes
- provided deleting multiple/all scheduled payments
- displayed 'pay' and 'match' as categories in the task manager widget
- taxes are correctly booked depending on category/refObject type
- toggle for admin role

### Fixed
- navigation highlights not properly working
- transaction assigns can be created with a booking account from a different refObject
- some dependency vulnerabilities
- can’t update execution date for scheduled payment
- no transactions after bank account assigning
- when delete all infoUnits via multiple deleting we get 404 for comments request
- ‘Rechnungsdatum’ ordering doesn't work
- ‘Kontenname’ does not display on Transactions and Matchings tables
- 'Konto' not displayed on Matching Page Transaction Assigns table
- info units not selecting on ‘UPV’ page if route params with non-existing id
- the 'Booking accounts' options list has wrong height

### Changed
- booking note fields moved from the `JournalEntryPosition` to the `JournalEntry`
- refactored getting Journal Entry on the ‘transaction assign’ dialog (removed `GET` transaction assigns request, because transactions have ‘transactionAssign’ property in the newest backend release)
- transaction assign creating and removed 'refObject' select from dialog
- updated some frontend dependencies

## v0.13.0
- feat: improved UPV handling of taxation
- feat: let user view transaction assign
- feat: add global refObject selection to the matching page
- feat: pre-fill dueDate with documentDate when the documentDate
- feat: let users add the brutto amount for an invoice
- fix: transaction assign dialogue sometimes doesn’t display the selected booking account correctly
- fix: REFOBJECT_ADMIN can’t upload documents without info unit permissions
- fix: currency displaying
- fix: can save wrong refObject’s specific booking account
- fix: UPV shows enterprise booking accounts for real estate refObjects
- fix: can't update information units
- fix: booking account name and number for JEs
- fix: unsaved changes dialogue
- fix: bank assigning notification
- fix: "eigene" USt selection is not displayed as selected after saving

## v0.12.0
- feat: provided source field on file upload 
- feat: generated openAPI models, accounts amounts requests and models
- feat: added changes to matching functionality
- feat: disable button when booking is not approved and fixed creator name
- feat: display infoUnits and transactions in the 'details' column
- feat: added transaction assigns
- feat: improved naming of amounts in journal entry lists
- fix: sometimes the payment account is not shown 
- fix: contract runtime year is of invalid range
- fix: can't save infoUnit after refObject type change
- fix: console error on the UPV page
- fix: 400 error for cost centers when refObject changing and save 
- fix: 'USt%' fields are enabled when the 'Detailerfassung' is disabled 
- fix: the uuid request error when navigate to the 'pay-info-unit' page 
- fix: wrong page redirect after logout and login
- fix: select user permissions
- fix: clear payment account when changing refObject on the UPV page
- fix: UPV Payment account is not displayed
- fix: can't update information units
- refactor: refObject selection and fixed types
- refactor: added “noImplicitAny” rule to the ESLint

## v0.11.0
- feat: upgrade package.json dependencies to the latest versions
- feat: pre-fill due date with invoice date after input/ocr in the workflow
- refactor: invite user with providing user rights with one request

## v0.10.0
- feat: disable possibility to review and export imported JE on the 'booking review' page and filter imported JE on the 'export' page
- feat: 'Lieferanten/Debitor' widgets improvements
- feat: introduce year switcher for the ‘journal entries export’ page
- feat: when removing a widget from the dashboard we need to show the "add widget button" besides the save buttonfix: column width for tables on the 'BuHa Review' page
- feat: improved some names regarding amounts
- feat: change api endpoints according to the backend changes (hierarchical refObject api endpoints for the datev import)
- refactor: replaced existing interfaces/types to interfaces/types which were generated from OpenApi schema, removed unused files and refactored some components/models importing
- fix: call 'get refObjects' request for every 'refobjects' page navigation
- fix: the 'Manage differences' dialog doesn't close when clicking the 'save' button
- fix: infoUnit which is marked as paid can't be approved
- fix: console errors when saving infoUnits with 'important document' category
- fix: added checking for unique email on user creation/editing
- fix: performance issues on pages where displays booking accounts list
- fix: when you click save on the tenant selection view you should be redirected to the dashboard
- fix: 400 error when upload file with paid or bank account


## v0.9.6
- feat: implemented 'cost centers 2' table on the ‘import datev’ page
- feat: added possibility to download container on the ‘import datev’ page
- feat: provide email and phone validations for partner's form
- fix: saved partners fields displayed only after page reloading on the UPV page
- fix: console error 'ExpressionChangedAfterItHasBeenCheckedError: Expression has changed after it was checked' on the UPV page
- fix: when made fast switching between infoUnits partner value constantly and infinitely changing
- fix: the 'Detailerfassung' panel is visible when infoUnit status = 50
- fix: the 'Weiter' button is enabled in the 'Detailerfassung' when 'dueDate' field is empty
- fix: cost centers don't change when changing refObject in the 'Vorerfassung' panel
- fix: exported journal entries table displaying on the ‘export journal entries’ page
- fix: console error on the 'Export Journal Entries' page
- fix: column width for tables on the 'BuHa Review' page
- fix: refObject creation broken

## v0.9.5
- feat: implemented api for datev import
- feat: users can change multiple bank accounts and save them with one click
- feat: display only available transactions for matching on the 'matching' page
- feat: hide 'transactions' widget
- feat: remove 'Übersicht' widget completely
- refactor: DetailsRegistrationDates component at UPV should use form change detector base class to incapsulate form processing
- refactor: get rid of type 'any' in all project
- refactor: decrease count of sonarcloud code smalls
- refactor: provided additional check to ensure the document file URL is safe to use
- refactor: get rid of all sonarcloud bugs
- refactor: remove "assign" on bank transaction list page
- fix: the 'You have unsaved changes' dialog appears when switching from empty infoUnit to infoUnit which has at least category
- fix: the 'Weiter' button is disabled in the 'Detailerfassung' panel even if all required fields are filled
- fix: when infoUnit doesn't have 'refObject' and we change category from 'Eingangsrechnung' to 'Ausgangsrechnung' partner type doesn't change
- fix: console error when saving refObject without partner on the UPV page
- fix: can't create scheduled bookings for refObject type == REF_PERSON
- fix: on UPV on add partner «+» button click no validation performed if no refObject selected 
- fix: on UPV no invalid state is displayed for partner select
- fix: on UPV on add partner «+» button click selected partner did not cleared
- fix: reset selected partner on select IU without partner
- fix: when deleting all the refObjects, the last one isn't cleared from the list 

## v0.9.4
- fix: show payments sum for bank account with refEstate type
- fix: email validation
- fix: missed favorite category group for accounts
- fix: show payments sum for bank account with refEstate type for widget on the dashboard
- fix: rename netto to betrag for refObject type person
- tax quotas value are break down for multiple lines at UPV
- fix: unable to change PreliminaryVatReturnDate at journal entry editing
- feat: confirmation on refObject change if unsaved on user permissions page
- feat: implemented user roles editing
- fix: reset selected infoUnit and preview on Freigaben on the workflow page
- fix: hide refObject what doesn't have assigned bank account
- feat: persist open categories by URI parameter
- fix: fixed filtration on the 'pay-info-unit' page
- fix: summary on all documents page is empty
- fix: icon displaying for 'all documents' category
- fix: add default limit of 100 billion to input values
- fix: change detection fixed after JE update on workflow page
- fix: no VAT quota applied on zero values
- refactor: refObject name pipes and adder refObject column to the 'Bankbewegungen' widget
- feat: selected infoUnit displayed at query params on workflow page
- fix: user rights cloning on user creation
- fix: new value not emitted without selectedId property on refObject select
- fix: non selection of partner prevent infoUnit save on workflow page
- refactor: user store (actions, selectors, effects)
- feat: added checking for existing cost center name

## v0.9.3

- Fixed resubmission date formatting after date libraries migration
- Fixed bug when save button is not enabled after termination or resubmission dates are changed on the UPV page and made saving with correct values for this dates
- Fixed bug when pausing a document resets “Erfassung geprüft” and “Leistungsbestätigung”
- Fixed console error when saving `infoUnit` with not a contract category
- Introduced ‘datev import’ page with mocked data
- Fixed bug when the ‘Waiter’ button on the ‘Detailerfassung’ panel are disabled when all required fields filled
- Added base abstract class that provide change detection helpers for form-based components creation
- Pre-registration panel at UPV was refactored to use form change detection abstract class
- Removed unnecessary API requests when partner selected on UPV without any changes in partner data


## v0.9.2

- Fixed `infoUnit` selection via navigation buttons on the UPV page (now it shows filtered `infoUnits` in status range >= 50 and < 400)
- Fixed console error on the Manual booking page when tax selected with empty `neto`
- Fixed the loading animation on the user permissions page
- Added support for taxation with tax quotas for `journalEntries`
- Taxation with tax quotas is explicitly applies only when appropriate checkbox is selected
- Restored possibility to create scheduled `journalEntries` at the UPV
- Fixed displaying tax accounts position at Manual booking's page details
- Added `journalEntry` positions reverse support for Debit contracts and Outgoing invoices
- Added Reverse charge support for Foreign contracts
- Fixed bug that prevents Partner creation with `infoUnit` status 200
- Fixed `journalEntries` display at Manual booking page to show only relevant for `refObject`
- Fixed details panel height detection at UPV
- Fixed schedule payment dates display
- Fixed details panel change detection
- Available `journalEntries` list is refreshed when export container is added
- Refactored Scheduled payments create / update to be handled by `proceed` method like all other `infoUnit` data
- Added important document support to user rights management page
- Implemented VAT quotas creation for `refObjects` on the `refObjects` page
- Fixed bug when updating a client or consultant number for `refObject` removes children
- Fixed build (compile) warnings, removed unused files/codes
- Migrated from Moment.js to Luxon date library
- Removed possibility to edit `refObject` and currency for cashbooks
- Fixed error on attempt to create `refObject` of type Enterprise and Real Estate without tax quotas
- Fixed cashbook search field
- Added missed paddings between ‘bank accounts’ table columns
- Fixed `infoUnit` error when trying to save/proceed after `journalEntry` update occurred
- Refactored `infoUnit` filtration by statuses
- Fixed bug when filter value wasn't saved on `journalEntry` editing/creating (‘Bookings review’ and ‘Manual booking’ pages)
- Fixed error when token doesn’t have ‘workspace_permissions’
- Fixed Cost centers display when changing `refObject` on UPV
- Fixed error requests on the test deployments when there is no tenant in local storage
- Hide filters on ‘Transactions’ page when no bank accounts available
- Added some translations
- Allowed console.error for ESlint ‘no-console’ rule
- Implemented server-side paging with filtration and sorting for transactions
- Refactored ‘matching’ page due to second iteration of matching
- Fixed tax accounts displaying on the 'bookings review' page when editing `journalEntry`
- Added possibility to edit `journalEntry` from the UPV on the 'bookings review' page


## v0.9.1

- Proceed method became a single entry point for saving `infoUnit` and status changes
- Fixed some ESlint warnings
- Fixed bug when the ‘proceed’ button for ‘partner’ panel on the UPV does nothing
- Fixed bug when the ‘save’ button doesn’t enable when we add a new partner on the UPV
- Fixed bug when we can’t save empty `infoUnit` only with category or only with `refObject`
- Refactored partner creation/saving on `infoUnit` save
- Fixed double loading on `infoUnit` status update to 200


## v0.9.0

- Show widgets loading on the ‘dashboard’ page because we can see a blank page for a few milliseconds
- Introduced flag ‘relevant for taxes’ for infoUnits
- Fixed bug when ‘tenants’ page does nothing when clicking on the “dashboard” link
- Fixed `infoUnit`’s name for grouped JE on the ‘Bookings review’ page after migration/lint changes
- Fixed JE editing error on the Bookings review
- Fixed `refObject` icons vertical aligning for the Firefox browser
- Fixed ESlint errors and some warnings
- Fixed bug when scheduled payment summary is empty when next payment in current month or in the past
- Added new category: "Important Document"
- Disabled UPV save icon button when nothing was changed
- Added Journal Entry service
- Journal Entry on UPV updated instead of recreation


## v0.8.0

- Refactored bankAccounts api calls, added disabling for bankAccounts ‘edit’ button
- Fixed double transactions request on the transactions page
- Show `infoUnit` amount on the matching page
- Added sorting for booking accounts and accounts categories
- Displayed bank account alias name on the paying page
- Notification on missing client/consultant numbers in the `refObject` on export
- Fixed selection behavior for tables
- Disable bank accounts from select when accounts is not activated with tooltip explanation
- Added ability to close notification window on outside click
- Fixed `infoUnit` editable according the `infoUnit` status
- Fixed subcategory clearing
- Refactored getting information unit without statuses restriction
- Refactored services importing
- Blocked additional requests when double clicked on a save/proceed button 
- Filter JE on the ‘booking review’ and ‘export’ pages and refactored JE list on the ‘booking review’ page
- Introduced loading on the UPV when select `infoUnit`
- Added resetting cost centers form when select refObject
- Added grouping to UPV booking accounts
- Added collapsing for the UPV grouped accounts
- Fixed error message and removed username staff on the ‘users’ page
- Refactored importing where messages ‘Import can be shortened’
- Refactored sourceType (provided enum and replaced where it’s needed)
- Refactored InfoUnit statuses (provided enum and replaced where it needs)
- Migrate to newest stable Angular version (11th)
- Refactored deprecated methods of the newest version of RxJs
- Refactored constants, models, and imports
- Custom form control abstract base class added
- Angular decorators for base custom form control class
- Exported csv filename set by response header
- Fix user rights assignment not working
- Account selector could disabled only by form control `disabled` state
- Added eslint as project linter and pre-commit hooks to enforce lint
- Value accessor control support for accounts selector
- Fix unable to remove scheduled payment
- Added accounts service
- SonarCloud integration


## v0.7.6

- Refactored `bankAccounts` api calls, added disabling for `bankAccounts` ‘edit’ button
- Fixed double transactions loading when navigate to the transactions page
- Show `infoUnit` amount on the matching page
- Fixed localization category name displaying
- Added sorting for booking accounts and accounts categories
- Displayed bank account alias name on the paying page
- Handle missing client/consultant numbers in the refObject on export
- Fixed highlighting and selections for all tables with selection
- Disable bank accounts from select when accounts is not activated with tooltip explanation
- Added closing ‘task-notifications’ on outside click
- Fixed displaying ‘A partner exists’ error when create partner in the UPV
- Fixed possibility to edit `infoUnit` with status >= 500 on the ‘UPV’ page
- Fixed subCategory clearing
- Refactored getting `infoUnit`s without statuses restriction
- Refactored services importing
- Fixed creating additional requests when fast double click on a save/proceed button
- Filter JE on the ‘booking review’ and ‘export’ pages and refactored JE list on the ‘booking review’ page
- Error state support and highlight for the number-input and account-selector components
- `journalEntries` were made editable at the 'booking review' page
- i18n support was added for pagination component
- Scheduled payments component was re-worked


## v0.7.5

- Refactored paid displaying
- Made RefPerson.lastName mandatory and refactored `consultantNumber` and `clientNumber` fields saving/updating
- Added possibility to update bank connection
- Displayed ‘Freigeben’ button
- Fixed transaction console error
- Fixed some typos
- Replaced white space for ibans
- Implemented contract `infoUnits`
- Added possibility to clear `preliminaryVatReturnDate` if this field is not mandatory
- Added journalEntries pre-fill by OCR lines
- Export journal entries page implementation changed to multiple tables view


## v0.7.4

- Fixed UPV “ERROR TypeError: n.statusChange300 is undefined” error which breaks the UI
- Display an account number on the ‘Bookings review’ page
- Fixed UStVA displaying on the ‘Bookings review’ page
- Refactored transactions layout and fixed bank transactions date sorting
- Filtered infoUnits with status 600 from ‘pay-info-unit’ page
- Implement ‘Offene Posten’ widget
- Revamp “bank panel” in the UPV
- Fixed wrong translation string used in payments
- Added possibility to change the BuHa review's year
- Export date is replaced with semantic for export container table
- Added `consultantNumber` and `clientNumber` fields to `refObject` creation/editing
- Changed paid text for documents summary


## v0.7.3

- Fixed importing bank when token is expired
- Fixed hiding for ‘Save’ button on the ‘Partner’ panel
- Disable controls buttons for exported JE
- Changed ‘Detailerfassung’ grid layout
- Removed unused models properties
- Customize the keycloak theme
- Fixed pasting and dropping numbers with comma into inputs
- Replaced accountNumber for creditor and debtor total amounts
- Added possibility to manage multi tenancy
- Displayed importing bank notification
- Added user creation with cloning user rights
- Disabled Redux DevTools for production
- Change navigation buttons tag (from button to link)
- Refactored guards importing
- Made scheduled payment title on the UPV not so wide
- Refactor documents summary (added scheduled payments summary, hide titles when no appropriate content, fix tooltip length for JE)
- Added bank account name to the payment transactions table
- Cleared content from previous selected `InfoUnit`
- Button module moved to shared
- Texts are replaced by i18n keys added for all templates
- i18n translations are added for dialogues and notifications
- Created / selected partner is filter out from accounts list
- Exported `journalEntries` list is displayed before exporting
- Export containers naming changed
- Schedule payments dates fixed
- Booking accounts display fixed to support API changes


## v0.7.2

- Bank panel changes
- Fixed JE multiple calls and error on saving when JE are exported
- Removed everything related to the refObject ‘isInitialized’
- Fixed appending  “help” string to the refObject name
- Fixed displaying booking account number for the partner panel
- Changed partner mandatory field
- Added comments count on the UPV page
- Removed `infoUnit` status stepper
- Displayed status changes on the ‘Detailerfassung’ panel
- Refactored bank import view
- Fixed case when invalid token sometimes sent to the backend
- Hide aborting import bank error
- First iteration of components translation
- Fixed ‘Add refObject' button disabling when trying to add new refObject
- Added an alias name to the simple bank connection
- Fixed the issue when bank booking account appears twice in Manual booking
- Fixed inability to delete last partner
- Provide user first and last name on editing and creation
- Fixed displaying booking accounts for a refPerson on the UPV
- Fixed schedule payments dates


## v0.7.1

- Fixed status filtration
- Removed function calls from Angular template expressions
- Fixed displaying partners table with no partners
- Users names are replaced by emails
- Refactored partner model and the way it displayed in UPV
- Added summary for documents
- Bank panel refactored
- Fixed JE multiple calls and error on saving when JE are exported
- Removed `isInitialized` property support by `refObject`s
- Fixed appending  “help” string to the `refObject`'s name
- Fixed displaying booking account number for the partner panel
- Added export `journalEntry` page with month selector and CSV download on export
- Exported containers table with ability to re-download CSV is added for export Journal Entry page
- Added ability to expand an export container in the table and see included Journal Entries at export Journal Entry page
- “Add IBAN” text is added next to plus icon in partner panel
- Fix UPV change detection bug that cause the display of confirmation modal when switching `infoUnits` on UPV
- Document date is now pre-filled with the due date
- Automatically preselecting `refObject` on the export Journal Entry page
- Fixed incorrect partners list in the 'partner' panel after changed and saved a category
- Partner service is added and integrated


## v0.7.0

- Cleaned up models to match API
- Fixed bug when `Weiter` button is disabled when creating two or more journal entries position
- Refactor login and remove unused code
- Added logout
- Handle auth when localStorage is empty and store doesn't have token
- Handle 401 unauthorized responses
- Renamed some boolean vars
- Fixed user admin page showing
- Added naming for `partner` panel on UPV
- Added user service instead of direct user subscriptions / actions
- Added internationalization support for templates and components
- Shared module added to share services / directives / components across the app
- Keycloak integration performed


## v0.6.1

- Fixed `Save` button state (enabled/disabled) when changing parents on the `refObjects` page
- Change the ‘Nothing to display’ table massages to the ‘No Records Found!’
- Moved FilterNames.models to constants
- Removed clearing `bookingIds` for `infoUnits` on saving
- Refactored date formatting for tables
- Clean up store: removed `workspace` and moved `infoUnit` comments to UPV
- Moved API calls from component to services
- Refactored `infoUnits` store staff and make `infoUnit` dispatching from one place
- Displayed all transactions for 'transactions' widget
- Removed estate's `refObjects` from selects for bank importing and from ‘Payment accounts balance’ widget
- Combined and moved Manual bookings methods to forms service
- Fixed console error when drop file to disabled drop area
- At Manual booking page, possibility to add `journalEntry` positions to some side is restricted if the other side already have multiple positions
- 'Credit and debit side not summ up' bug fixed for Manual booking page with multiple positions containing decimal values
- Added `created by` columns in review and Manual booking pages
- Fixed bug with `journalEntries` not correctly removed on `refObject` type change in UPV
- Added `user` service
- Simplified data availability checks for UPV
- Refactored `infoUnit` service
- Removed account name calculation by account numbers on BuHa review page
- Fixed the 'Weiter'/'Speichern' button behavior when it sometimes wasn't shown on changes in UPV


## v0.6.0

- Fixed grouping on filtering on the `Booking review` page
- Fixed amount formatting and widget removing for the `Payment accounts balance` widget
- Added `Partners` widgets
- Removed `Bank balance` widget
- Added global preloader for the common accounts
- Added params and models to partners widgets
- Added checking for not case sensitive partners and users names
- Widgets height in the row was made equal to the highest one
- Update `Task Manager` widget values after uploading documents
- Added possibility to return removed widgets to dashboard again
- BuHa review re-implemented
- `GUV` widget added to dashboard
- Tree component added
- Totals API changed for booking accounts and categories
- Confirmation and remove `journalEntry` on ref object change
- Accounts reset and positions merge in Manual booking details are fixed
- Manual booking position details decimal values fix
- Accounts filtration by `refObject` type and active partner removal
- Added currency and date columns to bank transactions
- Changed balance displaying and removed `type` column from bank accounts table
- Added favicon
- Refactored `accounts payments` page displaying
- Added filtering for Manual booking
- Added invoice number and partner name to the journal entries grouping
- Removed estates from cashbook creation/editing
- Disabled nodeType changing on `refObject` editing
- Added payment accounts filtering by `refObjectId` on the UPV page and uploading

## v0.5.0

- Fixed saving `Detailerfassung` due to missing `document date`
- Added Info units users/status filtering
- Added confirmation modal with link to filtered `infoUnits` by user on UPV for user deletion when user's processingInformationUnits are not empty
- Added dashboard task Manager links to filtered upv view
- Grouping date was made selectable in booking review
- Changed preliminaryVatReturnDate formatting
- Grouped bookings in booking review by `infoUnit`
- Added link for cashbook name, displayed cashbook balance, hide form for transaction creation for a cash book
- Unused code cleanup
- Added alphabetically sorting for partners select
- Added edit/delete capabilities to the Bookings review
- Enable Manual booking `Save` button on editing when changing booking accounts
- Added preview button and removed the possibility for edit/delete scheduled journal entries
- Made `exported` journal entries not editable/deletable in the UPV
- Fixed journal entries displaying bug
- Make changes to the payments staff according to the backend changes
- Added payment web form redirect
- Fixed `refObject`’s icons type displaying
- Admin rights is hidden on user rights management page
- Removed possibility of manual dates selection on BuHa review page
- Reference object is auto-selected on BuHa review page
- Accounts in UPV are filtered by `refObject` type
- Active `infoUnit` partner filtered from accounts list
- Account used on one side e.g. debit or credit is not listed on the other
- Scheduled payments list is shown in collapsed `Detailerfassung`
- Scheduled payments creation / update buttons are disabled on invalid accounting form state
- Journal entries form in `Detailerfassung` not resets on update
- Added to payment UI form purpose & recipient
- Fixed invoice number saving
- Fixed transactions displaying on "Payment accounts balance" widget when first loading
- Fix transactions filtering
- Added bank connections of a partner to the UPV
- Update booking accounts when import bank
- Changed booking accounts requests and sorted booking accounts
- Added updating for booking accounts when create or update partner or `cashBook`
- Filter accounts on selection depending on the other account on credit/debit side
- Refactored 'payment methods' component because of `cashBookAccount` and `bankAccount` could have the same id
- Users can specify custom tax rates in the Manual booking
- Added new `infoUnit` icons
- Accounts reset and positions merge in Manual booking details are fixed
- Confirmation and remove journal entry on `refObject` type change
- Positions editing added to Manual booking page
- Added payments page for bank accounts
- Disabled 'Weiter' button for filed form bugfix
- Payment account select component integration
- `infoUnit` form change detection update
- Permissions update bugfix
- Task manager widget is wired up to `infoUnits`
- `infoUnit` form change detection fix
- Decreased `infoUnit` status on schedule payment remove
- Widgets position and size is persisted to api
- Scheduled payments displaying improved
- Added possibility to change `executionDateTime` for existing payment schedules
- Updated option and default fields support for scheduler
- Preliminary vat and document date added to scheduler
- Cost centers added to scheduled payments
- Tax accounts list added to scheduler
- Scheduled payments api integrated
- Prevented leaving and reloading with unsaved upv
- Implement an actual page to review/export bookings
- Added new mandatory field `dueDate` to `infoUnits`
- Fixed incorrect min and max service dates displaying on Manual booking on edit
- Changed highlighting behavior on ‘Vorerfassung’ when click on 'add partner’
- Fixed displaying bank accounts on 'permissions' page
- Manual bookings can be edited
- Added processing users and refactored forward functionality
- Link user name to the "edit displayed user" page
- Hide the bank panel in the UPV if the infoUnit was marked as paid
- Handle displaying delete error on failed journal entry creation on UPV
- Fixed displaying infinite loading after failed request and fixed disabled fields after reload on the ‘users-rights’ page
- Fixed ‘partner’ panel expanding on status 200 on 'upv' page
- Fixed number input bug when long number
- Fixed wrong amount calculation when select custom tax and change `netto`
- Fixed double scroll on comment modal and fixed comment dialog flickering when switch between InfoUnits
- Fixed displaying accounts when navigate from another page and fixed loading view on ‘buha-review’ page
- Fixed multiple view after click on first selected infoUnit after multiple selection with including first selected infoUnit
- Refactored creditor/debtor staff according backend changes
- Switched to batch reference update
- Highlight category field when we don’t have partners and selected category on “add partner” button click +
- Disabled field USt-Betrag if "keine" is selected

## v0.4.3

- Fixed saving for first selected by default infoUnit
- */pay-info-unit* page is changed (layout view, payment API, code structure)
- cost centres is changed (added saving cost centres to InfoUnit)
- Added icons to the navigation buttons
- Control */users* page view by user role (admin or not)
- Displayed all booking accounts for Manual booking
- Added possibility to control `none` ('Keine Auswahl') option for categories select (component)
- Added redux actions for journal entries updates
- `Detailerfassung` panel is disabled if `refObject` was changed
- Fixed issue with reloading when login with new user
- Dependency cleanup
- `Is paused` feature is implemented in the upv
- Last used `refObject` is locally stored and automatically reselected
- */accounting/buha-review* page is added

## v0.4.2

- `Add` button is disabled on the `refObjects` when one `refObject` is already added
- Users can administrate cost centers for a `refObject`
- Added validation for emails fields
- Batch update for user permissions
- Partner reset on category change
- Payment scheduler API integration
- Changed primary color palette
- Hide burger menu on desktops
- Logo replaced


## v0.4.1

- Displayed `biz` and `city` for bank search results
- Introduced bank connections for partners
- Disable partner panel if multiple info units have mixed categories
- Disable `Detailerfassung` for information units with status lower than 150
- Disable `partner` panel if category is not set
- Added redirection from `login` page if user is already logged in
- Fixed issue with relogin when login with new user
- Changed cashbooks editing view
- Changes to */pay-info-unit* page
- Set service start date on journal entries when select booking date
- Added booking notes to journal entries
- Added the ability to navigate through the UPV panels with tab
- Removed `is enabled` from new user creation
- Moved `bookingDate`, `costCenter1Id` and `costCenter2Id` fields to journal entries
- Added possibility to input negative values to custom input number
- Fixed upload button disabling
- Fixed errors when deleting infoUnits
- Fixed displaying journal entries on selected information unit by default
- Fixed saving journal entries
- Changed initial values for `parentIds`, `childrenIds`, `bookingIds`
- Implemented restriction of UPV actions based on category-wise permissions
- Added handling for bankAccountId and cashBookId values
- Included cash books to the list of payment methods in the UPV and uploading
- Fixed "Expression has changed" console error at UPV
- No reload user rights on refObject change at rights management page
- Refactored Journal Entry payment component
- Detailrefasung is hidden on multi-select of infoUnits
- Select first infoUnit by default

## v0.4.0

- Introduced bank connections for partners
- Fixed issue with relogin when login with new user
- Displayed `biz` and `city` for bank search results
- Added redirection from `login` page if user is already logged in
- Disable partner panel if multiple info units have mixed categories
- Disable `Detailerfassung` for information units with status lower than 150
- Disable `partner` panel if category is not set
- Journal entries value displayed correctly on Journal entry update
- Multi-selected InfoUnits are displaying partners and refObjects if they match
- Payment scheduler UI component (no API support)
- On bookingAccounts load success refObjects state not resets
- UI for Category-wise permissions of refObject is implemented


## v0.3.0

- Introduced creditor/debitor creation and listing
- Added the current user's name to the left of the sign out button
- Added unselect option to refObject on upload
- Fixed bag when long file names "break" the upload button in the upload dialog
- Fixed `Detailerfassung` saving
- Changed date formatting to German
- Reflect user rights in the UPV UI
- Added enabling to the upload button if the user has the permission INFO_UNIT_PRE_ASCERTAINMENT for at least one refObject
- Hide `user rights` page if user is not ROLE_USER_ADMIN
- Reflected recent changes to the info unit categories and to payment accounts in the backend (api changes)
- Improvements to `refObjects` page
- Fixed sum up for credit and debt sides for automatically generated amount
- Added ability to view documents on `documents` page
- Fixed entering comma separated numbers in UPV, Detailerfassung, netto
- Test coverage was improved
- Fixed login issues
- User rights settings was improved
- User rights tests added


## v0.2.1

- Added documents page
- Implemented UI to pay outstanding infoUnits
- Changed some translation on the site
- Removed `Cash Books Details` navigation
- UstId in UPV moved to the partner panel
- Fixed date-picker timezone issue
- Fixed payment accounts balance widget
- Fixed interceptors order
- Fixed error interceptor
- Booking accounts load are cached on startup
- Introduced possibility of infoUnits batch editing
- Fixed InfoUnit form bugs
- Fixed refObject selector bugs
- Fixed manualBooking page issues with updated API


## v0.2.0

- Removed editing shake animation on dashboard
- Updated infoUnits table columns in 'upv' page
- Disable 'Weiter' buttons depending on status
- Added new row to table on the `users-rights` page
- Show placeholder (incl current editor) after an infoUnit has become „invisible` because of a too high status
- Updated the navigation
- Added "placeholder" with date format (dd.mm.yyyy) to date inputs
- Effects and reducers tests
- Fixed transactions-grid amount and date
- Aligned bank transactions in one column
- Added new "payment accounts sum" widget to dashboard
- Fixed payment accounts select on "transactions" page
- Added the possibility of redirecting to the transactions page with already selected payment account Link payment account from "payment accounts sum" widget to transactions page for this specific payment account.
- Implemented displaying of error messages on any api-request errors
- Added drag and drop possibility for infoUnit uploading


## v0.1.0

- Added a Spectator for unit tests
- Added basic snapshots testing for components
- Added saving for `Detailerfassung` fields on `Vorerfassung` button click
- Fixed vertical centering and jumping `Detailerfassung` title when collapsing
- Displayed only one message when there are no information units
- Improvements to the undo message
- Disabled paymentMethod and added tooltip when refObject is not selected
- Added loading for refObject actions (creating, updating, deleting)


## v0.0.1
- Jest support added for unit tests
- starting semantic versioning, tagging and CHANGELOG.
