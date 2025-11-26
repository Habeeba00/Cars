import { Component } from '@angular/core';
import { Car } from'../car';
import { CarsDataService } from '../cars-data.service';

@Component({
  selector: 'app-popular-rental-deals',
  templateUrl: './popular-rental-deals.component.html',
  styleUrls: ['./popular-rental-deals.component.css']
})
export class PopularRentalDealsComponent {
Cars:Car[]=[];
  carImages: string[] = [
    '../../assets/images/image 12.png',
    '../../assets/images/Audi 1.png',
    '../../assets/images/image 13.png',
    '../../assets/images/image 11.png',
  ]
constructor(private CarsDataService:CarsDataService){
  // this.cars=CarsDataService.cars;


  this.CarsDataService.getCars(4).subscribe((res) => {
      console.log(res);
      this.Cars = res;
    });

}


  getCarImage(index: number): string {
    return this.carImages[index % this.carImages.length];
  }

}
