## v0.4.3
- Fixed saving for first selected by default infoUnit
- */pay-info-unit* page is changed (layout view, payment API, code structure)
- cost centres is changed (added saving cost centres to InfoUnit)
- Added icons to the navigation buttons
- Control */users* page view by user role (admin or not)
- Displayed all booking accounts for manual booking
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
