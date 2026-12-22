import {
    ChangeDetectionStrategy,
    Component,
    EventEmitter,
    Input,
    OnInit,
    Output,
    ViewEncapsulation
} from '@angular/core';
import {CountModel} from "../../../../models/annotation.model";
import {AggType} from "../../../../models/data.model";
import {ChartOptions} from "chart.js";

const BAR_COLORS = [
    'rgba(255, 99, 132)',
    'rgba(54, 162, 235)',
    'rgba(255, 206, 86)',
    'rgba(75, 192, 192)',
    'rgba(153, 102, 255)',
    'rgba(255, 159, 64)',
    'rgba(185, 185, 185)'
];
const BAR_COLORS_SOFT = [
    'rgba(255, 99, 132, 0.7)',
    'rgba(54, 162, 235, 0.7)',
    'rgba(255, 206, 86, 0.7)',
    'rgba(75, 192, 192, 0.7)',
    'rgba(153, 102, 255, 0.7)',
    'rgba(255, 159, 64, 0.7)',
    'rgba(185, 185, 185, 0.7)'
];
const BAR_COLORS_FAINT = [
    'rgba(255, 99, 132, 0.2)',
    'rgba(54, 162, 235, 0.2)',
    'rgba(255, 206, 86, 0.2)',
    'rgba(75, 192, 192, 0.2)',
    'rgba(153, 102, 255, 0.2)',
    'rgba(255, 159, 64, 0.2)',
    'rgba(185, 185, 185, 0.2)'
];

@Component({
    selector: 'asb-ticket-barplot',
    templateUrl: './ticket-barplot.component.html',
    styleUrls: ['./ticket-barplot.component.less'],
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: false
})
export class TicketBarplotComponent implements OnInit {
    public chartDatasets: Array<any> = [];
    public chartLabels: Array<any> = [];
    private lastHovered: number;
    private selectedIndexValue: number = null;

    @Input()
    public chartLoaded: boolean;

    @Input()
    data: CountModel[]

    @Input()
    public isExpanded: boolean

    @Input()
    public tfOrCl: AggType
    private expectedTotalCount: number;

    @Input()
    set selectedIndex(value: number) {
        this.selectedIndexValue = value;
        this.rebuildDatasets();
    }

    @Output()
    private chartClickEmitter = new EventEmitter<any>()

    constructor() {
    }

    public chartOptions: ChartOptions;

    ngOnInit(): void {
        this.chartLabels = ['Expected fraction', 'Observed count'];
        this.expectedTotalCount = this.data.reduce((a, b) => a + b.expCount, 0)

        this.chartOptions = {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            layout: {
                padding: {
                    left: 2,
                    right: 10
                }
            },
            plugins: {
                title: {
                    display: true,
                    text: `List of allele-specific binding events`,
                    color: 'rgba(0, 0, 0, 0.87)',
                    font: {
                        size: 16,
                        family: 'Roboto, "Helvetica Neue", sans-serif'
                    }
                },
                tooltip: {
                    mode: 'nearest',
                    position: 'nearest',
                    callbacks: {
                        label: (context) => {
                            const item = this.data[context.datasetIndex];
                            let label = context.dataIndex === 0 ?
                                (item.expCount / this.expectedTotalCount).toFixed(2) :
                                item.count;
                            label = getShortLabel(`${label}`)
                            if (label) {
                                label += ': ';
                            }
                            label += context.dataset.label;
                            this.lastHovered = context.datasetIndex
                            return label;
                        }
                    }
                }
             },
             scales: {
                 x: {
                     stacked: true,
                     max: 1,
                     grid: {
                         display: false,
                     },
                     ticks: {
                         display: false,
                     },
                 },
                 y: {
                     stacked: true,
                     grid: {
                         display: false,
                     },
                 }
             },
             animation: {
                 duration: 500,
                 onComplete: () => {
                     this.chartOptions = {
                         ...this.chartOptions,
                         animation: {
                             duration: 0
                         }
                     }
                 }
             }
         };
         this.rebuildDatasets();
     }
 
     private rebuildDatasets(): void {
         if (!this.data) {
             return;
         }
         const sumCounts = this.data.reduce(
             (s, pr) => s + pr.count, 0)
         const expCounts = this.data.reduce(
             (s, pr) => s + pr.expCount, 0)
         this.chartDatasets = this.data.map(
             (s, i) => {
                 return {
                     data: [s.expCount / expCounts,
                         s.count / sumCounts],
                     label: s.name,
                     barThickness: 25,
                     backgroundColor: i === this.selectedIndexValue || this.selectedIndexValue === null ?
                         [BAR_COLORS_SOFT[i], BAR_COLORS[i]] : BAR_COLORS_FAINT[i]
                 }
             }
         );
     }
 
     chartClicked(click: {event?: any, active?: any[]}): void {
         const active = click?.active;
         if (active?.length) {
             this.chartClickEmitter.emit(active[0].datasetIndex ?? this.lastHovered)
         }
     }
 }
 
 function getShortLabel(label: string): string {
     let result: string = label;
     if (result.includes('(')) {
         result = label.split('(')[0].trim()
     }
     if (result.length > 15) {
         result = result.slice(0, 12) + '...'
     }
     return result.trim()
 }
