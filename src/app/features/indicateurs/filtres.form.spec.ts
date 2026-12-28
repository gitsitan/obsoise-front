import { TestBed } from '@angular/core/testing';
import { NonNullableFormBuilder } from '@angular/forms';
import { ANNEE_MAX, ANNEE_MIN, creerFiltres } from './filtres.form';

describe('filtres d’un indicateur', () => {
  const creer = () =>
    TestBed.runInInjectionContext(() => creerFiltres(TestBed.inject(NonNullableFormBuilder)));

  it('est valide par défaut', () => {
    expect(creer().valid).toBe(true);
  });

  it('refuse une année hors plage', () => {
    const f = creer();
    f.controls.annee.setValue(ANNEE_MIN - 1);
    expect(f.controls.annee.hasError('min')).toBe(true);
    f.controls.annee.setValue(ANNEE_MAX + 1);
    expect(f.controls.annee.hasError('max')).toBe(true);
    f.controls.annee.setValue(2024);
    expect(f.valid).toBe(true);
  });

  it('exige un indicateur et un niveau', () => {
    const f = creer();
    f.patchValue({ indicateur: '' });
    expect(f.controls.indicateur.hasError('required')).toBe(true);
  });

  it('limite la recherche à 60 caractères', () => {
    const f = creer();
    f.controls.recherche.setValue('x'.repeat(61));
    expect(f.controls.recherche.hasError('maxlength')).toBe(true);
  });
});
