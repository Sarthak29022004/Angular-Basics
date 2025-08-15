import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter} from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button.component.html',
  styleUrl: './button.component.css'
})
export class ButtonComponent {
  @Input() btnText: string = '';
  @Input() btnClass: string = '';
  
  @Output() onBtnClick = new EventEmitter <any>();

  onClick(){
    this.onBtnClick.emit();
  }
}