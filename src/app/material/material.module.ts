import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import{MatIconModule}from'@angular/material/icon';
import{MatButtonModule}from'@angular/material/button';
import{MatSnackBarModule}from'@angular/material/snack-bar';
import{MatDialogModule}from'@angular/material/dialog';
import { MatCardModule}from'@angular/material/card';
import { MatDividerModule}from'@angular/material/divider'

const matArr = [
      MatIconModule,
      MatButtonModule,
      MatSnackBarModule,
      MatDialogModule,
      MatCardModule,
      MatDividerModule
]


@NgModule({
  declarations: [],
  imports: [
      CommonModule, ...matArr
  ],
  exports:[...matArr]
})
export class MaterialModule { }
