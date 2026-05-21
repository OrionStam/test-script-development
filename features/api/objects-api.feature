@api @API001
Feature: Objects API requests
- Create a new object and store the id from the response body in a variable
- Update the name (or any) property of the previously created object using the id variable
- Delete the object

  @API001_01
  Scenario: API001_01- Create update and delete an object
    Given I create a new object
      | name   | data.year | data.constellation | data.Star | data.Mag |
      | Galaxy |         4 | Andromeda          | Sigma     |        5 |
    Then the API response status should be 200
    And the API response object should contain
      | name   | data.year | data.constellation | data.Star | data.Mag |
      | Galaxy |         4 | Andromeda          | Sigma     |        5 |
    And I store the created object id from the response
    When I update the created object
      | name |
      | Star |
    Then the API response status should be 200
    And the API response object should contain
      | name |
      | Star |
    When I delete the created object
    Then the API response status should be 200
    And the delete response message should contain the created object id
