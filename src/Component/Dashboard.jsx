import React, { useState } from "react"
import { MdEdit } from "react-icons/md";
import Switch from "react-switch"
import AddStudent from "./Modal/AddStudent";
import TablePagination from "@mui/material/TablePagination";



export default function Dashboard() {
  const [isChecked, setIsChecked] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const data = [
    { id: 1, firstName: "Saif", lastName: "Choudhary", contact: "845678654", email: "saif@gmail.com" },
    { id: 2, firstName: "Yogesh", lastName: "Yadav", contact: "845678654", email: "yogesh@gmail.com" },
    { id: 3, firstName: "Sam", lastName: "Smith", contact: "845678654", email: "sam@gmail.com" },
  ]

  const handleToggle = (id) => {
    setIsChecked(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  }
  return (
    <div className="">
      <div className="flex justify-end">
        <button className="bg-blue-200 px-10 py-2 mb-4 rounded-lg text-xl border-2"
          onClick={() => setOpenModal(true)}
        >
          Add Student
        </button>
      </div>
      <div className="w-full bg-white shadow-2xl rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-lg">
            <thead className="bg-blue-400">
              <tr>
                <th className="px-10 py-5 text-left font-semibold text-gray-700 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-10 py-5 text-left font-semibold text-gray-700 uppercase tracking-wider">
                  First Name
                </th>
                <th className="px-10 py-5 text-left font-semibold text-gray-700 uppercase tracking-wider">
                  Last Name
                </th>
                <th className="px-10 py-5 text-left font-semibold text-gray-700 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-10 py-5 text-left font-semibold text-gray-700 uppercase tracking-wider">
                  Active
                </th>
                <th className="px-10 py-5 text-left font-semibold text-gray-700 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-10 py-5 text-left font-semibold text-gray-700 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {data.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-blue-50 transition duration-200"
                >
                  <td className="px-10 py-6 font-medium text-gray-800">
                    {item.id}
                  </td>
                  <td className="px-10 py-6 text-gray-700">
                    {item.firstName}
                  </td>
                  <td className="px-10 py-6 text-gray-700">
                    {item.lastName}
                  </td>
                  <td className="px-10 py-6 text-gray-700">
                    {item.email}
                  </td>
                  <td className="px-10 py-6 text-gray-700">
                    <Switch
                      onChange={() => handleToggle(item.id)}
                      checked={isChecked[item.id] || false}
                    />
                  </td>
                  <td className="px-10 py-6 text-gray-700">
                    {item.contact}
                  </td>
                  <td className="px-10 py-6 text-gray-700">
                    <MdEdit
                      size={16}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

      <AddStudent
        openModal={openModal}
        onClose={() => setOpenModal(false)}
      />
      <TablePagination
        component="div"
        count={data.length}
        page={page}
        onPageChange={(event, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(event) => {
          setRowsPerPage(parseInt(event.target.value, 10));
          setPage(0);
        }}
      />
    </div>
  )
}
