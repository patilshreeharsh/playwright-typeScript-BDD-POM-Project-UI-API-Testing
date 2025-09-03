Feature: Verify valid post request

  Scenario: Post request to add product
    Given post uri "/products" should be available
    When I send a POST request with the following valid data
      """
      {
        "title": "Apple Vision Pro",
        "brand": "Apple",
        "model": "Apple vision pro First Gen",
        "color": "Black",
        "category": "appliances"
      }
      """
    Then the response status should be "200"
    And Inside the response body "Status" should be "SUCCESS"
