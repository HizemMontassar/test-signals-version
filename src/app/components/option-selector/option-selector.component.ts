import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { BoxSelectorStore } from '../../state/box-selector.store';
import { Option } from '../../models/option.model';

@Component({
  selector: 'app-option-selector',
  templateUrl: './option-selector.component.html',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OptionSelectorComponent {
  private readonly boxSelectorStore = inject(BoxSelectorStore);

  readonly selectedBoxId = this.boxSelectorStore.selectedBoxId;
  readonly selectionHistory = this.boxSelectorStore.selectionHistory;
  readonly options = this.boxSelectorStore.options;

  onOptionSelect(option: Option) {
    const boxId = this.selectedBoxId();
    if (boxId !== null) {
      this.boxSelectorStore.selectOption(boxId, option);
    }
  }
}
