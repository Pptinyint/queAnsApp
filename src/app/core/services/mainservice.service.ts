import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Constant } from '../Constant/constant';
import { Observable } from 'rxjs';
import { IApiResponse, ILangauge, IQuestion, ITopic } from '../interface/interface';

@Injectable({
  providedIn: 'root'
})
export class MainserviceService {
http = inject(HttpClient)
  constructor() { }

  getAllLanguages(): Observable<IApiResponse<ILangauge[]>>{
    return this.http.get<IApiResponse<ILangauge[]>>(environment.api_url+Constant.API_END_POINT.GET_ALL_LANGUGES)
  }

GetTopicsByLanguageId(id: number): Observable<IApiResponse<ITopic[]>> {  
  return this.http.get<IApiResponse<ITopic[]>>(
    `${environment.api_url}${Constant.API_END_POINT.GET_TOPICS_BY_LANG}/${id}`
  );
}

GetQustionByTopicId(topicId: number): Observable<IApiResponse<IQuestion[]>> {
  return this.http.get<IApiResponse<IQuestion[]>>(
    `${environment.api_url}${Constant.API_END_POINT.GET_QUESTION_BY_TOPIC_ID}/${topicId}`
  );
}


getQuestionsByLanguageId(langId: number): Observable<IApiResponse<IQuestion[]>> {
  return this.http.get<IApiResponse<IQuestion[]>>(
    `${environment.api_url}${Constant.API_END_POINT.GET_QUESTION_BY_LANGUAGE_ID}/${langId}`
  );
}

}
