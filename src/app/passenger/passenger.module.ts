import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PassengerDashboardComponent } from './passenger-dashboard/passenger-dashboard.component';
import { PassCardComponent } from './pass-card/pass-card.component';
import { PassCountComponent } from './pass-count/pass-count.component';
import { MatButtonModule } from '@angular/material/button';
import { MaterialModule } from '../material/material.module';



@NgModule({
  declarations: [
    PassCardComponent,
    PassCountComponent,
    PassengerDashboardComponent
  ],
  imports: [
    CommonModule,
    MatButtonModule,
    MaterialModule

  ],
  exports:[
    PassengerDashboardComponent
  ]
})
export class PassengerModule { }
