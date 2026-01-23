import { Component } from '@angular/core';
import { COURSES } from '../db-data';
import { Courses } from './model/course';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
 
 coreCourse = COURSES[0];

 rsjsCourse = COURSES[1];

 ngrxCourse = COURSES[2];

 onCardClicked(){
  console.log("Card clicked");
 }

 //this is not a stander brower event so we have to create a custom event in the child component and listen to that event in the parent component
 onCourseSelected(course:Courses){
  console.log("Card clicked this is the custom Event ", course);
 }


}
