@demo
Feature: Framework Demo - Presentation Showcase
  Demonstrates Cucumber + Playwright BDD framework capabilities
  Uses public websites for easy demonstration

  @smoke @demo-1
  Scenario: Demo 1 - Simple Page Navigation and Assertions
    # Showcases: Basic navigation, clean Gherkin, assertions
    Given I open the demo website "https://playwright.dev"
    When I verify the page title contains "Playwright"
    Then I should see the main heading "Playwright enables reliable end-to-end testing"
    And the page should load successfully

  @smoke @demo-2
  Scenario: Demo 2 - Form Interaction with Dynamic Data
    # Showcases: Form filling, helper functions, data generation
    Given I navigate to "https://the-internet.herokuapp.com/login"
    When I fill in the username with generated data
    And I fill in the password with random text
    And I click the login button
    Then I should see a message on the page
    And the interaction should be complete

  @demo-3
  Scenario: Demo 3 - Multiple Element Interactions
    # Showcases: Different element types, WebActions methods
    Given I open the demo website "https://the-internet.herokuapp.com"
    When I click on the link "Form Authentication"
    And I wait for the page to load
    Then I should see the login form
    And the URL should contain "/login"
    And the page title should be "The Internet"

  @smoke @demo-4
  Scenario Outline: Demo 4 - Data-Driven Testing (Scenario Outline)
    # Showcases: Parameterized tests, reusable scenarios
    Given I open the demo website "https://the-internet.herokuapp.com"
    When I click on the link "<section>"
    Then the page URL should contain "<expected_url>"
    And I should see heading "<expected_heading>"

    Examples: Different Sections
      | section               | expected_url        | expected_heading          |
      | Form Authentication   | /login              | Login Page                |
      | Checkboxes           | /checkboxes         | Checkboxes                |
      | Dropdown             | /dropdown           | Dropdown List             |

  @demo-5
  Scenario: Demo 5 - Helper Functions Showcase
    # Showcases: Date helpers, currency formatting, random generation
    Given I initialize the helper functions demo
    When I generate today's date using helpers
    And I generate a unique ID for testing
    And I format currency "1234.56" in German locale
    And I calculate a date "30 days" from today
    Then all values should be properly formatted:
      | Helper Function      | Sample Output        |
      | todayAsString()      | 2026-02-05          |
      | generateUniqueId()   | ABC123XYZ           |
      | formatCurrencyDE()   | 1.234,56 €          |
      | getDateOffset(30)    | 2026-03-07          |

  @demo-6
  Scenario: Demo 6 - Dynamic Waits and Timeouts
    # Showcases: CONSTANTS usage, timeout management, wait strategies
    Given I navigate to "https://the-internet.herokuapp.com/dynamic_loading/1"
    When I click the "Start" button
    And I wait for the hidden element to appear
    Then I should see the success message "Hello World!"
    And the wait should use CONSTANTS.TIMEOUTS.MEDIUM
    And no timeout errors should occur

  @demo-7
  Scenario: Demo 7 - Screenshots and Error Handling
    # Showcases: Automatic screenshot capture, error handling
    Given I open the demo website "https://the-internet.herokuapp.com"
    When I try to navigate to a valid section "Checkboxes"
    Then the page should load without errors
    And if any error occurs, screenshot should be captured automatically
    And the test execution should be properly logged

  @demo-8 @negative
  Scenario: Demo 8 - Negative Testing Example
    # Showcases: Negative scenarios, error validation
    Given I navigate to "https://the-internet.herokuapp.com/login"
    When I fill in username with "invalidUser"
    And I fill in password with "wrongPassword"
    And I click the login button
    Then I should see an error message
    And the error should contain "Your username is invalid"
    And I should remain on the login page

  @demo-9
  Scenario: Demo 9 - Multiple Checkboxes Interaction
    # Showcases: Element manipulation, state verification
    Given I navigate to "https://the-internet.herokuapp.com/checkboxes"
    When I check the first checkbox
    And I uncheck the second checkbox
    Then both checkboxes should have the expected state
    And the interactions should be properly handled

  @demo-10
  Scenario: Demo 10 - Dropdown Selection
    # Showcases: Dropdown handling, selection verification
    Given I navigate to "https://the-internet.herokuapp.com/dropdown"
    When I select "Option 1" from the dropdown
    Then the dropdown should show "Option 1" as selected
    And I can verify the selection was successful

  @demo-11
  Scenario: Demo 11 - Framework Architecture Showcase
    # Showcases: Page Object Model, locators, libraries structure
    Given I am using the Page Object Model pattern
    And I am using centralized locators in separate files
    And I am using WebActions library for all interactions
    And I am using helper functions for data generation
    And I am using CONSTANTS for all timeouts
    When I execute a well-structured test
    Then the framework demonstrates these best practices:
      | Best Practice              | Implementation      |
      | Clean Gherkin Syntax       | ✅ Readable steps   |
      | Page Object Model          | ✅ pages/ folder    |
      | Centralized Locators       | ✅ locators/ folder |
      | WebActions Library         | ✅ libraries/       |
      | Helper Functions           | ✅ helpers.ts       |
      | Constants Management       | ✅ constants.ts     |
      | Type Safety                | ✅ TypeScript       |
      | BDD Approach               | ✅ Cucumber         |

  @demo-12
  Scenario: Demo 12 - Complete End-to-End Flow
    # Showcases: Full workflow, multiple steps, comprehensive testing
    Given I start on the main demo page "https://the-internet.herokuapp.com"
    When I navigate through multiple sections:
      | Section              | Action         |
      | Form Authentication  | View           |
      | Checkboxes          | Interact       |
      | Dropdown            | Select option  |
    Then all sections should load successfully
    And all interactions should complete without errors
    And the framework capabilities should be demonstrated
