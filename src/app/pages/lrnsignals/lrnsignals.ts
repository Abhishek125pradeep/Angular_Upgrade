import { Component, computed, effect, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-lrnsignals',
  styleUrl: './lrnsignals.css',
  templateUrl: './lrnsignals.html',
})
export class Lrnsignals {

  height = signal(100);
  width = signal(20);
  area = computed(()=> this.height()*this.width())


  handleHeight(){
 this.height.set(this.height()+10);

  }

  // data = 10;
  // count = signal(10);

  // constructor() {
  //   effect(() => {
  //     console.log("this is data", this.data);
  //     console.log("this is count", this.count());
  //   })
  // }

  // updateData() {
  //   this.data++
  // }
  // updateCount() {
  //   this.count.set(this.count() + 1);
  // }
}
