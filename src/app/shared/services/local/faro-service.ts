import { Injectable } from '@angular/core';
import { FetchTransport, faro } from '@grafana/faro-web-sdk';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class FaroService {
  public saveTransportsRef: FetchTransport = null;

  public setTransportRef(token: string): void {
    this.saveTransportsRef = this.generateTransportValue(token);
  }

  public refreshTransportRef(token: string): void {
    faro?.pause();
    faro?.transports?.remove(this.saveTransportsRef);
    this.saveTransportsRef = this.generateTransportValue(token);
    faro?.transports?.add(this.saveTransportsRef);
    faro?.unpause();
  }

  private generateTransportValue(token): FetchTransport {
    return new FetchTransport({
      url: environment.api().telemetry,
      requestOptions: { headers: { Authorization: `Bearer ${token}` } },
    });
  }
}
