import { Component, input, output } from '@angular/core';

/** Pagination côté serveur : page numérotée à partir de 0, comme l'API. */
@Component({
  selector: 'app-pagination',
  template: `
    @if (totalPages() > 1) {
      <nav class="pagination" aria-label="Pagination">
        <button
          type="button"
          class="bouton"
          [disabled]="page() <= 0"
          (click)="changer.emit(page() - 1)"
        >
          Précédent
        </button>
        <span aria-live="polite">Page {{ page() + 1 }} sur {{ totalPages() }}</span>
        <button
          type="button"
          class="bouton"
          [disabled]="page() >= totalPages() - 1"
          (click)="changer.emit(page() + 1)"
        >
          Suivant
        </button>
      </nav>
    }
  `,
})
export class PaginationComponent {
  page = input.required<number>();
  totalPages = input.required<number>();
  changer = output<number>();
}
