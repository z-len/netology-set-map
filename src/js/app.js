// TODO: write your code here
// import Game, {GameSavingData, readGameSaving as loadGame, writeGameSaving as saveGame} from "./game";
// console.log('worked');

// const game = new Game();
// game.start();

// const gameSavingData = new GameSavingData();
// gameSavingData.log();

// loadGame();

// saveGame();

import Character from "./domain";
import Team from "./team";
import { healthUser } from "./user" 
import { sortByHealth as heroSortByHealth } from "./hero";


let user = {
  name: 'Маг', 
  health: 90,
}

let h = healthUser(user)
console.log(h);

const heroes = [
  {name: 'мечник', health: 10},
  {name: 'маг', health: 100},
  {name: 'лучник', health: 80},
]

let sortedHeroes = heroSortByHealth(heroes)
console.log(sortedHeroes)

const teamMember1 = new Character('Илья Муромец');
const teamMember2 = new Character('Добрыня Никитич');
const teamMember3 = new Character('Алеша Попович');

const team = new Team();

team.add(teamMember1)
team.addAll(teamMember2, teamMember3)

console.log(team.toArray());
