import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Phone } from '../models/phone';
import { ApiService } from '../services/api.service';
import { Details } from "./details/details";

@Component({
  selector: 'app-main-page',
  imports: [FormsModule, CommonModule, RouterModule, Details],
  templateUrl: './main-page.html',
  styleUrl: './main-page.css'
})
export class MainPage {
phones: Phone[] = [];

  isModalOpen = false;
  isEditMode: boolean = false; 
  isViewMode: boolean = false; 

currentPhone: Phone = {
  id: 0,
  BrandName: '',
  Desc: '',
  Chipset: '',
  Ram: '',
  Battery: '',
  Camera: '',
  Display: '',
  Price: '',
  selected: false
};

newPhone: Phone = {
  id: 0,
  BrandName: '',
  Desc: '',
  Chipset: '',
  Ram: '',
  Battery: '',
  Camera: '',
  Display: '',
  Price: '',
  selected: false
};

constructor(private api: ApiService){}



ngOnInit(): void {
    this.api.getPhones().subscribe({
      next: (res: Phone[]) => {
        this.phones = res;
        console.log(res);
      },
      error: (err) => {
        console.error('Error fetching phone:', err);
      }
    });
  }


addPhones() {
  this.api.addPhones(this.currentPhone).subscribe({
    next: (res: Phone) => {
      this.phones.push(res);  
      this.closeModal();
    },
    error: (err) => {
      console.error('Error adding phones:', err);
    }
  });
}



updatePhones(): void {
    this.api.updatePhones(this.currentPhone).subscribe({
      next: (res) => {
        const index = this.phones.findIndex(phone => phone.id === this.currentPhone.id);
        this.phones[index] = res;  
        this.closeModal();  
      },
      error: (err) => {
        console.error('Error updating phones:', err);
      }
    });
  }


deleteSelected() {
    const selectedIds = this.phones
      .filter(phone => phone.selected)
      .map(phone => phone.id)   
      .join(',');  

      console.log(selectedIds)

    if (selectedIds) {
      this.api.deletePhones(selectedIds).subscribe({
        next: () => {
          this.phones = this.phones.filter(phone => !phone.selected);
        },
        error: (err) => {
          console.error('Error deleting phones:', err);
        }
      });
    }
  }
  hasSelectedCustomers(): boolean {
    return this.phones.some(phone => phone.selected);
  }

openEditModal(phone: Phone): void {
    this.isEditMode = true;  
    this.isViewMode = false; 
    this.currentPhone = { ...phone };  
    this.isModalOpen = true;  
  }
  
  openModal() {
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.isEditMode = false;
    this.isViewMode = false; 
    this.newPhone = { id: 0,
  BrandName: '',
  Desc: '',
  Chipset: '',
  Ram: '',
  Battery: '',
  Camera: '',
  Display: '',
  Price: '',
  selected: false }; 
  }





    toggleSelectAll(event: any) {
    const isChecked = event.target.checked;
    this.phones.forEach(phone => {
      phone.selected = isChecked;
    });
  }

  onSelectionChange() {
    
    const selectedPhone = this.phones.filter(phone => phone.selected);
    console.log(selectedPhone);  
  }

selectPhone(phone: Phone): void{

  this.currentPhone= phone;
}


}
