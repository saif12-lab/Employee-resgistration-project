import React from 'react'

export default function Header() {
    return (
        <header className="fixed top-0 left-0 w-full bg-blue-300 text-white shadow-md">
            <div className="mx-auto py-4 flex items-center justify-center">                 
                <h1 className="text-xl md:text-2xl font-semibold">
                    Employee Management System
                </h1>                

            </div>
        </header>
    );
}

