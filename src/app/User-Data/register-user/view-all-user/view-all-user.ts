import { Component, OnInit } from '@angular/core';
import { UserServices } from '../../../Services/user-services';
import { error } from 'console';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { UserView } from '../../../User-Model';

@Component({
  selector: 'app-view-all-user',
  imports: [FormsModule,CommonModule,RouterModule],
  templateUrl: './view-all-user.html',
  styleUrl: './view-all-user.css'
})
export class ViewAllUser implements OnInit {
  users: UserView[] = [] ;
  constructor(private userServices: UserServices, private router : Router){}
  ngOnInit(): void {
    this.loadUsers() ;
  }

  loadUsers(){
    this.userServices.getAllUsers().subscribe({
      next: (data) => {
        this.users = data ; 
        console.log("User Data : ",this.users) ;
      },
      error: (err) => { 
        console.error('Error fetching users:', err) ;
      }
    })
  }

  deleteUser(id: number){
    if(confirm('Are you sure to delete this user ? ')){
       this.userServices.deleteUser(id).subscribe({
        next: () =>{
          alert("User Delete Successfully"); 
          this.loadUsers(); 
        }, 
        error: (err) => { 
          console.error('Error deleting user:', err) ;
        }
       })
    }
  }
  editUser(id:number){
     this.router.navigate(['/register', id]); 
  }

}