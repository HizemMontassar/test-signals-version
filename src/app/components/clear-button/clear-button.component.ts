import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { BoxSelectorStore } from '../../state/box-selector.store';

@Component({
  selector: 'app-clear-button',
  templateUrl: './clear-button.component.html',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClearButtonComponent {
  private readonly boxSelectorStore = inject(BoxSelectorStore);

  readonly totalPrice = this.boxSelectorStore.totalPrice;

  clearAll() {
    this.boxSelectorStore.clearAllBoxes();
  }
}
