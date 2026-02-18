import React from "react";
import { useForm } from "react-hook-form";

export default function AddStudent({ openModal, onClose }) {
  const { register, formState: { errors }, handleSubmit } = useForm()

  const onSubmit = (data) => {
    console.log(data)
  }
  return (
    <>
      {openModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-[#000]/30">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
              Add Student
            </h2>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit(onSubmit)}>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 text-start">
                  First Name<span className='text-red-600'>*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter first name"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  {...register("firstname", { required: true })}
                />
                {errors.firstname?.type === "required" && (
                  <p role="alert" className='text-red-600 text-start'>First name is required</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 text-start">
                  Last Name<span className='text-red-600'>*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter last name"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  {...register("lastname", { required: true })}
                />
                {errors.lastname?.type === "required" && (
                  <p role="alert" className='text-red-600 text-start'>Last name is required</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 text-start">
                  Email<span className='text-red-600'>*</span>
                </label>
                <input
                  type="email"
                  placeholder="Enter email"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  {...register("email", { required: true })}
                />
                {errors.email?.type === "required" && (
                  <p role="alert" className='text-red-600 text-start'>Email is required</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 text-start">
                  Contact<span className='text-red-600'>*</span>
                </label>
                <input
                  type="tel"
                  placeholder="Enter contact number"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  {...register("contact", { required: true })}
                />
                {errors.contact?.type === "required" && (
                  <p role="alert" className='text-red-600 text-start'>Contact is required</p>
                )}
              </div>
              <div className="md:col-span-2 flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-700"
                  onClick={onClose}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Add Student
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </>
  );
}
