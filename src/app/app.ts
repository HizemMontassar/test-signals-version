import { Component, signal } from '@angular/core';
import { BoxesListComponent } from './components/boxes-list/boxes-list.component';
import { ClearButtonComponent } from './components/clear-button/clear-button.component';
import { OptionSelectorComponent } from './components/option-selector/option-selector.component';

@Component({
  selector: 'app-root',
  imports: [BoxesListComponent, ClearButtonComponent, OptionSelectorComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('signalStore');
}
