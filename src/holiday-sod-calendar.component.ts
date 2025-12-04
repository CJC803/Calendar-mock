import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type SODType = 'Non-op' | 'Federal Holiday' | 'Commercial Holiday';
type PlanType = 'Normal' | 'SOD' | 'Recovery' | 'Custom';
type Preset =
  | 'None'
  | 'Non-Op Day'
  | 'Federal (Is_Op=false)'
  | 'Federal (Is_Op=true)'
  | 'Commercial Holiday';

interface HolidayRow {
  id: string;
  date: string; // ISO YYYY-MM-DD
  name: string;
  SOD_Type: SODType;
  Is_Op_Day: boolean;
  Is_SOD: boolean;
  Plan_Type: PlanType;
  SOD_Type_Detail?: string;
  Seed_Todays_Plan: boolean;
  Exclude_Todays_Plan: boolean;
  Lead_Days: number;
  Lag_Days: number;
  Allow_Manual_ADO_Dispatch: boolean;
  Exclude_Todays_Worksets_From_ADO_Plan_Library: boolean;
  Exclude_Todays_Workset_From_Historical_Day_Averages: boolean;
  // ISO date string if territory moves began, or null when no moves (N/A)
  Territory_Moves_Began: string | null;
  updated_by?: string;
  updated_at?: string;
}

const uuid = () =>
  typeof crypto !== 'undefined' && (crypto as any).randomUUID
    ? (crypto as any).randomUUID()
    : `id-${Math.random().toString(36).slice(2)}`;

const toISO = (d: Date) => d.toISOString().slice(0, 10);

const fmt = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString(undefined, {
    month: 'short',
    day: '2-digit',
    year: 'numeric'
  });

// ---------- Seed Data ----------
const seedData: HolidayRow[] = [
  {
    id: uuid(),
    date: '2025-01-01',
    name: "New Year's Day",
    SOD_Type: 'Federal Holiday',
    Is_Op_Day: false,
    Is_SOD: true,
    Plan_Type: 'SOD',
    Seed_Todays_Plan: false,
    Exclude_Todays_Plan: false,
    Lead_Days: 0,
    Lag_Days: 0,
    Allow_Manual_ADO_Dispatch: false,
    Exclude_Todays_Worksets_From_ADO_Plan_Library: true,
    Exclude_Todays_Workset_From_Historical_Day_Averages: true,
    Territory_Moves_Began: null,
    updated_by: 'system',
    updated_at: new Date().toISOString()
  },
  {
    id: uuid(),
    date: '2025-01-20',
    name: 'Martin Luther King Jr. Day',
    SOD_Type: 'Federal Holiday',
    Is_Op_Day: false,
    Is_SOD: true,
    Plan_Type: 'SOD',
    Seed_Todays_Plan: false,
    Exclude_Todays_Plan: false,
    Lead_Days: 0,
    Lag_Days: 0,
    Allow_Manual_ADO_Dispatch: false,
    Exclude_Todays_Worksets_From_ADO_Plan_Library: true,
    Exclude_Todays_Workset_From_Historical_Day_Averages: true,
    Territory_Moves_Began: null,
    updated_by: 'system',
    updated_at: new Date().toISOString()
  },
  {
    id: uuid(),
    date: '2025-02-17',
    name: "Washington's Birthday",
    SOD_Type: 'Federal Holiday',
    Is_Op_Day: false,
    Is_SOD: true,
    Plan_Type: 'SOD',
    Seed_Todays_Plan: false,
    Exclude_Todays_Plan: false,
    Lead_Days: 0,
    Lag_Days: 0,
    Allow_Manual_ADO_Dispatch: false,
    Exclude_Todays_Worksets_From_ADO_Plan_Library: true,
    Exclude_Todays_Workset_From_Historical_Day_Averages: true,
    Territory_Moves_Began: null,
    updated_by: 'system',
    updated_at: new Date().toISOString()
  },
  {
    id: uuid(),
    date: '2025-05-26',
    name: 'Memorial Day',
    SOD_Type: 'Federal Holiday',
    Is_Op_Day: false,
    Is_SOD: true,
    Plan_Type: 'SOD',
    Seed_Todays_Plan: false,
    Exclude_Todays_Plan: false,
    Lead_Days: 0,
    Lag_Days: 0,
    Allow_Manual_ADO_Dispatch: false,
    Exclude_Todays_Worksets_From_ADO_Plan_Library: true,
    Exclude_Todays_Workset_From_Historical_Day_Averages: true,
    Territory_Moves_Began: null,
    updated_by: 'system',
    updated_at: new Date().toISOString()
  },
  {
    id: uuid(),
    date: '2025-06-19',
    name: 'Juneteenth National Independence Day',
    SOD_Type: 'Federal Holiday',
    Is_Op_Day: false,
    Is_SOD: true,
    Plan_Type: 'SOD',
    Seed_Todays_Plan: false,
    Exclude_Todays_Plan: false,
    Lead_Days: 0,
    Lag_Days: 0,
    Allow_Manual_ADO_Dispatch: false,
    Exclude_Todays_Worksets_From_ADO_Plan_Library: true,
    Exclude_Todays_Workset_From_Historical_Day_Averages: true,
    Territory_Moves_Began: null,
    updated_by: 'system',
    updated_at: new Date().toISOString()
  },
  {
    id: uuid(),
    date: '2025-07-04',
    name: 'Independence Day',
    SOD_Type: 'Federal Holiday',
    Is_Op_Day: false,
    Is_SOD: true,
    Plan_Type: 'SOD',
    Seed_Todays_Plan: false,
    Exclude_Todays_Plan: false,
    Lead_Days: 0,
    Lag_Days: 0,
    Allow_Manual_ADO_Dispatch: false,
    Exclude_Todays_Worksets_From_ADO_Plan_Library: true,
    Exclude_Todays_Workset_From_Historical_Day_Averages: true,
    Territory_Moves_Began: null,
    updated_by: 'system',
    updated_at: new Date().toISOString()
  },
  {
    id: uuid(),
    date: '2025-09-01',
    name: 'Labor Day',
    SOD_Type: 'Federal Holiday',
    Is_Op_Day: false,
    Is_SOD: true,
    Plan_Type: 'SOD',
    Seed_Todays_Plan: false,
    Exclude_Todays_Plan: false,
    Lead_Days: 0,
    Lag_Days: 0,
    Allow_Manual_ADO_Dispatch: false,
    Exclude_Todays_Worksets_From_ADO_Plan_Library: true,
    Exclude_Todays_Workset_From_Historical_Day_Averages: true,
    Territory_Moves_Began: null,
    updated_by: 'system',
    updated_at: new Date().toISOString()
  },
  {
    id: uuid(),
    date: '2025-10-13',
    name: 'Columbus Day',
    SOD_Type: 'Federal Holiday',
    Is_Op_Day: false,
    Is_SOD: true,
    Plan_Type: 'SOD',
    Seed_Todays_Plan: false,
    Exclude_Todays_Plan: false,
    Lead_Days: 0,
    Lag_Days: 0,
    Allow_Manual_ADO_Dispatch: false,
    Exclude_Todays_Worksets_From_ADO_Plan_Library: true,
    Exclude_Todays_Workset_From_Historical_Day_Averages: true,
    Territory_Moves_Began: null,
    updated_by: 'system',
    updated_at: new Date().toISOString()
  },
  {
    id: uuid(),
    date: '2025-11-11',
    name: 'Veterans Day',
    SOD_Type: 'Federal Holiday',
    Is_Op_Day: false,
    Is_SOD: true,
    Plan_Type: 'SOD',
    Seed_Todays_Plan: false,
    Exclude_Todays_Plan: false,
    Lead_Days: 0,
    Lag_Days: 0,
    Allow_Manual_ADO_Dispatch: false,
    Exclude_Todays_Worksets_From_ADO_Plan_Library: true,
    Exclude_Todays_Workset_From_Historical_Day_Averages: true,
    Territory_Moves_Began: null,
    updated_by: 'system',
    updated_at: new Date().toISOString()
  },
  {
    id: uuid(),
    date: '2025-11-27',
    name: 'Thanksgiving Day',
    SOD_Type: 'Federal Holiday',
    Is_Op_Day: false,
    Is_SOD: true,
    Plan_Type: 'SOD',
    Seed_Todays_Plan: false,
    Exclude_Todays_Plan: false,
    Lead_Days: 2,
    Lag_Days: 2,
    Allow_Manual_ADO_Dispatch: false,
    Exclude_Todays_Worksets_From_ADO_Plan_Library: true,
    Exclude_Todays_Workset_From_Historical_Day_Averages: true,
    Territory_Moves_Began: null,
    updated_by: 'system',
    updated_at: new Date().toISOString()
  },
  {
    id: uuid(),
    date: '2025-12-25',
    name: 'Christmas Day',
    SOD_Type: 'Federal Holiday',
    Is_Op_Day: false,
    Is_SOD: true,
    Plan_Type: 'SOD',
    Seed_Todays_Plan: false,
    Exclude_Todays_Plan: false,
    Lead_Days: 0,
    Lag_Days: 0,
    Allow_Manual_ADO_Dispatch: false,
    Exclude_Todays_Worksets_From_ADO_Plan_Library: true,
    Exclude_Todays_Workset_From_Historical_Day_Averages: true,
    Territory_Moves_Began: null,
    updated_by: 'system',
    updated_at: new Date().toISOString()
  }
];


