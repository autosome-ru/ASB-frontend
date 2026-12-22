import { Directive, Output, EventEmitter, HostBinding, HostListener } from '@angular/core';

@Directive({
    selector: '[astraDragDrop]',
    standalone: false
})
export class DragDropDirective {

  @Output()
  public fileDropped = new EventEmitter<FileList>();
  @Output()
  private backgroundChange = new EventEmitter<boolean>()

  @HostBinding('style.opacity')
  private opacity = '1';
  @HostListener('dragover', ['$event'])
  onDragOver(evt): void {
    evt.preventDefault();
    evt.stopPropagation();
    this.backgroundChange.emit(true);
    this.opacity = '0.8';
  }
  @HostListener('dragleave', ['$event'])
  public onDragLeave(evt): void {
    evt.preventDefault();
    evt.stopPropagation();
    this.backgroundChange.emit(false);
    this.opacity = '1';
  }

  @HostListener('drop', ['$event'])
  public ondrop(evt): void {
    evt.preventDefault();
    evt.stopPropagation();
    this.backgroundChange.emit(false);
    this.opacity = '1';
    const files: FileList = evt.dataTransfer.files;
    if (files.length > 0) {
      this.fileDropped.emit(files);
    }
  }

}
