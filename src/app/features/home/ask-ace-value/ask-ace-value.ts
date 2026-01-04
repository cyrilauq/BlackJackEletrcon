import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-ask-ace-value',
  imports: [],
  templateUrl: './ask-ace-value.html',
  styleUrl: './ask-ace-value.css',
})
export class AskAceValue {
  @Input() message = '';
  @Output() closed = new EventEmitter<number | undefined>();

  cancel(): void {
    this.closed.emit(undefined);
  }

  select(choice: number): void {
    this.closed.emit(choice);
  }
}
