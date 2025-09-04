@homepage
Feature: Homepage Tests

    Background:
        Given Website is loaded successfully and user "does" accept cookies
        And customer accesses the website as a "guest" user
        And I wait for "2" seconds

    @homepageheader @megamenu
    Scenario: Verify megamenu navigation links are clickable and working fine
        When user clicks on "Header.allProducts_link"
        And I wait for "2" seconds
        Then user validate total "13" options and L0 categories are present under "Header.totalCategories_list"
        Then user validated whether L1 categories are displaying for each L0Category in the overlay
        Then I take screenshot
