import { AppreciationPipe } from './appreciation.pipe';

describe('AppreciationPipe', () => {
  const pipe = new AppreciationPipe();

  it('applique les seuils du cahier : 80 % et 50 % par défaut', () => {
    expect(pipe.transform(0.8)).toBe('BON');
    expect(pipe.transform(0.79)).toBe('MOYEN');
    expect(pipe.transform(0.5)).toBe('MOYEN');
    expect(pipe.transform(0.49)).toBe('FAIBLE');
  });

  it('utilise les seuils passés (lus dans /api/indicateurs)', () => {
    expect(pipe.transform(0.3, 0.3, 0.15)).toBe('BON');
    expect(pipe.transform(0.2, 0.3, 0.15)).toBe('MOYEN');
    expect(pipe.transform(0.1, 0.3, 0.15)).toBe('FAIBLE');
  });

  it('inverse les comparaisons quand moins, c’est mieux (délai du PV)', () => {
    expect(pipe.transform(12, 15, 30, 'BAS')).toBe('BON');
    expect(pipe.transform(20, 15, 30, 'BAS')).toBe('MOYEN');
    expect(pipe.transform(45, 15, 30, 'BAS')).toBe('FAIBLE');
  });

  it('ne conclut pas sans valeur', () => {
    expect(pipe.transform(null)).toBeNull();
    expect(pipe.transform(NaN)).toBeNull();
  });
});
