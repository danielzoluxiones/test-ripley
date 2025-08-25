import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs';
import { LoaderService } from './loader.service';

export const loaderInterceptor: HttpInterceptorFn = (req, next) => {
  
    const loaderServices = inject(LoaderService);

    loaderServices.show();

    console.log("loaderInterceptor")
   
    return next(req).pipe(
        finalize(() => loaderServices.hide())
    )
}