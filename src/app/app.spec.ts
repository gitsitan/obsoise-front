import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('affiche la navigation des quatre espaces', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const liens = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('nav a')).map(
      (a) => a.textContent?.trim(),
    );
    expect(liens).toEqual(['Tableau de bord', 'Territoires', 'Indicateurs', 'Qualité des données']);
  });
});
