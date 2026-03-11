import { Outlet } from 'react-router';
import { Header } from '../components/Header';

export function Layout() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <div className="pt-[120px] flex-1 flex flex-col">
        <Outlet />
      </div>
    </div>
  );
}