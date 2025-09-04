export interface User{
  userId: number;
  name: string;
  phone: string;
  email: string;
  password: string;
  gender: string;
  address: string;
  salary: number;
  photoUrl: string;
  language: string;
  department: string;
  locationID :number;
  habbitIds:number[];
}; 
export interface OfficeLocation{
   locationId : number; 
   locationName : string ;
} ; 
export interface Habit{
  habbitId : number;
  habitName : string ;
}

export interface UserView{
  userId: number;
  name: string;
  phone: string;
  email: string;
  password: string;
  gender: string;
  address: string;
  salary: number;
  photoUrl: string;
  language: string;
  department: string;
  locationID: number;
  locationName:string |null;
  habitIds:number;
  habitNames?:string |null;
}; 