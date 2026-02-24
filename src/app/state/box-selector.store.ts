import {
  patchState,
  signalStore,
  withComputed,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { Option, SelectionsMap } from '../models/option.model';
import { OPTION_LIST } from '../data/options.mock';
import { computed } from '@angular/core';

const saveToStorage = (selections: SelectionsMap, totalPrice: number) => {
  localStorage.setItem('selection-history', JSON.stringify(selections));
  //localStorage.setItem('total-price', totalPrice.toString());
};

const loadSelectionHistoryFromStorage = () => {
  const storedHistory = localStorage.getItem('selection-history');
  return storedHistory ? JSON.parse(storedHistory) : {};
};

interface BoxSelectorState {
  selectedBoxId: number | null;
  selectionHistory: SelectionsMap;
}

export const BOX_COUNT = 10;

export const BoxSelectorStore = signalStore(
  { providedIn: 'root' },
  withState<BoxSelectorState>({
    selectedBoxId: null,
    selectionHistory: {},
  }),
  withComputed((store) => ({
    totalPrice: computed(() => {
      const rawTotal = Object.values(store.selectionHistory()).reduce(
        (sum, opt) => sum + (opt?.value ?? 0),
        0,
      );
      return Math.round(rawTotal * 100) / 100;
    }),
    options: computed(() => OPTION_LIST),
  })),
  withMethods((store) => ({
    selectBox(boxId: number) {
      patchState(store, { selectedBoxId: boxId });
    },
    selectOption(boxId: number, option: Option) {
      const updatedSelectionHistory = {
        ...store.selectionHistory(),
        [boxId]: option,
      };

      const nextBoxId = boxId + 1;

      patchState(store, {
        selectionHistory: updatedSelectionHistory,
        selectedBoxId: nextBoxId <= BOX_COUNT ? nextBoxId : boxId,
      });

      saveToStorage(updatedSelectionHistory, store.totalPrice());
    },
    clearAllBoxes() {
      localStorage.removeItem('selection-history');
      localStorage.removeItem('total-price');
      patchState(store, {
        selectedBoxId: null,
        selectionHistory: {},
      });
    },
  })),
  withHooks({
    onInit(store) {
      patchState(store, {
        selectionHistory: loadSelectionHistoryFromStorage(),
      });
    },
  }),
);
