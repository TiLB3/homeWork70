import './App.css'
import ToolBar from "./components/UI/ToolBar/ToolBar.tsx";
import {Route, Routes} from "react-router-dom";
import Home from "./containers/Home/Home.tsx";
import AddContact from "./containers/AddContact/AddContact.tsx";
import EditContact from "./containers/EditContact/EditContact.tsx";

const App = () => {

  return (
    <>
      <ToolBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/new-contact" element={<AddContact />} />
        <Route path="/contact/edit/:id" element={<EditContact />} />
        <Route path="*" element={<h1>Not Found</h1>} />
      </Routes>
    </>
  )
};

export default App
