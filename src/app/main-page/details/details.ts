//ts1.1
import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';  //needed for ngModel
import { Phone } from '../../models/phone';


@Component({
  selector: 'app-details',
  imports: [FormsModule, CommonModule],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class Details {
@Input() phone!: Phone;
}
