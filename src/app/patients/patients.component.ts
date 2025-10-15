import { Component, OnInit } from '@angular/core';
import { PatientService } from '../services/patient.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-patients',
  imports: [CommonModule],
  templateUrl: './patients.component.html',
  styleUrl: './patients.component.css'
})
export class PatientsComponent implements OnInit {

     patients! : Patient[]; //un tableau de Produit
     
     constructor(private patientService: PatientService ) {
      
      }
   

      ngOnInit(): void {

        this.chargerPatients();
      }
    
      chargerProduits(){
        this.patientService.listePatient().subscribe(prods => {
          console.log(prods);
          this.patients = prods;
          });
      }
   

 
  

}
