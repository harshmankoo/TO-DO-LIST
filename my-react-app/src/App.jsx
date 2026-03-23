import { BrowserRouter,Routes,Route } from 'react-router-dom';
import './App.css'
import BasicTodoList from "./BasicTodoList"
import SubTaskPage from "./SubTaskPage";

function App() {

  return (
    <>
      <BrowserRouter>
      <div>
        <Routes>
          <Route path="/" element={<BasicTodoList />} />
         <Route path="/subtask/:id" element={<SubTaskPage />} />
        </Routes>
        </div>
      </BrowserRouter>
    </>
  )
}

export default App
