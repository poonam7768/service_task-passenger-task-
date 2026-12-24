import { Component, OnInit } from '@angular/core';
import { Ipassenger } from 'src/app/model/passenger.model';
import { PassServiceService } from 'src/app/service/pass-service.service';



@Component({
  selector: 'app-passenger-dashboard',
  templateUrl: './passenger-dashboard.component.html',
  styleUrls: ['./passenger-dashboard.component.scss']
})
export class PassengerDashboardComponent implements OnInit {

passArr!:Ipassenger[]
checkInCount! : number;

  constructor(
    private _passService : PassServiceService
  ) { }

  ngOnInit(): void {
    this.getPassengers()
    this.getcheckInCount()
  }

  //get passengers

  getPassengers(): void{
    this.passArr = this._passService.fetchPassengers();
  }

  getcheckInCount():void{
    this.checkInCount = this.passArr.filter(p=> p.checkIn).length;
  }

  getRemoveNotification(flag : boolean) : void{
    if(flag){
      this.getPassengers();
      this.getcheckInCount();
    }
  }
}
