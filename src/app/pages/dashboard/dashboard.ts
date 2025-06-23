import {
  Component,
  ElementRef,
  inject,
  OnInit,
  ViewChild,
} from '@angular/core';
import { Master } from '../../services/master';
import { ISite, ResponseModel } from '../../model/user.model';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [FormsModule, NgIf],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  math = Math;
  siteList: ISite[] = [];
  buildingList: any[] = [];
  floorList: any[] = [];
  siteId: number = 0;
  buildingId: number = 0;
  floorId: number = 0;
  masterServ = inject(Master);
  parkingSpotArray: number[] = [];
  bookSpotObj: any = {
    parkId: 0,
    floorId: 0,
    custName: '',
    custMobileNo: '',
    vehicleNo: '',
    parkDate: new Date(),
    parkSpotNo: 0,
    inTime: new Date(),
    outTime: null,
    amount: 0,
    extraCharge: 0,
    parkingNo: '',
  };
  bookedSpotList: any[] = [];
  markExitObj: any = {
    parkId: 0,
    outTime: new Date(),
    extraCharge: 0,
  };
  @ViewChild('bookSpot') bookModel!: ElementRef;
  @ViewChild('releaseSpot') releaseModel!: ElementRef;
  ngOnInit(): void {
    this.getSites();
  }
  checkIfSpotBooked(spotNo: number) {
    const isExist = this.bookedSpotList.find(
      (m) => m.parkSpotNo == spotNo && m.outTime == null
    );
    if (isExist != undefined) {
      return isExist;
    } else {
      return undefined;
    }
  }

  openReleaseModel(parkId: number) {
    this.markExitObj.parkId = parkId;
    console.log(parkId);

    if (this.releaseModel) {
      this.releaseModel.nativeElement.style.display = 'block';
    }
  }
  closeReleaseModel() {
    if (this.releaseModel) {
      this.releaseModel.nativeElement.style.display = 'none';
    }
  }
  onExit() {
    this.masterServ.releaseSpot(this.markExitObj).subscribe((res: any) => {
      console.log(res);
      alert('Spot Released');
      this.getBooking();
    });
  }

  openModel(spotNo: number) {
    this.bookSpotObj.parkSpotNo = spotNo;
    this.bookSpotObj.floorId = this.floorId;
    if (this.bookModel) {
      this.bookModel.nativeElement.style.display = 'block';
    }
  }
  closeModel() {
    if (this.bookModel) {
      this.bookModel.nativeElement.style.display = 'none';
    }
  }
  onBookSpot() {
    this.masterServ.bookSpot(this.bookSpotObj).subscribe((res: any) => {
      alert('Spot Booked');
      this.getBooking();
    });
  }
  getSites() {
    this.masterServ.getSitesByClientId().subscribe((res: ResponseModel) => {
      this.siteList = res.data;
    });
  }
  getBuilding() {
    this.masterServ.getBuildingBySiteId(this.siteId).subscribe((res: any) => {
      this.buildingList = res.data;
    });
  }
  getFloorByBuilding() {
    this.masterServ
      .getFloorByBuildingId(this.buildingId)
      .subscribe((res: any) => {
        this.floorList = res.data;
      });
  }
  onFloorSelect() {
    this.parkingSpotArray = [];
    this.bookedSpotList = [];
    const floor = this.floorList.find((m: any) => m.floorId == this.floorId);

    for (let index = 1; index < floor.totalParkingSpots; index++) {
      this.parkingSpotArray.push(index);
    }
    this.getBooking();
  }
  getBooking() {
    this.masterServ.getAllParkingByFloor(this.floorId).subscribe((res: any) => {
      this.bookedSpotList = res.data;
    });
  }
}
