Feature: Login functionality

  Scenario: User logs in to the interest calculator 
    Given I have loaded the ten10 page
    Then I should see the welcome message
    And I should see the login button 
    When I click the login button 
    Then I should be taken to the login page
    When I enter correct credentials and click log in 
    Then I see the InterestCalculator Page
    When I click the log out button
    Then I am logged out

  Scenario Outline: User logs in to the interest calculator and the defaults are displayed
    Given I have logged in with a valid user
    Then the header and title are correct
    Then the principal amount is set to <PA>
    Then the InterestRate amount is set to default
    Then the Duration amount is set to "<Duration>"
    Then Consent box is unchecked
    Examples:
      | PA   | Duration |
      | 7500 | Daily    |

  Scenario Outline: User logs in to the interest calculator and changes the principal amount 
    Given I have logged in with a valid user
    Then the header and title are correct
    When I change the principal amount to <PA>
    Then the principal amount is set to <PA>
    Examples:
      | PA   |
      | 8000 |

  Scenario Outline: User logs in to the interest calculator and changes the duration
    Given I have logged in with a valid user
    Then the header and title are correct
    When I select "<Duration>" as the duration
    Then the Duration amount is set to "<Duration>"
    Examples:
      | Duration  |
      | Daily     |
      | Monthly   |
      | Yearly    |

  Scenario Outline: User logs in to the interest calculator and changes the interest rate
    Given I have logged in with a valid user
    Then the header and title are correct
    When I change the interest rate to <IR>
    Then the Interest Rate amount is set to <IR>
    Examples:
      | IR  |
      | 1   |
      | 2   |
      | 3   |
      | 4   |
      | 5   |
      | 6   |
      | 7   |
      | 8   |
      | 9   |
      | 10  |
      | 11  |
      | 12  |
      | 13  |
      | 14  |
      | 15  |

