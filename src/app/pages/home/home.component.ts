import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { IApiResponse, ILangauge, IQuestion, ITopic } from '../../core/interface/interface';
import { MainserviceService } from '../../core/services/mainservice.service';
import { map, Observable, single } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { QuestionCardComponent } from "../question-card/question-card.component";


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterOutlet, CommonModule, FormsModule, QuestionCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  aminService = inject(MainserviceService)
langaugeList=signal<ILangauge[] | null>([])
getLagungetopic$: Observable<ITopic[]> | undefined;
// GetQustionByTopicId$: Observable<IQuestion[]> | undefined;
GetQustionByTopicId=signal<IQuestion[] | null>([])
selectedLang = signal<number>(0);
selectedTopic = signal<number>(0);
errorMessage = signal<string>('No Data Found...');
displayLimit = signal<number>(3);

  ngOnInit(): void {
  this.getLangauges()
}

getLangauges(){
  this.aminService.getAllLanguages().subscribe({
    next:(res:IApiResponse<ILangauge[]>)=>{
      if(res.Result){
        this.langaugeList.set(res.Data)
      }
    }
  })
}




// onLangaugeChange(id: any) {
//   const langId = Number(id);
//   this.getLagungetopic$ = this.aminService.GetTopicsByLanguageId(langId).pipe(
//     map((res: IApiResponse<ITopic[]>) => {
//       return res.Data;
//     })
//   );
// }
onLangaugeChange(id: any) {
  const langId = Number(id);
  this.selectedTopic.set(0); // Reset topic when language changes
  this.displayLimit.set(3);  // Reset limit

  if (langId !== 0) {
    // 1. Topics load karo (Purana logic)
    this.getLagungetopic$ = this.aminService.GetTopicsByLanguageId(langId).pipe(
      map((res: IApiResponse<ITopic[]>) => res.Data)
    );

    // 2. Language ke saare questions load karo (Naya logic)
    this.aminService.getQuestionsByLanguageId(langId).subscribe({
      next: (res: any) => { // Interface IQuestion[] use karein
        if (res.Result) {
          this.GetQustionByTopicId.set(res.Data);
          if (res.Data.length === 0) {
            this.errorMessage.set("No questions found for this language.");
          }
        }
      }
    });
  } else {
    // Agar "Select Language" choose kiya toh sab clear kar do
    this.GetQustionByTopicId.set([]);
    this.getLagungetopic$ = undefined;
  }
}
onTopicChange() {
  const topicId = this.selectedTopic(); 
  this.displayLimit.set(3);

this.aminService.GetQustionByTopicId(topicId).subscribe({
    next:(res:IApiResponse<IQuestion[]>)=>{
      if(res.Result){
        this.GetQustionByTopicId.set(res.Data)
        if(res.Data.length === 0){
          this.errorMessage.set(res.Message || "ddd")
        }
      }else{
 this.GetQustionByTopicId.set([])
this.errorMessage.set("Error loading questions.");
      }
    }
  })
  
}

// getQustionBuLanguge(id:number) {

//   const topicId = this.selectedTopic(); 
//   this.displayLimit.set(3);

// this.aminService.getQuestionsByLanguageId(id).subscribe({
//     next:(res:IApiResponse<ILangauge[]>)=>{
//       if(res.Result){
//         this.GetQustionByTopicId.set(res.Data)
//         if(res.Data.length === 0){
//           this.errorMessage.set(res.Message || "ddd")
//         }
//       }else{
//  this.GetQustionByTopicId.set([])
// this.errorMessage.set("Error loading questions.");
//       }
//     }
//   })
  
// }




loadMore() {
this.displayLimit.update(currentValue => currentValue + 3)
}

 


}
