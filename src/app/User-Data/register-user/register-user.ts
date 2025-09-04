import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Habit, OfficeLocation, User } from '../../User-Model';
import { UserServices } from '../../Services/user-services';
import { FormArray } from '@angular/forms';
import { ThisReceiver } from '@angular/compiler';

@Component({
  selector: 'app-register-user',
  imports: [CommonModule,ReactiveFormsModule, ],
  templateUrl: './register-user.html',
  styleUrl: './register-user.css'
})
export class RegisterUser implements OnInit {
     data:string='';
     userForm!: FormGroup ; 
     selectedFile: File | null = null;
     photoUrl: string = 'assets/Images/no-image.png' ;
     departments : string[] = [
      'HR','Services','Suppport','Finance','Admin','IT' 
     ] ; 

     languages : string[] = [
      'Hindi','English','Marathi','Bhojpur','Chinease'
     ]

     // APi Depart,language
     OfficeLocationAPI: OfficeLocation [] = [];
    HabbitAPI : Habit[] = [];
  constructor(private fb:FormBuilder , private userServices: UserServices){}

  ngOnInit(): void {
    console.log("Location Details : ",this.OfficeLocationAPI); 
    this.userForm = this.fb.group({
      name: ['',[Validators.required, Validators.minLength(3),Validators.maxLength(20)]], 
      phone : ['',[Validators.required, Validators.pattern(/^[0-9]{10}$/)]], 
      email : ['',[Validators.required, Validators.email]],
      password : ['', [Validators.required, Validators.min(6)]],
      gender : ['',Validators.required], 
      address : ['', [Validators.required,Validators.min(10)]], 
      salary : ['', [Validators.required, Validators.min(1000)]],
     // hardCode
      launguage : this.fb.array([]) , // Multiple Checkbox
      department:['',Validators.required],// Dropdown 

      // APi 
      habbit: this.fb.array([]),
      LocationId: ['', Validators.required]
    }); 

     this.userServices.getAllHabit().subscribe(data1 => {
       this.HabbitAPI=data1 ;
      console.log(this.HabbitAPI) ; 
    }) ; 

     this.userServices.getAllLocation().subscribe(data => {
       this.OfficeLocationAPI = data ; 
      console.log(this.OfficeLocationAPI) ;
  }); 
}

  get launguageArray(): FormArray{
    return this.userForm.get('launguage') as FormArray ; 
  }
  get habbitArray(): FormArray{
    return this.userForm.get('habbit') as FormArray ; 
  }

   onLanguageChange(event: any){
    const langArray = this.launguageArray ; 
    if(event.target.checked){
      langArray.push(this.fb.control(event.target.value)) ; 
    }
    else{
      const index = langArray.controls.findIndex(x => x.value === event.target.value) ; 
      langArray.removeAt(index) ;
    }
    }
    
    onHabbitChange(event: any){
      const habbitArray = this.habbitArray ; 
      if(event.target.checked){
        habbitArray.push(this.fb.control(event.target.value)) ; 
      }
      else{
        const index = habbitArray.controls.findIndex(x => x.value === event.target.value) ; 
        habbitArray.removeAt(index) ;
      }
      } 
   
  onSubmit(){
    if(this.userForm.valid){
      const formValue = this.userForm.value; 
     
      const user : User = {
       userId: 0,
        name: formValue.name, 
        phone: formValue.phone,
        email: formValue.email,
        password: formValue.password, 
        gender: formValue.gender,
        address: formValue.address, 
        salary: formValue.salary,
        photoUrl: this.photoUrl, 
        language: formValue.launguage.join(','), // Convert array to comma-separated string  
        department: formValue.department,
        locationID : formValue.LocationId , 
        habbitIds: formValue.habbit.map((h: string) => Number(h))
      } ; 
      console.log("User Data : ",user) ;

      this.userServices.insertUser(user).subscribe(res => {
        alert('User Registered Successfully'); 
        this.userForm.reset(); 
        this.habbitArray.clear();
        this.launguageArray.clear() ; 
      }) ; 
      
    }
  }

  onFileSelected(event : any){
   this.selectedFile = event.target.files[0]; 
    
    if(this.selectedFile){
      this.userServices.uploadPhoto(this.selectedFile).subscribe({
        next: (res) =>
        {
        this.photoUrl = res.photoUrl ;
        console.log(" Upload Photo URL : ",this.photoUrl) ; 
    }, 
  error: (err) => {
    alert('Error while uploading the image') ; 
    console.log(err) ; 
  }
}); 
}  
}

}