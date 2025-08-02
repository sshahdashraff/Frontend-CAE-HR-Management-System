import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Often needed for standalone components for things like *ngIf, *ngFor
import { FormsModule } from '@angular/forms';
import { Attachment } from "../attachment/attachment";

@Component({
  selector: 'app-add-employee',
  imports: [CommonModule, Attachment],
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.css'
})
export class AddEmployee implements OnInit{
  effectiveDateFrom: Date | undefined;
  effectiveDateTo: Date | undefined;
  accountCreationDate: Date | undefined;
  accountExpiryDate: Date | undefined;
  joiningDate: Date | undefined;
  lastWorkingDate: Date | undefined;

  constructor() { }


  isStatusActive: boolean = true; // Initial state: Active
  statusText: string = 'Active';

  // Status Management: Confirm date logic
  showConfirmPopup: boolean = false;
  showPendingBox: boolean = false;
  selectedStatusDate: string = '';

  onConfirmDateClick(dateInput: HTMLInputElement): void {
    this.selectedStatusDate = dateInput.value;
    if (this.selectedStatusDate) {
      this.showConfirmPopup = true;
    }
  }

  onConfirmPopupYes(): void {
    this.showConfirmPopup = false;
    this.showPendingBox = true;
  }

  onConfirmPopupNo(): void {
    this.showConfirmPopup = false;
  }

  ngOnInit(): void {
    // Initialize statusText based on the initial value of isStatusActive
    this.updateStatusText();
  }

  onStatusToggleChange(): void {
    this.updateStatusText();
    // You can add more logic here, e.g., send an API request to update status
    console.log('Status toggled. New status:', this.statusText, 'Active state:', this.isStatusActive);
  }

  private updateStatusText(): void {
    this.statusText = this.isStatusActive ? 'Active' : 'Inactive';
  }

  
}