// ---------- Preset rules ----------
function presetApply(preset: Preset, rec: HolidayRow) {
  const r: HolidayRow = { ...rec };
  const lock = new Set<keyof HolidayRow>();
  const lockField = (k: keyof HolidayRow) => lock.add(k);

  if (preset === 'None') return { rec: r, lock };

  if (preset === 'Non-Op Day' || preset === 'Federal (Is_Op=false)') {
    r.Is_Op_Day = false; lockField('Is_Op_Day');
    r.Is_SOD = true;
    r.Seed_Todays_Plan = false; lockField('Seed_Todays_Plan');
    r.Exclude_Todays_Plan = false;
    r.Exclude_Todays_Worksets_From_ADO_Plan_Library = true; lockField('Exclude_Todays_Worksets_From_ADO_Plan_Library');
    r.Exclude_Todays_Workset_From_Historical_Day_Averages = true; lockField('Exclude_Todays_Workset_From_Historical_Day_Averages');
    if (r.Plan_Type === 'Normal') r.Plan_Type = 'SOD';
  }

  if (preset === 'Federal (Is_Op=true)' || preset === 'Commercial Holiday') {
    r.Is_Op_Day = true; lockField('Is_Op_Day');
    r.Is_SOD = true;
    r.Seed_Todays_Plan = true; lockField('Seed_Todays_Plan');
    r.Exclude_Todays_Plan = true; lockField('Exclude_Todays_Plan');
    r.Exclude_Todays_Worksets_From_ADO_Plan_Library = true; lockField('Exclude_Todays_Worksets_From_ADO_Plan_Library');
    r.Exclude_Todays_Workset_From_Historical_Day_Averages = true; lockField('Exclude_Todays_Workset_From_Historical_Day_Averages');
    r.Plan_Type = 'SOD';
  }

  if (r.Exclude_Todays_Plan) {
    r.Exclude_Todays_Worksets_From_ADO_Plan_Library = true; lockField('Exclude_Todays_Worksets_From_ADO_Plan_Library');
    r.Exclude_Todays_Workset_From_Historical_Day_Averages = true; lockField('Exclude_Todays_Workset_From_Historical_Day_Averages');
  }

  if (!r.Is_Op_Day) {
    r.Allow_Manual_ADO_Dispatch = false; lockField('Allow_Manual_ADO_Dispatch');
    if (r.Plan_Type === 'Normal') r.Plan_Type = 'SOD';
  }

  return { rec: r, lock };
}

// ---------- Validation / Conflicts ----------
function validators(r: HolidayRow): { field: keyof HolidayRow | 'date'; message: string }[] {
  const errors: { field: keyof HolidayRow | 'date'; message: string }[] = [];
  if (!r.date) errors.push({ field: 'date', message: 'Date is required.' });
  if (!r.name || r.name.trim().length < 3 || r.name.length > 80)
    errors.push({ field: 'name', message: 'Name must be 3–80 characters.' });
  if (r.Lead_Days < 0 || r.Lead_Days > 4)
    errors.push({ field: 'Lead_Days', message: 'Lead_Days must be between 0 and 4.' });
  if (r.Lag_Days < 0 || r.Lag_Days > 4)
    errors.push({ field: 'Lag_Days', message: 'Lag_Days must be between 0 and 4.' });
  if (!r.Is_Op_Day && r.Plan_Type === 'Normal')
    errors.push({ field: 'Plan_Type', message: 'Plan_Type cannot be Normal when Is_Op_Day is false.' });
  if (r.SOD_Type && !r.Is_SOD)
    errors.push({ field: 'Is_SOD', message: 'Is_SOD must be true when SOD_Type is set.' });
  return errors;
}

