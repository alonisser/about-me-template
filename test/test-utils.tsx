
import { render } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import App from '../src/App';
import Home from '../src/pages/Home';
import Resume from '../src/pages/Resume';
import ContactInfo from '../src/pages/ContactInfo';

const router = createMemoryRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'resume',
        element: <Resume />,
      },
      {
        path: 'contact-info',
        element: <ContactInfo />,
      },
    ],
  },
]);

export const renderWithRouter = () => {
  return render(<RouterProvider router={router} />);
};
