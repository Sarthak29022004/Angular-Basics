import { Routes } from '@angular/router';
import { BindingComponent } from './binding/binding.component';
import { DirectiveComponent } from './directive/directive.component';
import { HeaderComponent } from './header/header.component';
import { AppNavbar } from './Navbar/navbar.component';
import { AttributeDirectiveComponent } from './attribute-directive/attribute-directive.component';
import { StructuralDirectivesComponent } from './structural-directives/structural-directives.component';
import { PipeComponent } from './pipe/pipe.component';
import { TemplateFormComponent } from './template-form/template-form.component';
import { ReactiveFormComponent } from './reactive-form/reactive-form.component';
import { GetApiComponent } from './get-api/get-api.component';
import { PostApiComponent } from './post-api/post-api.component';
import { LifeCycleEventComponent } from './life-cycle-event/life-cycle-event.component';

export const routes: Routes = [
    {
        path: 'app-binding',
        component:BindingComponent
    },
    {
        path: 'directive',
        component: DirectiveComponent
    },
    {
        path:'header',
        component:HeaderComponent
    },
    {
        path:'navbar',
        component: AppNavbar
    },
    {
        path:'attribute-directive',
        component:AttributeDirectiveComponent
    },
    {
        path:'structural-directive',
        component:StructuralDirectivesComponent
    },
    {
        path:'pipes',
        component:PipeComponent
    },
    {
        path:'app-template-form',
        component:TemplateFormComponent
    },
    {
        path:'app-reactive-form',
        component:ReactiveFormComponent
    },
    {
        path:'app-get-api',
        component:GetApiComponent
    },
    {
        path:'app-post-api',
        component:PostApiComponent
    },
    {
        path:'app-clce',
        component:LifeCycleEventComponent
    }
];