function computeConflicts(current: HolidayRow | null, rows: HolidayRow[]) {
  const list: { date: string; name: string; incompatible: boolean }[] = [];
  if (!current) return list;
  const base = new Date(current.date);
  const affect = new Set<string>();
  for (let i = 1; i <= current.Lead_Days; i++) {
    affect.add(toISO(new Date(base.getTime() - i * 86400000)));
  }
  for (let i = 1; i <= current.Lag_Days; i++) {
    affect.add(toISO(new Date(base.getTime() + i * 86400000)));
  }
  rows.forEach(r => {
    if (r.id === current.id) return;
    if (affect.has(r.date)) {
      const incompatible =
        r.Seed_Todays_Plan !== current.Seed_Todays_Plan || r.Is_Op_Day !== current.Is_Op_Day;
      list.push({ date: r.date, name: r.name, incompatible });
    }
  });
  return list.sort((a, b) => a.date.localeCompare(b.date));
}

@Component({
  selector: 'app-holiday-sod-calendar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div style="padding:1.5rem; font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;">
      <header style="display:flex; align-items:center; justify-content:space-between; margin-bottom:1rem;">
        <div>
          <h1 style="font-size:1.25rem; font-weight:600;">Holiday &amp; SOD Calendar</h1>
          <p style="font-size:0.75rem; color:#6b7280;">Standalone Angular mock – no backend.</p>
        </div>
        <div style="display:flex; gap:0.5rem;">
          <button type="button" (click)="addNew()" style="padding:0.5rem 0.75rem; border-radius:0.375rem; border:none; background:#2563eb; color:white; cursor:pointer;">
            Add Holiday/SOD
          </button>
          <button type="button" style="padding:0.5rem 0.75rem; border-radius:0.375rem; border:1px solid #d1d5db; background:white; cursor:pointer;">
            Export CSV
          </button>
        </div>
      </header>

      <!-- Filter bar -->
      <section style="margin-bottom:0.75rem; background:white; border:1px solid #e5e7eb; border-radius:0.5rem; padding:0.75rem;">
        <label style="font-size:0.75rem; color:#6b7280; margin-right:0.5rem;">Filter by SOD_Type:</label>
        <select [(ngModel)]="filterType" style="border:1px solid #d1d5db; border-radius:0.375rem; padding:0.25rem 0.5rem;">
          <option value="All">All</option>
          <option value="Non-op">Non-op</option>
          <option value="Federal Holiday">Federal Holiday</option>
          <option value="Commercial Holiday">Commercial Holiday</option>
        </select>
      </section>

      <!-- Table -->
      <div style="overflow:auto; background:white; border:1px solid #e5e7eb; border-radius:0.5rem;">
        <table style="width:100%; font-size:0.875rem; border-collapse:collapse;">
          <thead style="position:sticky; top:0; background:#f3f4f6; color:#374151;">
            <tr>
              <th *ngFor="let col of columns"
                  (click)="changeSort(col.key)"
                  style="padding:0.5rem 0.75rem; text-align:left; cursor:pointer; white-space:nowrap;">
                {{ col.label }}
                <span *ngIf="sort.key === col.key">
                  {{ sort.dir === 'asc' ? '▲' : '▼' }}
                </span>
              </th>
              <th style="padding:0.5rem 0.75rem;">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let r of filteredRows"
                style="border-top:1px solid #e5e7eb;">
              <td style="padding:0.5rem 0.75rem; font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;">
                {{ fmtDate(r.date) }}
              </td>
              <td style="padding:0.5rem 0.75rem;">{{ r.name }}</td>
              <td style="padding:0.5rem 0.75rem;">{{ r.SOD_Type }}</td>

              <!-- Is_Op_Day toggle -->
              <td style="padding:0.5rem 0.75rem;">
                <button
                  type="button"
                  (click)="toggleRow(r.id, 'Is_Op_Day')"
                  [style.backgroundColor]="r.Is_Op_Day ? '#16a34a' : '#d1d5db'"
                  style="position:relative;width:3rem;height:1.5rem;border-radius:9999px;border:none;cursor:pointer;padding:0;">
                  <span
                    [style.left]="r.Is_Op_Day ? '1.5rem' : '0.25rem'"
                    style="position:absolute;top:0.125rem;width:1.25rem;height:1.25rem;border-radius:9999px;background:white;transition:left 0.15s;">
                  </span>
                </button>
              </td>

              <!-- Is_SOD toggle -->
              <td style="padding:0.5rem 0.75rem;">
                <button
                  type="button"
                  (click)="toggleRow(r.id, 'Is_SOD')"
                  [style.backgroundColor]="r.Is_SOD ? '#16a34a' : '#d1d5db'"
                  style="position:relative;width:3rem;height:1.5rem;border-radius:9999px;border:none;cursor:pointer;padding:0;">
                  <span
                    [style.left]="r.Is_SOD ? '1.5rem' : '0.25rem'"
                    style="position:absolute;top:0.125rem;width:1.25rem;height:1.25rem;border-radius:9999px;background:white;transition:left 0.15s;">
                  </span>
                </button>
              </td>

              <td style="padding:0.5rem 0.75rem;">{{ r.Plan_Type }}</td>

              <!-- Seed_Todays_Plan -->
              <td style="padding:0.5rem 0.75rem;">
                <button
                  type="button"
                  (click)="toggleRow(r.id, 'Seed_Todays_Plan')"
                  [style.backgroundColor]="r.Seed_Todays_Plan ? '#16a34a' : '#d1d5db'"
                  style="position:relative;width:3rem;height:1.5rem;border-radius:9999px;border:none;cursor:pointer;padding:0;">
                  <span
                    [style.left]="r.Seed_Todays_Plan ? '1.5rem' : '0.25rem'"
                    style="position:absolute;top:0.125rem;width:1.25rem;height:1.25rem;border-radius:9999px;background:white;transition:left 0.15s;">
                  </span>
                </button>
              </td>

              <!-- Exclude_Todays_Plan -->
              <td style="padding:0.5rem 0.75rem;">
                <button
                  type="button"
                  (click)="toggleExcludeTodaysPlan(r.id)"
                  [style.backgroundColor]="r.Exclude_Todays_Plan ? '#16a34a' : '#d1d5db'"
                  style="position:relative;width:3rem;height:1.5rem;border-radius:9999px;border:none;cursor:pointer;padding:0;">
                  <span
                    [style.left]="r.Exclude_Todays_Plan ? '1.5rem' : '0.25rem'"
                    style="position:absolute;top:0.125rem;width:1.25rem;height:1.25rem;border-radius:9999px;background:white;transition:left 0.15s;">
                  </span>
                </button>
              </td>

              <td style="padding:0.5rem 0.75rem;">{{ r.Lead_Days }}</td>
              <td style="padding:0.5rem 0.75rem;">{{ r.Lag_Days }}</td>

              <!-- Allow_Manual_ADO_Dispatch -->
              <td style="padding:0.5rem 0.75rem;">
                <button
                  type="button"
                  [disabled]="!r.Is_Op_Day"
                  (click)="r.Is_Op_Day && toggleRow(r.id, 'Allow_Manual_ADO_Dispatch')"
                  [style.backgroundColor]="r.Allow_Manual_ADO_Dispatch ? '#16a34a' : '#d1d5db'"
                  [style.opacity]="r.Is_Op_Day ? '1' : '0.5'"
                  style="position:relative;width:3rem;height:1.5rem;border-radius:9999px;border:none;cursor:pointer;padding:0;">
                  <span
                    [style.left]="r.Allow_Manual_ADO_Dispatch ? '1.5rem' : '0.25rem'"
                    style="position:absolute;top:0.125rem;width:1.25rem;height:1.25rem;border-radius:9999px;background:white;transition:left 0.15s;">
                  </span>
                </button>
              </td>

              <!-- Exclude from Plan Library -->
              <td style="padding:0.5rem 0.75rem;">
                <button
                  type="button"
                  [disabled]="r.Exclude_Todays_Plan"
                  (click)="!r.Exclude_Todays_Plan && toggleRow(r.id, 'Exclude_Todays_Worksets_From_ADO_Plan_Library')"
                  [style.backgroundColor]="r.Exclude_Todays_Worksets_From_ADO_Plan_Library ? '#16a34a' : '#d1d5db'"
                  [style.opacity]="r.Exclude_Todays_Plan ? '0.5' : '1'"
                  style="position:relative;width:3rem;height:1.5rem;border-radius:9999px;border:none;cursor:pointer;padding:0;">
                  <span
                    [style.left]="r.Exclude_Todays_Worksets_From_ADO_Plan_Library ? '1.5rem' : '0.25rem'"
                    style="position:absolute;top:0.125rem;width:1.25rem;height:1.25rem;border-radius:9999px;background:white;transition:left 0.15s;">
                  </span>
                </button>
              </td>

              <!-- Exclude from Historical Averages -->
              <td style="padding:0.5rem 0.75rem;">
                <button
                  type="button"
                  [disabled]="r.Exclude_Todays_Plan"
                  (click)="!r.Exclude_Todays_Plan && toggleRow(r.id, 'Exclude_Todays_Workset_From_Historical_Day_Averages')"
                  [style.backgroundColor]="r.Exclude_Todays_Workset_From_Historical_Day_Averages ? '#16a34a' : '#d1d5db'"
                  [style.opacity]="r.Exclude_Todays_Plan ? '0.5' : '1'"
                  style="position:relative;width:3rem;height:1.5rem;border-radius:9999px;border:none;cursor:pointer;padding:0;">
                  <span
                    [style.left]="r.Exclude_Todays_Workset_From_Historical_Day_Averages ? '1.5rem' : '0.25rem'"
                    style="position:absolute;top:0.125rem;width:1.25rem;height:1.25rem;border-radius:9999px;background:white;transition:left 0.15s;">
                  </span>
                </button>
              </td>

              <!-- Territory Moves Began -->
              <td style="padding:0.5rem 0.75rem;font-size:0.75rem;">
                <span *ngIf="r.Territory_Moves_Began; else noMoves">
                  {{ fmtDate(r.Territory_Moves_Began!) }}
                </span>
                <ng-template #noMoves>
                  <span style="color:#9ca3af;font-style:italic;">N/A</span>
                </ng-template>
              </td>

              <!-- Last Updated -->
              <td style="padding:0.5rem 0.75rem;font-size:0.75rem;color:#6b7280;">
                {{ r.updated_at || '' }} · {{ r.updated_by || '' }}
              </td>

              <!-- Row actions -->
              <td style="padding:0.5rem 0.75rem; white-space:nowrap;">
                <button
                  type="button"
                  (click)="openEdit(r.id)"
                  style="padding:0.25rem 0.5rem;border-radius:0.375rem;border:1px solid #d1d5db;background:white;cursor:pointer;font-size:0.75rem;">
                  Edit
                </button>
              </td>
            </tr>

            <tr *ngIf="filteredRows.length === 0">
              <td [attr.colspan]="columns.length + 1"
                  style="padding:2rem 0.75rem; text-align:center; color:#6b7280;">
                No rows. Try changing the SOD filter or
                <button type="button"
                        (click)="addNew()"
                        style="border:none;background:none;color:#2563eb;cursor:pointer;text-decoration:underline;">
                  add a holiday/SOD
                </button>.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <footer style="margin-top:0.5rem; font-size:0.75rem; color:#6b7280;">
        {{ filteredRows.length }} of {{ rows.length }} rows
      </footer>

      <!-- Edit Drawer -->
      <div *ngIf="drawer.open && draft"
           style="position:fixed; inset:0; z-index:50;">
        <div
          style="position:absolute; inset:0; background:rgba(0,0,0,0.3);"
          (click)="closeEdit()">
        </div>
        <div style="position:absolute; right:0; top:0; height:100%; width:100%; max-width:28rem; background:white; box-shadow:-2px 0 8px rgba(0,0,0,0.15); display:flex; flex-direction:column;">
          <div style="padding:0.75rem 1.5rem; border-bottom:1px solid #e5e7eb; display:flex; align-items:center; justify-content:space-between;">
            <div>
              <h2 style="font-size:1rem; font-weight:600;">
                Edit: {{ draft.name || '(new)' }}
              </h2>
              <p style="font-size:0.75rem; color:#6b7280;">
                {{ fmtDate(draft.date) }} ·
                ADO will {{ draft.Is_Op_Day ? 'operate' : 'not operate' }};
                seed plan: {{ draft.Seed_Todays_Plan ? 'yes' : 'no' }};
                exclude today’s plan: {{ draft.Exclude_Todays_Plan ? 'yes' : 'no' }}.
              </p>
            </div>
            <button type="button"
                    (click)="closeEdit()"
                    style="border:none;background:none;color:#6b7280;font-size:1.25rem;cursor:pointer;">
              ✕
            </button>
          </div>

          <div *ngIf="errors.length > 0"
               style="margin:0.75rem 1.5rem; padding:0.5rem; border-radius:0.375rem; border:1px solid #fecaca; background:#fef2f2; font-size:0.75rem; color:#b91c1c;">
            <strong style="display:block;margin-bottom:0.25rem;">Please fix the following:</strong>
            <ul style="margin-left:1rem; list-style:disc;">
              <li *ngFor="let e of errors">{{ e.message }}</li>
            </ul>
          </div>

          <div style="padding:0.75rem 1.5rem; overflow-y:auto; flex:1; font-size:0.875rem;">
            <!-- Meta -->
            <section style="margin-bottom:1rem;">
              <h3 style="font-size:0.8rem; font-weight:600; color:#374151; margin-bottom:0.25rem;">Meta</h3>
              <div style="display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:0.5rem;">
                <div style="grid-column:1/3; display:flex; align-items:center; gap:0.5rem;" *ngIf="drawer.isNew">
                  <span style="font-size:0.75rem; color:#6b7280;">Use Date Range</span>
                  <button
                    type="button"
                    (click)="useRange = !useRange"
                    [style.backgroundColor]="useRange ? '#16a34a' : '#d1d5db'"
                    style="position:relative;width:3rem;height:1.5rem;border-radius:9999px;border:none;cursor:pointer;padding:0;">
                    <span
                      [style.left]="useRange ? '1.5rem' : '0.25rem'"
                      style="position:absolute;top:0.125rem;width:1.25rem;height:1.25rem;border-radius:9999px;background:white;transition:left 0.15s;">
                    </span>
                  </button>
                </div>

                <div>
                  <label style="display:block;font-size:0.7rem;color:#6b7280;margin-bottom:0.1rem;">
                    {{ useRange && drawer.isNew ? 'Start Date' : 'Date' }}
                  </label>
                  <input type="date"
                         [(ngModel)]="draft.date"
                         style="width:100%;border:1px solid #d1d5db;border-radius:0.375rem;padding:0.25rem 0.375rem;">
                </div>

                <div *ngIf="useRange && drawer.isNew">
                  <label style="display:block;font-size:0.7rem;color:#6b7280;margin-bottom:0.1rem;">End Date</label>
                  <input type="date"
                         [(ngModel)]="dateEnd"
                         style="width:100%;border:1px solid #d1d5db;border-radius:0.375rem;padding:0.25rem 0.375rem;">
                </div>

                <div>
                  <label style="display:block;font-size:0.7rem;color:#6b7280;margin-bottom:0.1rem;">Name</label>
                  <input type="text"
                         [(ngModel)]="draft.name"
                         placeholder="Holiday name"
                         style="width:100%;border:1px solid #d1d5db;border-radius:0.375rem;padding:0.25rem 0.375rem;">
                </div>

                <div>
                  <label style="display:block;font-size:0.7rem;color:#6b7280;margin-bottom:0.1rem;">SOD_Type</label>
                  <select [(ngModel)]="draft.SOD_Type"
                          style="width:100%;border:1px solid #d1d5db;border-radius:0.375rem;padding:0.25rem 0.375rem;">
                    <option value="Non-op">Non-op</option>
                    <option value="Federal Holiday">Federal Holiday</option>
                    <option value="Commercial Holiday">Commercial Holiday</option>
                  </select>
                </div>

                <div>
                  <label style="display:block;font-size:0.7rem;color:#6b7280;margin-bottom:0.1rem;">Preset</label>
                  <select [(ngModel)]="preset"
                          (change)="onPresetChange()"
                          style="width:100%;border:1px solid #d1d5db;border-radius:0.375rem;padding:0.25rem 0.375rem;">
                    <option *ngFor="let p of presets" [ngValue]="p">
                      {{ p }}
                    </option>
                  </select>
                </div>
              </div>
              <p *ngIf="useRange && drawer.isNew" style="margin-top:0.25rem;font-size:0.7rem;color:#6b7280;">
                Saving will create one record per day from the start date to the end date (inclusive).
              </p>
            </section>

            <!-- Operating Flags -->
            <section style="margin-bottom:1rem;">
              <h3 style="font-size:0.8rem; font-weight:600; color:#374151; margin-bottom:0.25rem;">Operating Flags</h3>
              <div style="display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:0.5rem;">
                <div style="display:flex; align-items:center; justify-content:space-between;">
                  <span>Is_Op_Day</span>
                  <button
                    type="button"
                    (click)="setDraftField('Is_Op_Day', !draft.Is_Op_Day)"
                    [style.backgroundColor]="draft.Is_Op_Day ? '#16a34a' : '#d1d5db'"
                    style="position:relative;width:3rem;height:1.5rem;border-radius:9999px;border:none;cursor:pointer;padding:0;">
                    <span
                      [style.left]="draft.Is_Op_Day ? '1.5rem' : '0.25rem'"
                      style="position:absolute;top:0.125rem;width:1.25rem;height:1.25rem;border-radius:9999px;background:white;transition:left 0.15s;">
                    </span>
                  </button>
                </div>

                <div style="display:flex; align-items:center; justify-content:space-between;">
                  <span>Is_SOD</span>
                  <button
                    type="button"
                    (click)="setDraftField('Is_SOD', !draft.Is_SOD)"
                    [style.backgroundColor]="draft.Is_SOD ? '#16a34a' : '#d1d5db'"
                    style="position:relative;width:3rem;height:1.5rem;border-radius:9999px;border:none;cursor:pointer;padding:0;">
                    <span
                      [style.left]="draft.Is_SOD ? '1.5rem' : '0.25rem'"
                      style="position:absolute;top:0.125rem;width:1.25rem;height:1.25rem;border-radius:9999px;background:white;transition:left 0.15s;">
                    </span>
                  </button>
                </div>

                <div style="grid-column:1/3;">
                  <label style="display:block;font-size:0.7rem;color:#6b7280;margin-bottom:0.1rem;">Plan_Type</label>
                  <select [(ngModel)]="draft.Plan_Type"
                          style="width:100%;border:1px solid #d1d5db;border-radius:0.375rem;padding:0.25rem 0.375rem;">
                    <option *ngFor="let o of planTypeOptions"
                            [ngValue]="o"
                            [disabled]="!draft.Is_Op_Day && o === 'Normal'">
                      {{ o }}
                    </option>
                  </select>
                </div>
              </div>
            </section>

            <!-- Seeding & Exclusion -->
            <section style="margin-bottom:1rem;">
              <h3 style="font-size:0.8rem; font-weight:600; color:#374151; margin-bottom:0.25rem;">Seeding &amp; Exclusion</h3>
              <div style="display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:0.5rem;">
                <div style="display:flex; align-items:center; justify-content:space-between;">
                  <span>Seed_Todays_Plan</span>
                  <button
                    type="button"
                    (click)="setDraftField('Seed_Todays_Plan', !draft.Seed_Todays_Plan)"
                    [style.backgroundColor]="draft.Seed_Todays_Plan ? '#16a34a' : '#d1d5db'"
                    style="position:relative;width:3rem;height:1.5rem;border-radius:9999px;border:none;cursor:pointer;padding:0;">
                    <span
                      [style.left]="draft.Seed_Todays_Plan ? '1.5rem' : '0.25rem'"
                      style="position:absolute;top:0.125rem;width:1.25rem;height:1.25rem;border-radius:9999px;background:white;transition:left 0.15s;">
                    </span>
                  </button>
                </div>

                <div style="display:flex; align-items:center; justify-content:space-between;">
                  <span>Exclude_Todays_Plan</span>
                  <button
                    type="button"
                    (click)="setDraftField('Exclude_Todays_Plan', !draft.Exclude_Todays_Plan)"
                    [style.backgroundColor]="draft.Exclude_Todays_Plan ? '#16a34a' : '#d1d5db'"
                    style="position:relative;width:3rem;height:1.5rem;border-radius:9999px;border:none;cursor:pointer;padding:0;">
                    <span
                      [style.left]="draft.Exclude_Todays_Plan ? '1.5rem' : '0.25rem'"
                      style="position:absolute;top:0.125rem;width:1.25rem;height:1.25rem;border-radius:9999px;background:white;transition:left 0.15s;">
                    </span>
                  </button>
                </div>

                <div style="display:flex; align-items:center; justify-content:space-between;">
                  <span>Excl. From Plan Library</span>
                  <button
                    type="button"
                    (click)="setDraftField('Exclude_Todays_Worksets_From_ADO_Plan_Library', !draft.Exclude_Todays_Worksets_From_ADO_Plan_Library)"
                    [style.backgroundColor]="draft.Exclude_Todays_Worksets_From_ADO_Plan_Library ? '#16a34a' : '#d1d5db'"
                    style="position:relative;width:3rem;height:1.5rem;border-radius:9999px;border:none;cursor:pointer;padding:0;">
                    <span
                      [style.left]="draft.Exclude_Todays_Worksets_From_ADO_Plan_Library ? '1.5rem' : '0.25rem'"
                      style="position:absolute;top:0.125rem;width:1.25rem;height:1.25rem;border-radius:9999px;background:white;transition:left 0.15s;">
                    </span>
                  </button>
                </div>

                <div style="display:flex; align-items:center; justify-content:space-between;">
                  <span>Excl. From Hist. Avgs</span>
                  <button
                    type="button"
                    (click)="setDraftField('Exclude_Todays_Workset_From_Historical_Day_Averages', !draft.Exclude_Todays_Workset_From_Historical_Day_Averages)"
                    [style.backgroundColor]="draft.Exclude_Todays_Workset_From_Historical_Day_Averages ? '#16a34a' : '#d1d5db'"
                    style="position:relative;width:3rem;height:1.5rem;border-radius:9999px;border:none;cursor:pointer;padding:0;">
                    <span
                      [style.left]="draft.Exclude_Todays_Workset_From_Historical_Day_Averages ? '1.5rem' : '0.25rem'"
                      style="position:absolute;top:0.125rem;width:1.25rem;height:1.25rem;border-radius:9999px;background:white;transition:left 0.15s;">
                    </span>
                  </button>
                </div>
              </div>
            </section>

            <!-- Lead / Lag -->
            <section style="margin-bottom:1rem;">
              <h3 style="font-size:0.8rem; font-weight:600; color:#374151; margin-bottom:0.25rem;">Lead / Lag</h3>

              <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:0.5rem;">
                <span>Lead_Days</span>
                <div style="display:flex; align-items:center; gap:0.25rem;">
                  <button type="button"
                          (click)="adjustLeadDays(-1)"
                          [disabled]="draft.Lead_Days <= 0"
                          style="padding:0.25rem 0.5rem;border-radius:0.375rem;border:1px solid #d1d5db;background:white;cursor:pointer;">
                    -
                  </button>
                  <span style="width:1.5rem; text-align:center;">{{ draft.Lead_Days }}</span>
                  <button type="button"
                          (click)="adjustLeadDays(1)"
                          [disabled]="draft.Lead_Days >= 4"
                          style="padding:0.25rem 0.5rem;border-radius:0.375rem;border:1px solid #d1d5db;background:white;cursor:pointer;">
                    +
                  </button>
                </div>
              </div>

              <div style="display:flex; align-items:center; justify-content:space-between;">
                <span>Lag_Days</span>
                <div style="display:flex; align-items:center; gap:0.25rem;">
                  <button type="button"
                          (click)="adjustLagDays(-1)"
                          [disabled]="draft.Lag_Days <= 0"
                          style="padding:0.25rem 0.5rem;border-radius:0.375rem;border:1px solid #d1d5db;background:white;cursor:pointer;">
                    -
                  </button>
                  <span style="width:1.5rem; text-align:center;">{{ draft.Lag_Days }}</span>
                  <button type="button"
                          (click)="adjustLagDays(1)"
                          [disabled]="draft.Lag_Days >= 4"
                          style="padding:0.25rem 0.5rem;border-radius:0.375rem;border:1px solid #d1d5db;background:white;cursor:pointer;">
                    +
                  </button>
                </div>
              </div>

              <div *ngIf="conflicts.length > 0"
                   style="margin-top:0.5rem;border:1px solid #fde68a;border-radius:0.375rem;padding:0.25rem 0.5rem;background:#fffbeb;font-size:0.75rem;">
                <div style="font-weight:500;color:#92400e;margin-bottom:0.25rem;">Lead/Lag overlaps</div>
                <ul style="margin-left:1rem;list-style:disc;color:#92400e;">
                  <li *ngFor="let c of conflicts">
                    <span style="font-family:ui-monospace;">{{ c.date }}</span> — {{ c.name }}
                    <strong *ngIf="c.incompatible" style="color:#b91c1c;">(incompatible)</strong>
                  </li>
                </ul>
              </div>
            </section>

            <!-- Dispatch & Territory -->
            <section style="margin-bottom:1rem;">
              <h3 style="font-size:0.8rem; font-weight:600; color:#374151; margin-bottom:0.25rem;">Dispatch &amp; Territory</h3>
              <div style="display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:0.5rem;">
                <div style="display:flex; align-items:center; justify-content:space-between;">
                  <span>Allow_Manual_ADO_Dispatch</span>
                  <button
                    type="button"
                    [disabled]="!draft.Is_Op_Day"
                    (click)="draft.Is_Op_Day && setDraftField('Allow_Manual_ADO_Dispatch', !draft.Allow_Manual_ADO_Dispatch)"
                    [style.backgroundColor]="draft.Allow_Manual_ADO_Dispatch ? '#16a34a' : '#d1d5db'"
                    [style.opacity]="draft.Is_Op_Day ? '1' : '0.5'"
                    style="position:relative;width:3rem;height:1.5rem;border-radius:9999px;border:none;cursor:pointer;padding:0;">
                    <span
                      [style.left]="draft.Allow_Manual_ADO_Dispatch ? '1.5rem' : '0.25rem'"
                      style="position:absolute;top:0.125rem;width:1.25rem;height:1.25rem;border-radius:9999px;background:white;transition:left 0.15s;">
                    </span>
                  </button>
                </div>

                <div>
                  <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:0.25rem;">
                    <span>Territory_Moves_Began</span>
                    <button type="button"
                            (click)="clearTerritoryMovesBegan()"
                            style="padding:0.15rem 0.35rem;font-size:0.7rem;border-radius:0.375rem;border:1px solid #d1d5db;background:white;cursor:pointer;">
                      Set N/A
                    </button>
                  </div>
                  <input
                    type="date"
                    [ngModel]="draft.Territory_Moves_Began || ''"
                    (ngModelChange)="setTerritoryMovesBegan($event)"
                    style="width:100%;border:1px solid #d1d5db;border-radius:0.375rem;padding:0.25rem 0.375rem;font-size:0.8rem;">
                  <p style="margin-top:0.15rem;font-size:0.7rem;color:#6b7280;">
                    {{
                      draft.Territory_Moves_Began
                        ? ('Territory moves began on ' + fmtDate(draft.Territory_Moves_Began))
                        : 'N/A – no territory moves recorded.'
                    }}
                  </p>
                </div>
              </div>
            </section>

            <!-- Advanced -->
            <section>
              <h3 style="font-size:0.8rem; font-weight:600; color:#374151; margin-bottom:0.25rem;">Advanced</h3>
              <label style="display:block;font-size:0.7rem;color:#6b7280;margin-bottom:0.1rem;">SOD_Type_Detail</label>
              <input type="text"
                     [(ngModel)]="draft.SOD_Type_Detail"
                     maxlength="120"
                     placeholder="Optional details (0–120 chars)"
                     style="width:100%;border:1px solid #d1d5db;border-radius:0.375rem;padding:0.25rem 0.375rem;">
              <p style="margin-top:0.25rem;font-size:0.7rem;color:#6b7280;">
                <strong>Outcome:</strong>
                ADO will {{ draft.Is_Op_Day ? 'operate' : 'not operate' }};
                seed plan: {{ draft.Seed_Todays_Plan ? 'yes' : 'no' }};
                exclude today’s plan: {{ draft.Exclude_Todays_Plan ? 'yes' : 'no' }}.
              </p>
            </section>
          </div>

          <div style="border-top:1px solid #e5e7eb; padding:0.5rem 1.5rem; display:flex; justify-content:space-between;">
            <button type="button"
                    (click)="closeEdit()"
                    style="padding:0.5rem 0.75rem;border-radius:0.375rem;border:1px solid #d1d5db;background:white;cursor:pointer;">
              Cancel
            </button>
            <button type="button"
                    (click)="saveDraft()"
                    style="padding:0.5rem 0.75rem;border-radius:0.375rem;border:none;background:#2563eb;color:white;cursor:pointer;">
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class HolidaySodCalendarComponent {
  rows: HolidayRow[] = [...seedData];

  sort: { key: keyof HolidayRow; dir: 'asc' | 'desc' } = {
    key: 'date',
    dir: 'asc'
  };

  filterType: SODType | 'All' = 'All';

  columns: { key: keyof HolidayRow; label: string }[] = [
    { key: 'date', label: 'Date' },
    { key: 'name', label: 'Name' },
    { key: 'SOD_Type', label: 'SOD_Type' },
    { key: 'Is_Op_Day', label: 'Is_Op_Day' },
    { key: 'Is_SOD', label: 'Is_SOD' },
    { key: 'Plan_Type', label: 'Plan_Type' },
    { key: 'Seed_Todays_Plan', label: 'Seed' },
    { key: 'Exclude_Todays_Plan', label: 'Exclude Plan' },
    { key: 'Lead_Days', label: 'Lead' },
    { key: 'Lag_Days', label: 'Lag' },
    { key: 'Allow_Manual_ADO_Dispatch', label: 'Manual Dispatch' },
    { key: 'Exclude_Todays_Worksets_From_ADO_Plan_Library', label: 'Excl. Library' },
    { key: 'Exclude_Todays_Workset_From_Historical_Day_Averages', label: 'Excl. Avgs' },
    { key: 'Territory_Moves_Began', label: 'Territory Moves Began' },
    { key: 'updated_at', label: 'Last Updated' }
  ];

  presets: Preset[] = [
    'None',
    'Non-Op Day',
    'Federal (Is_Op=false)',
    'Federal (Is_Op=true)',
    'Commercial Holiday'
  ];

  planTypeOptions: PlanType[] = ['Normal', 'SOD', 'Recovery', 'Custom'];

  drawer = { open: false, id: null as string | null, isNew: false };

  draft: HolidayRow | null = null;
  preset: Preset = 'None';
  errors: { field: keyof HolidayRow | 'date'; message: string }[] = [];
  useRange = false;
  dateEnd: string | null = null;
  conflicts: { date: string; name: string; incompatible: boolean }[] = [];

  get filteredRows(): HolidayRow[] {
    const sorted = [...this.rows].sort((a, b) => {
      const av: any = a[this.sort.key];
      const bv: any = b[this.sort.key];
      let cmp = 0;
      if (this.sort.key === 'date') cmp = a.date.localeCompare(b.date);
      else if (typeof av === 'string' && typeof bv === 'string') cmp = av.localeCompare(bv);
      else if (typeof av === 'number' && typeof bv === 'number') cmp = av - bv;
      else cmp = String(av).localeCompare(String(bv));
      return this.sort.dir === 'asc' ? cmp : -cmp;
    });

    return sorted.filter(r => {
      const matchType = this.filterType === 'All' || r.SOD_Type === this.filterType;
      return matchType;
    });
  }

  fmtDate(d: string) {
    return fmt(d);
  }

  changeSort(key: keyof HolidayRow) {
    if (this.sort.key === key) {
      this.sort = { key, dir: this.sort.dir === 'asc' ? 'desc' : 'asc' };
    } else {
      this.sort = { key, dir: 'asc' };
    }
  }

  private normalizeRow(r: HolidayRow): HolidayRow {
    const updated = { ...r };

    if (updated.Exclude_Todays_Plan) {
      updated.Exclude_Todays_Worksets_From_ADO_Plan_Library = true;
      updated.Exclude_Todays_Workset_From_Historical_Day_Averages = true;
    }

    if (!updated.Is_Op_Day) {
      updated.Allow_Manual_ADO_Dispatch = false;
      if (updated.Plan_Type === 'Normal') updated.Plan_Type = 'SOD';
    }

    return updated;
  }

  toggleRow<K extends keyof HolidayRow>(id: string, field: K) {
    const now = new Date().toISOString();
    this.rows = this.rows.map(r => {
      if (r.id !== id) return r;
      const updated: HolidayRow = this.normalizeRow({
        ...r,
        [field]: !r[field]
      } as HolidayRow);
      return { ...updated, updated_by: 'you', updated_at: now };
    });
  }

  toggleExcludeTodaysPlan(id: string) {
    const now = new Date().toISOString();
    this.rows = this.rows.map(r => {
      if (r.id !== id) return r;
      const v = !r.Exclude_Todays_Plan;
      const updated = this.normalizeRow({
        ...r,
        Exclude_Todays_Plan: v
      });
      return { ...updated, updated_by: 'you', updated_at: now };
    });
  }

  addNew() {
    const todayISO = toISO(new Date());
    const newRow: HolidayRow = this.normalizeRow({
      id: uuid(),
      date: todayISO,
      name: 'New SOD',
      SOD_Type: 'Commercial Holiday',
      Is_Op_Day: true,
      Is_SOD: true,
      Plan_Type: 'SOD',
      SOD_Type_Detail: '',
      Seed_Todays_Plan: true,
      Exclude_Todays_Plan: false,
      Lead_Days: 0,
      Lag_Days: 0,
      Allow_Manual_ADO_Dispatch: true,
      Exclude_Todays_Worksets_From_ADO_Plan_Library: true,
      Exclude_Todays_Workset_From_Historical_Day_Averages: true,
      Territory_Moves_Began: null,
      updated_by: 'you',
      updated_at: new Date().toISOString()
    });

    this.rows = [newRow, ...this.rows];
    this.drawer = { open: true, id: newRow.id, isNew: true };
    this.initDraft(newRow);
  }

  openEdit(id: string) {
    const rec = this.rows.find(r => r.id === id);
    if (!rec) return;
    this.drawer = { open: true, id, isNew: false };
    this.initDraft(rec);
  }

  closeEdit() {
    this.drawer = { open: false, id: null, isNew: false };
    this.draft = null;
    this.errors = [];
    this.useRange = false;
    this.dateEnd = null;
    this.conflicts = [];
    this.preset = 'None';
  }

  // ----- Edit drawer helpers -----
  initDraft(rec: HolidayRow) {
    this.draft = { ...rec };
    this.preset = 'None';
    this.errors = [];
    this.useRange = false;
    this.dateEnd = rec.date;
    this.conflicts = computeConflicts(this.draft, this.rows);
  }

  setDraftField<K extends keyof HolidayRow>(field: K, value: HolidayRow[K]) {
    if (!this.draft) return;
    const normalized = this.normalizeRow({
      ...this.draft,
      [field]: value
    } as HolidayRow);
    this.draft = normalized;
    this.conflicts = computeConflicts(this.draft, this.rows);
  }

  onPresetChange() {
    if (!this.draft) return;
    const { rec } = presetApply(this.preset, this.draft);
    this.draft = this.normalizeRow(rec);
    this.conflicts = computeConflicts(this.draft, this.rows);
  }

  setTerritoryMovesBegan(value: string) {
    if (!this.draft) return;
    const v = value && value.trim().length > 0 ? value : null;
    this.setDraftField('Territory_Moves_Began', v as any);
  }

  clearTerritoryMovesBegan() {
    if (!this.draft) return;
    this.setDraftField('Territory_Moves_Began', null as any);
  }

  adjustLeadDays(delta: number) {
    if (!this.draft) return;
    const next = Math.min(4, Math.max(0, this.draft.Lead_Days + delta));
    this.setDraftField('Lead_Days', next as any);
  }

  adjustLagDays(delta: number) {
    if (!this.draft) return;
    const next = Math.min(4, Math.max(0, this.draft.Lag_Days + delta));
    this.setDraftField('Lag_Days', next as any);
  }

  saveDraft() {
    if (!this.draft) return;
    const draft = this.draft;
    const errs = validators(draft);

    const start = new Date(draft.date);
    const end = new Date(this.dateEnd || draft.date);
    const daysBetween = (a: Date, b: Date) =>
      Math.round((b.getTime() - a.getTime()) / 86400000);

    if (this.drawer.isNew && this.useRange) {
      if (!this.dateEnd) errs.push({ field: 'date', message: 'End date is required when using a range.' });
      if (this.dateEnd && end < start)
        errs.push({ field: 'date', message: 'End date must be on or after start date.' });
      if (this.dateEnd && end >= start) {
        const span = Array.from(
          { length: daysBetween(start, end) + 1 },
          (_, i) => toISO(new Date(start.getTime() + i * 86400000))
        );
        const conflict = span.find(d => this.rows.some(r => r.date === d));
        if (conflict) errs.push({ field: 'date', message: `A record already exists on ${conflict}.` });
      }
    } else {
      const dupe = this.rows.find(r => r.date === draft.date && r.id !== draft.id);
      if (dupe) errs.push({ field: 'date', message: 'This date already has a configuration.' });
    }

    if (this.conflicts.some(c => c.incompatible)) {
      errs.push({
        field: 'Lead_Days',
        message: 'Lead/Lag overlaps a conflicting date.'
      });
    }

    this.errors = errs;
    if (errs.length > 0) return;

    const now = new Date().toISOString();

    if (this.drawer.isNew && this.useRange && this.dateEnd) {
      const span = Array.from(
        { length: daysBetween(start, end) + 1 },
        (_, i) => toISO(new Date(start.getTime() + i * 86400000))
      );
      const batch = span.map(d => ({
        ...draft,
        id: uuid(),
        date: d,
        updated_by: 'you',
        updated_at: now
      }));
      this.rows = [...batch, ...this.rows.filter(x => x.id !== draft.id)];
    } else {
      this.rows = this.rows.map(r =>
        r.id === draft.id ? { ...draft, updated_by: 'you', updated_at: now } : r
      );
    }

    this.closeEdit();
  }
}
