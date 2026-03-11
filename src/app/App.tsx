import { RouterProvider } from 'react-router';
import { router } from './routes';
import { DropdownProvider } from './contexts/DropdownContext';

export default function App() {
  return (
    <DropdownProvider>
      <RouterProvider router={router} />
    </DropdownProvider>
  );
}