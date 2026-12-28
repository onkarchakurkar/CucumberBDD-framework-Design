Feature: Login functinality

Background:
Given Open soure demo application
  @smoke
  Scenario: Verify login with Valid scenario
    When User enter valid username & password
    And user click on the login button
    Then verify home page after login

  @negative
  Scenario: verify login with invalid credentioal
    When User enter invalid username
    And User enter invalid password
    And user click on the login button
    Then verify error massage
  @test
  Scenario: Verify login with Valid scenario parameterise
    When User enter valid username "student"
    And User enter valid password "Password123"
    And user click on the login button
    Then verify home page after login

  @test
  Scenario Outline: verify login with invalid credentioal test data
    When User enter invalid username "<username>"
    And User enter invalid password "<password>"
    And user click on the login button
    Then verify error massage

    Examples:
      | username     | password      |
      | omkar_121    | invali_pass   |
      | invalid_user | invalid_pass  |
      | valid_user   | valid_password |