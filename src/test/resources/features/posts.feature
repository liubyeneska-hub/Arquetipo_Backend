Feature: Pruebas sobre el endpoint de posts

  Background:
    Given url baseUrl + '/posts'
    When method get
    Then status 200
    * def firstId = response[0].id
    * print 'El primer id es:', firstId

  @prueba
  Scenario: Capturar el id del primer elemento

    * match firstId == '#number'

  Scenario: Validar que el id capturado es de tipo Number
    Given url baseUrl + '/posts/' + firstId
    When method get
    Then status 200
    * match firstId == '#number'

  Scenario: Validar que el id capturado puede representarse como String
    Given url baseUrl + '/posts/' + firstId
    When method get
    Then status 200
    * def idString = firstId + ''
    * match idString == '#string'