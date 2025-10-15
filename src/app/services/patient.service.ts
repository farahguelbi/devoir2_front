import { Injectable } from '@angular/core';
import { Patient } from '../model/patient.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';


const httpOptions = {
headers: new HttpHeaders( {'Content-Type': 'application/json'} )
};


@Injectable({
  providedIn: 'root'
})
export class PatientService {
  apiURL: string = 'http://localhost:8080/patients/api/all';


  patients! : Patient[]; //un tableau de produits
  //categories : Categorie[];
 

  constructor(private http : HttpClient) { 
    
  }

  listePatient(): Observable<Patient[]>{
    return this.http.get<Patient[]>(this.apiURL);
    }

  

     
       
}