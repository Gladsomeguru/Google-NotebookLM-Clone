import { Routes } from '@angular/router';
import { UploadPageComponent } from './upload-page/upload-page.component';
import { PdfViewPageComponent } from './pdf-view-page/pdf-view-page.component';

export const routes: Routes = [
    { path: "", component: UploadPageComponent },
    {path: "home", component: PdfViewPageComponent}
];
