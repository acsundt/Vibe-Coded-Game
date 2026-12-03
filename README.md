# Connect Four (two human players)

Needs Node.js (current LTS).

    npm install     # once
    npm run dev     # play: open the address it prints
    npm test        # run the tests

## Files

    src/game/constants.js    board size and player names
    src/game/logic.js        the rules (no React)
    src/game/logic.test.js   tests for the rules
    src/components/          Board, Cell, Status
    src/App.jsx              holds the game state and handles clicks
    src/App.test.jsx         tests for clicking
