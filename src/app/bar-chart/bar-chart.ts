import { Component, OnInit } from '@angular/core';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-bar-chart',
  imports: [],
  templateUrl: './bar-chart.html',
  styleUrl: './bar-chart.scss',
})
export class BarChart implements OnInit {

public chart: any;
public fchart: any;

createChart(){

    this.chart = new Chart("MyChart", {
      type: 'bar', //this denotes tha type of chart

      data: {// values on X-Axis
        labels: ['2022-05-10', '2022-05-11', '2022-05-12','2022-05-13',
                                 '2022-05-14', '2022-05-15', '2022-05-16','2022-05-17', ], 
           datasets: [
          {
            label: "Sales",
            data: ['467','576', '572', '79', '92',
                                 '574', '573', '576'],
            backgroundColor: 'blue'
          },
          {
            label: "Profit",
            data: ['542', '542', '536', '327', '17',
                                     '0.00', '538', '541'],
            backgroundColor: 'limegreen'
          }  
        ]
      },
      options: {
        aspectRatio:2.5
      }

    });


    this.chart = new Chart("FruitChart", {
      type: 'bar', //this denotes tha type of chart

      data: {// values on X-Axis
        labels: ['2025-04-10', '2025-04-11', '2025-04-12','2025-04-13',
                                 '2025-04-14', '2025-04-15', '2025-04-16','2025-04-17', ], 
           datasets: [
          {
            label: "Vendas",
            data: ['267','476', '972', '79', '92',
                                 '174', '973', '876'],
            backgroundColor: '#FFB6C1'
          },
          {
            label: "Lucros",
            data: ['542', '542', '536', '327', '17',
                                     '0.00', '538', '541'],
            backgroundColor: '#FF00FF'
          }  
        ]
      },
      options: {
        aspectRatio:2.5
      }

    });

    this.chart = new Chart("WheatChart", {
      type: 'bar', //this denotes tha type of chart

      data: {// values on X-Axis
        labels: ['2025-01-10', '2025-01-11', '2025-01-12','2025-1-13',
                                 '2025-01-14', '2025-01-15', '2025-01-16','2025-01-17', ], 
           datasets: [
          {
            label: "Vendas",
            data: ['467','576', '572', '79', '92',
                                 '574', '573', '576'],
            backgroundColor: '#98FB98'
          },
          {
            label: "Lucro",
            data: ['542', '542', '536', '327', '17',
                                     '0.00', '538', '541'],
            backgroundColor: '#7CFC00'
          }  
        ]
      },
      options: {
        aspectRatio:2.5
      }

    });
  }

  ngOnInit(): void {
    this.createChart();
  }
  

}
