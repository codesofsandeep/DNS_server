import React from 'react'
import SideMenu from '../dashboard/sidemenu/SideMenu'
import Header from '../dashboard/header/Header'
import Memory from '../dashboard/memoryDetails/Memory'

function Settings() {
    return (
        <>
            <div className="flex h-screen overflow-hidden">
                {/* Left Sidebar */}
                <SideMenu />

                {/* Main Content */}
                <div className="flex-1 flex flex-col overflow-y-auto bg-gray-100">
                    <Header />
                    <Memory />

                    <div>
                        Settings
                    </div>
                </div>
            </div>
        </>
    )
}

export default Settings
