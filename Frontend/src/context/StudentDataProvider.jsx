import React, { createContext, useState } from "react";

export const StudentContext = createContext([]);

export const StudentDataProvider = ({ children }) => {
  const [students, setStudents] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [studentToEdit, setStudentToEdit] = useState(null);

  return (
    <StudentContext.Provider
      value={{
        students,
        setStudents,
        isModalOpen,
        setIsModalOpen,
        studentToEdit,
        setStudentToEdit,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};
