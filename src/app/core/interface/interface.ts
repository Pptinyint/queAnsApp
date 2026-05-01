export interface ILangauge {
    langugeId: number,
    lagugename: string,
    Logo: string
}
export const InitialLangaugeValue: ILangauge = {
    langugeId: 0,
    lagugename: "",
    Logo: ""
}

export interface ITopic {
  lagufeTopicId: number;
  langugeId: number;
  topicname: string;
  ordernumber: number;
  lagugename?: string; 
}

export interface IQuestion {
  qustionId: number;    
  langugeTopicId: number;  
  qustion: string;       
  anser: string;      
  isPhotos: number;       
  caretdate: string | Date; 
  isdelete: number;       
}

export interface IApiResponse<T> {
    Message: string;
    Result: boolean;
    Data: T;
}




