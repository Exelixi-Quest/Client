import { RouteObject } from 'react-router-dom';
import { lazy } from 'react';
import { JoiningForm } from './containers/Landing/components/JoiningForm';
import { ExploreExelixi } from './containers/Landing/components/ExploreExelixi';
import { BusinessAutomationForm } from './containers/Landing/components/BusinessAutomationForm';
import { DevOpsAISupportForm } from './containers/Landing/components/DevOpsAISupportForm';
import { About } from './containers/Landing/components/About';
import { Contact } from './containers/Landing/components/Contact';

// Lazy load components for better performance
const Landing = lazy(() => import('./containers/Landing'));
const LandingLayout = lazy(() => import('./containers/Landing/layout'));
const Company = lazy(() => import('./containers/Company'));
const CompanyLayout = lazy(() => import('./containers/Company/layout'));
const SignIn = lazy(() => import('./containers/Authentication/index'));

export const landingRoutes: RouteObject[] = [
  {
    path: '/',
    element: <LandingLayout />,
    children: [
      {
        path: '/',
        element: <Landing />
      },{
        path: '/join',
        element: <JoiningForm />
      },{
        path: '/sign-in',
        element: <SignIn />
      },{
        path: '/explore',
        element: <ExploreExelixi />
      },{
        path: '/automate-business',
        element: <BusinessAutomationForm />
      },{
        path: '/devops-ai-support',
        element: <DevOpsAISupportForm />
      },{
        path: '/about',
        element: <About />
      },{
        path: '/contact',
        element: <Contact />
      },{
        path: '*',
        element: <Landing />
      }
    ]
  },
  {
    path: '/company',
    element: <CompanyLayout />,
    children: [
      {
        path: '/company',
        element: <Company />
      },{
        path: '/company-contact',
        element: <Contact />
      }
    ]
  }
];