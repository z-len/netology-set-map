import Team from "../team";
import Character from "../domain";

describe('Тест класса Team', () => {
  let team;
  let character1;
  let character2;
  let character3;

  beforeEach(() => {
    team = new Team();
    character1 = new Character('Илюшка');
    character2 = new Character('Добрынька');
    character3 = new Character('Алешка');
  });

  test('should create an empty team', () => {
    expect(team.toArray()).toEqual([]);
  });

  test('метод add добавляет персонажа в команду', () => {
    team.add(character1);
    expect(team.toArray()).toEqual([character1]);
  });

  test('метод add выдает ошибку при повторном добавлении персонажа', () => {
    team.add(character1);
    expect(() => {
      team.add(character1);
    }).toThrow('Персонаж уже есть в команде');
  });

  test('метод add возвращает экземпляр класса Team (чейнинг методов)', () => {
    const result = team.add(character1);
    expect(result).toBe(team);
  });

  test('Метод addAll добавляет несколько уникальных персонажей', () => {
    team.addAll(character1, character2, character3);
    expect(team.toArray()).toEqual([character1, character2, character3]);
  });

  test('Метод addAll пропускает повтаряющиеся персонажи без выдачи ошибки', () => {
    team.add(character1);
    team.addAll(character1, character2, character3);
    expect(team.toArray()).toEqual([character1, character2, character3]);
  });

  test('метод addAll возвращает экземпляр класса Team (чейнинг методов)', () => {
    const result = team.addAll(character1, character2);
    expect(result).toBe(team);
  });

  test('Метод addAll работает с пустыми аргументами', () => {
    team.addAll();
    expect(team.toArray()).toEqual([]);
  });

  test('Метод toArray возвращает копию массива, а не ссылку', () => {
    team.add(character1);
    const array = team.toArray();
    array.push(character2);
    expect(team.toArray()).toEqual([character1]);
  });

  test('Правильная обработка нескольких операций', () => {
    team.add(character1);
    team.addAll(character2, character3, character1);

    expect(() => {
      team.add(character3);
    }).toThrow('Персонаж уже есть в команде');
    
    expect(team.toArray()).toHaveLength(3);
    expect(team.toArray()).toContain(character1);
    expect(team.toArray()).toContain(character2);
    expect(team.toArray()).toContain(character3);
  });

});
