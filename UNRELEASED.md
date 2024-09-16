## Unreleased
- fix: graphql url after delete workspace from localStorage [WEB-525]
- fix: booking review: edit form is hidden for manual bookings [WEB-631-fix]
- fix: document page: documents in payment progress show incorrect status and allow editing [WEB-668]
- feat: add grafana faro on project [graphana]
- feat: dashboard: fin assets iteration [WEB-584]
- feat: financial assets - yacht and real estate [WEB-734]
- fix: fix: editing JE in booking review leads to wrong date tabs [WEB-638]
- fix: matching: tx assign with RC bookings no longer selectable [WEB-751]
- fix: fin assets: decimal point interpreted as comma [WEB-59]
- fix: removed trailing slashes for backend calls (cors) [WEB-754]
- fix: booking review: prevent the deletion or editing of matched PI's [WEB-722]
- fix: payment page: pay button cannot be clicked after one of two selected payments has been deselected [WEB-753]
- feat: dashboard: remove "überfällig" numbers[WEB-699]
- feat: show bank name in action item and update modal [WEB-702]
- fix: booking review: editing a scheduled payment with single payment [WEB-739]
- fix: switching years on the review sends an invalid graphql request [WEB-761]
- fix: workflow accounts issue [hotfix/WEB-601]
- fix: payments page broken due to missing partner data [WEB-762]
- fix: workflow: empty screen after the last document is finished [WEB-782]
- fix: matching: display of remaining amounts in partial payments [WEB-816]
- feat: susa: split table into multiple tabs/categories [WEB-791]
- fix: bank accounts should only be shown after SYNCED event [WEB-829] - UPDATED
-  feat(WEB-854): append required query param [fix-bank-import]

## Hotfix
- hotfix: trasaction assign vatType filter [WEB-601-DN-fix]
- fix: booking review: manual bookings are grouped in one checkbox [WEB-778]

### Dependency updates
- update: npm packages [develop-deps-update-after-release-v3.42.0]
