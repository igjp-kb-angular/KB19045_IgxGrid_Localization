import { Component } from '@angular/core';
import { IgxColumnComponent } from '@infragistics/igniteui-angular/grids/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';
import { IgxPaginatorComponent } from '@infragistics/igniteui-angular/paginator';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrls: ['./home.scss'],
  imports: [IgxGridComponent, IgxColumnComponent, IgxPaginatorComponent],
})
export class Home {
  sampleData = [
    { id: 1, name: 'John', country: 'USA', age: 37 },
    { id: 2, name: 'Alice', country: 'India', age: 32 },
    { id: 3, name: 'Bob', country: 'Korea', age: 25 },
    { id: 4, name: 'Taro', country: 'Japan', age: 20 },
    { id: 5, name: 'Chen', country: 'China', age: 45 },
    { id: 6, name: 'Smith', country: 'Russia', age: 50 },
    { id: 7, name: 'Tom', country: 'Germany', age: 55 },
    { id: 8, name: 'Jerry', country: 'France', age: 60 },
    { id: 9, name: 'Mary', country: 'Italy', age: 65 },
    { id: 10, name: 'Linda', country: 'Spain', age: 70 },
    { id: 11, name: 'John', country: 'USA', age: 37 },
    { id: 12, name: 'Alice', country: 'India', age: 32 },
    { id: 13, name: 'Bob', country: 'Korea', age: 25 },
    { id: 14, name: 'Hanako', country: 'Japan', age: 20 },
    { id: 15, name: 'Lee', country: 'China', age: 45 },
    { id: 16, name: 'Smith', country: 'Russia', age: 50 },
  ];
}
