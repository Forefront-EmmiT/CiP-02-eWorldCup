import './App.css';
import './components/FormComponent/FormComponent';
import FormComponent from './components/FormComponent/FormComponent';

function App() {
  return (
    <>
      <h1>Round Robin Tournament Calculator</h1>
      <p className="description">
        Calculate tournament matches and find opponents in a round robin format.
      </p>
      <FormComponent />
    </>
  );
}

export default App;
