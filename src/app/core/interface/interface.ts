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
  qustionId: number;       // Primary Key
  langugeTopicId: number;  // Foreign Key from Topic table
  qustion: string;         // Question text ()
  anser: string;           // Answer text ()
  isPhotos: number;        // 0 for No, 1 for Yes
  caretdate: string | Date; // API se string aati hai, baad mein Date mein convert ho sakti hai
  isdelete: number;        // Soft delete flag (0 or 1)
}

export interface IApiResponse<T> {
    Message: string;
    Result: boolean;
    Data: T;
}




