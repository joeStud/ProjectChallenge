Feature: Validar páginas de Wikipedia de Pokémon


    Scenario Outline: Validar título e ilustrador de la página de Wikipedia
        Given el usuario abre el navegador
        When navega a la pagina de Wikipedia del Pokemon "<pokemonName>"
        Then el titulo de la página debe contener "<pokemonName>"
        And el usuario loguea el autor del dibujo
        And el usuario descarga la imagen



        Examples:
            | pokemonName |
            | Pikachu     |
            | Bulbasaur   |
            | Snorlax     |