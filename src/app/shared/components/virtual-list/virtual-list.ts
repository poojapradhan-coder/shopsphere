import { AfterViewInit, ChangeDetectionStrategy, Component, ContentChild, ElementRef, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-virtual-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './virtual-list.html',
  styleUrls: ['./virtual-list.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VirtualListComponent<T = any> implements OnInit, AfterViewInit {
  @Input() items: T[] = [];
  @Input() itemHeight = 360; // row height in px
  @Input() itemWidth = 320; // approximate item width for columns calculation
  @Input() bufferRows = 2; // number of rows as buffer
  @ViewChild('viewport', { static: true, read: ElementRef }) viewport!: ElementRef<HTMLElement>;
  @ContentChild(TemplateRef) itemTemplate!: TemplateRef<any>;

  protected start = 0; // start index
  protected end = 0; // end index (exclusive)
  protected viewportHeight = 0;
  protected scrollTop = 0;
  protected columns = 1;

  ngOnInit(): void {
    this.start = 0;
    this.end = 0;
  }

  ngAfterViewInit(): void {
    this.viewportHeight = this.viewport.nativeElement.clientHeight || 600;
    this.calculateColumns();
    this.calculateRange();
    this.viewport.nativeElement.addEventListener('scroll', () => this.onScroll());
    window.addEventListener('resize', () => this.onResize());
  }

  private onResize(): void {
    this.viewportHeight = this.viewport.nativeElement.clientHeight;
    this.calculateColumns();
    this.calculateRange();
  }

  private onScroll(): void {
    const el = this.viewport.nativeElement;
    this.scrollTop = el.scrollTop;
    this.calculateRange();
  }

  private calculateColumns(): void {
    const vw = Math.max(1, this.viewport.nativeElement.clientWidth);
    this.columns = Math.max(1, Math.floor(vw / this.itemWidth));
  }

  private calculateRange(): void {
    const rowHeight = this.itemHeight;
    const totalRows = Math.ceil(this.items.length / this.columns);
    const visibleRows = Math.ceil(this.viewportHeight / rowHeight);
    const firstVisibleRow = Math.floor(this.scrollTop / rowHeight);

    const startRow = Math.max(0, firstVisibleRow - this.bufferRows);
    const endRow = Math.min(totalRows, firstVisibleRow + visibleRows + this.bufferRows);

    this.start = Math.max(0, startRow * this.columns);
    this.end = Math.min(this.items.length, endRow * this.columns);
  }

  protected get topPadding(): number {
    const startRow = Math.floor(this.start / this.columns);
    return startRow * this.itemHeight;
  }

  protected get bottomPadding(): number {
    const totalRows = Math.ceil(this.items.length / this.columns);
    const endRow = Math.ceil(this.end / this.columns);
    return Math.max(0, (totalRows - endRow) * this.itemHeight);
  }

  protected visibleItems(): T[] {
    return this.items.slice(this.start, this.end);
  }
}
