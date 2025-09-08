import ErrorRepository from "../errors";

describe('ErrorRepository', () => {
  let errorRepo;

  beforeEach(() => {
    errorRepo = new ErrorRepository();
    errorRepo.addError(404, 'Not Found')
             .addError(500, 'Internal Server Error')
             .addError(403, 'Forbidden');
  });

  test('Метод addError добавляет ошибку в ErrorRepository', () => {
    errorRepo.addError(401, 'Unauthorized');
    expect(errorRepo.translate(401)).toBe('Unauthorized');
  });

  test('Метод addError поддерживает чейнинг методов', () => {
    const result = errorRepo.addError(402, 'Payment Required');
    expect(result).toBe(errorRepo);
  });


  test('метод translate возвращает корректное описание кода ошибки', () => {
    expect(errorRepo.translate(404)).toBe('Not Found');
    expect(errorRepo.translate(500)).toBe('Internal Server Error');
    expect(errorRepo.translate(403)).toBe('Forbidden');
  });

  test('Метод translate возвращает "Unknown error" для неизвестных кодов', () => {
    expect(errorRepo.translate(999)).toBe('Unknown error');
    expect(errorRepo.translate(0)).toBe('Unknown error');
    expect(errorRepo.translate(-1)).toBe('Unknown error');
  });

});
