import { Component, signal, ViewChild, ViewContainerRef } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterLink } from '@angular/router';
import { Home } from './pages/home/home';
import { User } from './pages/user/user';
import { Lrnsignals } from './pages/lrnsignals/lrnsignals';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Lrnsignals],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('tutorials');

  @ViewChild('container', { read: ViewContainerRef })
  container: ViewContainerRef | undefined;



  async loadUser() {
    this.container?.clear();
    console.log("Hellow world!");

    const { DynamicCompo } = await import('./pages/dynamic-compo/dynamic-compo')
    this.container?.createComponent(DynamicCompo);

  }
}
