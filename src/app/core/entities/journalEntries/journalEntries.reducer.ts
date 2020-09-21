import {Action, createReducer, on} from '@ngrx/store';
import {EntityState, createEntityAdapter, EntityAdapter} from '@ngrx/entity';
import {JournalEntry} from '@app/core/models';
import {JournalEntriesActions} from './journalEntries.actions';
import * as unifiedProcessViewActions from '@app/features/unifiedProcessView/unifiedProcessView.actions';
import * as AccountingActions from '@app/features/accounting/accounting.actions';


export interface JournalEntriesState extends EntityState<JournalEntry> {
  isLoading: boolean;
}
export const adapter: EntityAdapter<JournalEntry> = createEntityAdapter<JournalEntry>();
export const initialState: JournalEntriesState = adapter.getInitialState({
  isLoading: false
});

const reducer = createReducer(
  initialState,
  on(JournalEntriesActions.JournalEntriesLoad, state => ({...state, isLoading: true})),
  on(JournalEntriesActions.JournalEntriesLoadSuccess, JournalEntriesActions.CreateNewJournalEntries, (state, {journalEntries}) =>
    adapter.upsertMany(journalEntries, {...state, isLoading: false})
  ),
  on(JournalEntriesActions.JournalEntriesLoadFail, state => ({...state, isLoading: false})),
  on(JournalEntriesActions.UpdateJournalEntrySuccess, AccountingActions.updateManualBookingSuccess, (state, {journalEntry}) =>
    adapter.upsertOne(journalEntry, {...state})
  ),
  on(JournalEntriesActions.DeleteJournalEntries, (state, {entryIds}) =>
    adapter.removeMany(entryIds, {...state})
  ),
  on(unifiedProcessViewActions.deleteJournalEntry, AccountingActions.deleteJournalEntrySuccess, (state, {entryId}) =>
    adapter.removeOne(entryId, {...state})
  ),
  on(JournalEntriesActions.UpdateJournalEntriesSuccess, (state, {journalEntries}) =>
    adapter.upsertMany(journalEntries, {...state})
  ),
);

export function JournalEntriesReducer(state: JournalEntriesState, action: Action) {
  return reducer(state, action);
}

export const JournalEntriesSelectors = adapter.getSelectors();
