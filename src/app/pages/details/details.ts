import { Component } from '@angular/core';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrls: ['./details.css'],
})
export class Details {

  SaveData() {
        let name = (document.getElementById('name')as HTMLInputElement).value;
        let age = (document.getElementById('age')as HTMLInputElement).value;
        let message = (document.getElementById('message')as HTMLTextAreaElement).value;
        let date = (document.getElementById('date')as HTMLInputElement).value;
        let item = (document.querySelector('input[name="a"]:checked') as HTMLInputElement )?.value;

        let data = { name:name,age:age,item:item,date:date,message:message };

        localStorage.setItem('userdata', JSON.stringify(data));
         
        alert('Data Saved Successfully');
  }
}
