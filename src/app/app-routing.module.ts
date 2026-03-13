import { loadRemoteModule } from '@angular-architects/module-federation';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path : 'remote',
    loadChildren : () => loadRemoteModule({
      type : 'module',
     remoteEntry: "https://remote-9i8ps2r64-mohans-projects-8dfb1e6b.vercel.app/remoteEntry.js",
      exposedModule : './AppModule'
    }).then(m => m.AppModule)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
