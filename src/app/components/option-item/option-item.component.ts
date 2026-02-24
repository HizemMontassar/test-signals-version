import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Option } from '../../models/option.model';
import { BoxSelectorStore } from '../../state/box-selector.store';

@Component({
  selector: 'app-option-item',
  templateUrl: './option-item.component.html',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OptionItemComponent {
  private readonly boxSelectorStore = inject(BoxSelectorStore);

  option = input.required<Option>();

  readonly selectedBoxId = this.boxSelectorStore.selectedBoxId;
  readonly selectionHistory = this.boxSelectorStore.selectionHistory;

  onOptionSelect(option: Option) {
    this.boxSelectorStore.selectOption(option);
  }
}
