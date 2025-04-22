import { QueryParameterService } from "@app/shared/services/local/query-parameter-service/query-parameter-service";

export class CanUseQueryParameter<T> {
    queryParameter!: QueryParameterService<any>;
  
    setQueryParameter(param: QueryParameterService<T>) {
      this.queryParameter = param;
    }
  }
  