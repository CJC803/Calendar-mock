import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { HolidaySodCalendarComponent } from './holiday-sod-calendar.component';

bootstrapApplication(HolidaySodCalendarComponent, {
  providers: [importProvidersFrom(CommonModule, FormsModule)],
}).catch(err => console.error(err));

