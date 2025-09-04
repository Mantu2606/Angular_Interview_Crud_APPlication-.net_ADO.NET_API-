import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './navbar-component/navbar-component';
import { RegisterUser } from './User-Data/register-user/register-user';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,NavbarComponent, ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'Angular_Crud';
}

