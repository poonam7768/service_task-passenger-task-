import { Injectable } from '@angular/core';
import { Ipassenger } from '../model/passenger.model';



@Injectable({
  providedIn: 'root'
})
export class PassServiceService {


passengerArray :Array<Ipassenger> = [
  {
   id: 1,
   fullname:'stephen',
   checkIn : true,
   checkInDate: 1490742000000,
   children:null
  },
  {
    id: 2,
   fullname:'Rose',
   checkIn : false,
   checkInDate: null,
   children:[
    {name : 'Ted',age: 12 },
    {name: 'Chloe',age: 7}
   ]
  },
   {
    id: 3,
   fullname:'James',
   checkIn : true,
   checkInDate: 1491606000000,
   children:null
  },
  {
    id: 4,
   fullname:'Louise',
   checkIn : true,
   checkInDate: 1488412800000,
   children:[
    {name : 'Jessica',age: 1 }
   ]
  },
  {
    id: 5,
   fullname:'Tina',
   checkIn : false,
   checkInDate: null,
   children:null
  }

]

  constructor() { }

  fetchPassengers(){
    return this.passengerArray
  }

  updatePassenger(updatedPass : Ipassenger){
    let getIndex = this.passengerArray.findIndex(p=>p.id ===updatedPass.id)
    this.passengerArray[getIndex] = updatedPass
  }

  removePassenger(id:number){
    let getIndex = this.passengerArray.findIndex(p=>p.id=== id)
    let removePassenger = this.passengerArray.splice(getIndex,1)
  }
}
