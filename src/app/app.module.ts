import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import {ButtonModule} from "primeng/button";
import {FormsModule} from "@angular/forms";
import { provideHttpClient, withInterceptorsFromDi } from "@angular/common/http";
import { ManageGroupDialogComponent } from './manage-group-dialog/manage-group-dialog.component';
import {DialogModule} from "primeng/dialog";
import {AutoCompleteModule} from "primeng/autocomplete";
import {ListboxModule} from "primeng/listbox";
import {CheckboxModule} from "primeng/checkbox";
import {CardModule} from "primeng/card";
import {TableModule} from "primeng/table";
import {ChartModule} from "primeng/chart";
import {TakeoverSummaryDialogComponent} from "./takeover-summary-dialog/takeover-summary-dialog.component";
import { TakeoverDialogComponent } from './takeover-dialog/takeover-dialog.component';
import { HelpDialogComponent } from './help-dialog/help-dialog.component';
import {providePrimeNG} from "primeng/config";
import {TooltipModule} from "primeng/tooltip";
import { DonateDialogComponent } from './donate-dialog/donate-dialog.component';
import { ZoneSummaryDialogComponent } from './zone-summary-dialog/zone-summary-dialog.component';
import { ToplistZoneAreaDialogComponent } from './toplist-zone-area-dialog/toplist-zone-area-dialog.component';
import { CompareHelperTheme } from './theme';

@NgModule({
  declarations: [
    AppComponent,
    ManageGroupDialogComponent,
    TakeoverSummaryDialogComponent,
    TakeoverDialogComponent,
    HelpDialogComponent,
    DonateDialogComponent,
    ZoneSummaryDialogComponent,
    ToplistZoneAreaDialogComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    ButtonModule,
    DialogModule,
    AutoCompleteModule,
    ListboxModule,
    CheckboxModule,
    CardModule,
    TableModule,
    ChartModule,
    TooltipModule
  ],
  providers: [
    provideHttpClient(withInterceptorsFromDi()),
    providePrimeNG({
      theme: {
        preset: CompareHelperTheme,
        // The page itself is always light, so don't follow the OS dark mode
        options: {darkModeSelector: false}
      }
    })
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
