import { useContext, useState } from "react";

import "./App.css";
import StudentForm from "./components/StudentForm.jsx";
import StudentList from "./components/StudentList.jsx";
import EditModal from "./components/EditModal.jsx";
import { StudentContext } from "./context/StudentDataProvider.jsx";

function App() {
  const { isModalOpen } = useContext(StudentContext);

  return (
    <>
      <StudentForm />
      <StudentList />

      {isModalOpen && <EditModal />}
    </>
  );
}

export default App;
