import { Component, inject } from '@angular/core';
import { NotificationService } from '../../core/services/notification.service';

@Component({
  selector: 'app-notifications',
  template: `
    <div class="notifications" role="status" aria-live="polite">
      @for (n of service.notifications(); track n.id) {
        <div class="toast" [class.erreur]="n.type === 'erreur'">
          <span>{{ n.message }}</span>
          <button type="button" class="fermer" (click)="service.fermer(n.id)" aria-label="Fermer">
            ×
          </button>
        </div>
      }
    </div>
  `,
})
export class NotificationsComponent {
  protected service = inject(NotificationService);
}
