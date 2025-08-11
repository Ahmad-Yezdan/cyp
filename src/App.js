
import './App.scss';
import AuthContextProvider from './context/AuthContext';
import Routes from "./pages/Routes"
import { ToastContainer } from 'react-toastify';
import '../node_modules/bootstrap/dist/js/bootstrap.bundle';



function App() {
   
  return (
    <>
    <AuthContextProvider>
    <Routes/>
     </AuthContextProvider>
     <ToastContainer/>
   
     </>
  );
}

export default App;
