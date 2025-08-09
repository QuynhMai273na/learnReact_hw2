import './index.css';
import Header from './Header';
import Form from './Form';

// Break into separate App/Header/Form components, put in separate files with their own name
export default function App() {
  return (
    <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
      <Header />
      <Form />
    </div>
  );
}
