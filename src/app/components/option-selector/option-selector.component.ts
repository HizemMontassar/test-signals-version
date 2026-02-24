import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { BoxSelectorStore } from '../../state/box-selector.store';
import { OptionItemComponent } from '../option-item/option-item.component';

@Component({
  selector: 'app-option-selector',
  templateUrl: './option-selector.component.html',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [OptionItemComponent],
})
export class OptionSelectorComponent {
  private readonly boxSelectorStore = inject(BoxSelectorStore);

  readonly selectedBoxId = this.boxSelectorStore.selectedBoxId;
  readonly options = this.boxSelectorStore.options;
}
