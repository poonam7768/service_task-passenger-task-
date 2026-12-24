import { Component, ElementRef, inject, Input, OnInit, Output, ViewChild ,EventEmitter } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { GetConfirmComponent } from 'src/app/get-confirm/get-confirm.component';
import { Ipassenger } from 'src/app/model/passenger.model';
import { PassServiceService } from 'src/app/service/pass-service.service';


@Component({
  selector: 'app-pass-card',
  templateUrl: './pass-card.component.html',
  styleUrls: ['./pass-card.component.scss']
})
export class PassCardComponent implements OnInit {

@Input() passObj ! : Ipassenger;
isInEditMode : boolean = false
@ViewChild('fullname') fullname! : ElementRef;
@Output()emitRemoveFlag :EventEmitter<boolean> = new EventEmitter<boolean>();
private _passService = inject(PassServiceService);
private _matDialog = inject(MatDialog)
private _snackBar = inject(MatSnackBar)

  constructor() { }

  ngOnInit(): void {
  }

  onUpdate(){
    let updatedObj : Ipassenger = {
      ...this.passObj,
      fullname:this.fullname.nativeElement.value
    }
    this. _passService.updatePassenger(updatedObj);
    this.passObj = updatedObj;
    this.isInEditMode = false,
    this. _snackBar.open('Passenger Updated Successfully !','close',{
      duration:4000,
      horizontalPosition:'right',
      verticalPosition:'top'
    })
  }

  onRemove(){
    let matConfig = new MatDialogConfig();
    matConfig.data = `Are You Sure ,You Want To remove Passenger with id ${this.passObj.id} ?`
    matConfig.disableClose = true ;
    matConfig.width = '400px'
    let MatDialogRef = this._matDialog.open(GetConfirmComponent,matConfig);
    MatDialogRef.afterClosed()
    .subscribe(res=>{
      if(res){
        this._passService.removePassenger(this.passObj.id);
        this._snackBar.open('Passenger removed Successfully !','close',{
          duration:3000,
          horizontalPosition:'left',
          verticalPosition:'top'
        })
        this.emitRemoveFlag.emit(true);
      }
    })
  }
}
