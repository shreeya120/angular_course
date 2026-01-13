import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'angular_course';

  data = { name: 'Shreeya', age: 24, city: 'Pune' };

  OnlogoClick() {
    alert('Logo clicked!');
  }

  onKeyUp(newName: string) {
    this.data.name = newName;
  }
}
