import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-results',
  templateUrl: './results.component.html',
  styleUrls: ['./results.component.scss']
})
export class ResultsComponent implements OnInit {
  
   columnDefs = [
    { field: 'Linkedin Profile Url' },
    { field: 'Email' },
    { field: 'Linkedin Profile Description' },
    { field: 'Headline' },
    { field: 'Location' },
    { field: 'ImgUrl', headerName: 'Profile Image' }, 
    { field: 'FirstName' },
    { field: 'LastName' },
    { field: 'FullName' },
    { field: 'Subscribers' },
    { field: 'ConnectionDegree' },
    { field: 'Vmid' }, 
    { field: 'UserId' },
    { field: 'Linkedin Sales Navigator Url' },
    { field: 'ConnectionsCount' },
    { field: 'ConnectionsUrl' },
    { field: 'MutualConnectionsUrl' },
    { field: 'IsOpenLink' }, 
    { field: 'IsOpenToWork' },
    { field: 'IsHiring' }, 
  
    
    { field: 'CompanyUrl' },
    { field: 'JobTitle' },
    { field: 'JobLocation' },
    { field: 'JobStartDate', headerName: 'Job Start Date' }, 
    { field: 'JobEndDate', headerName: 'Job End Date' },
    { field: 'JobStartedSince' }, 
    { field: 'JobIsCurrent' }, 
    
    { field: 'Company2' }, 
    
  
    { field: 'School' },
    { field: 'SchoolDegree' },
    { field: 'SchoolStartDate', headerName: 'School Start Date' }, 
    { field: 'SchoolEndDate', headerName: 'School End Date' }, 
    { field: 'School2' }, 
    
    
    { field: 'Website' },
    { field: 'All Skills' },
    
    { field: 'Skill1' },
    { field: 'Endorsement1' },
    
    { field: 'BaseUrl' }, 
    { field: 'Professional Email Record Id' }, 
    { field: 'Job Description' }, 
    { field: 'Company Url 2' },
    { field: 'School Url' }, 
    { field: 'School Url 2' }, 
    { field: 'School Description 2' }, 
    { field: 'Facebook Url' }, 
    { field: 'School Description' },
  ];
rowData = []

  

  constructor(){

  }

  ngOnInit(): void {
    
  }

}
