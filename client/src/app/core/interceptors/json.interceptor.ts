import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpResponse
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

/**
 * Intercepteur HTTP pour assurer la désérialisation correcte des réponses JSON
 */
@Injectable()
export class JsonInterceptor implements HttpInterceptor {
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // S'assurer que le content-type est correct
    if (!request.headers.has('Content-Type')) {
      request = request.clone({
        setHeaders: {
          'Content-Type': 'application/json'
        }
      });
    }

    // S'assurer que l'Accept header inclut application/json
    if (!request.headers.has('Accept')) {
      request = request.clone({
        setHeaders: {
          'Accept': 'application/json'
        }
      });
    }

    return next.handle(request).pipe(
      map((event: HttpEvent<any>) => {
        if (event instanceof HttpResponse) {
          // Assurer que la réponse est traitée comme JSON
          if (typeof event.body === 'string') {
            try {
              const body = JSON.parse(event.body);
              return event.clone({ body });
            } catch (e) {
              return event;
            }
          }
        }
        return event;
      })
    );
  }
}
