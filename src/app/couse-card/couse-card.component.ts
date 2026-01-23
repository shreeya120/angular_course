import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Courses } from '../model/course';

@Component({
  selector: 'app-couse-card',
  templateUrl: './couse-card.component.html',
  styleUrl: './couse-card.component.css'
})
export class CouseCardComponent {
  
  constructor() { }
  
  @Input()
  course!: Courses;

  //this will mark our event as an output event so that parent component can listen to it
  @Output()
  courseSelected = new EventEmitter<Courses>();

  // emit in Angular means "to send an event or data so other components can react to it."
  onCourseView(){
    console.log("View Course button clicked for course: ", this.course.description);

    this.courseSelected.emit(this.course);
  }


}
