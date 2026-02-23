import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { BoxSelectorStore } from '../../state/box-selector.store';

@Component({
  selector: 'app-box-item',
  templateUrl: './box-item.component.html',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BoxItemComponent {
  readonly boxId = input.required<number>();

  private readonly boxSelectorStore = inject(BoxSelectorStore);

  readonly isBoxSelected = computed(() => this.boxSelectorStore.selectedBoxId() === this.boxId());
  readonly selectedOption = computed(() => {
    const option = this.boxSelectorStore.selectionHistory()[this.boxId()];
    return option ?? null;
  });

  onBoxClick() {
    this.boxSelectorStore.selectBox(this.boxId());
  }
}
