
import Sidebar from '../components/Sidebar'
import RightSidebar from '../components/RightSidebar'
import ChatContainer from '../components/Chatcontainer'
import { useState } from 'react'
//35


const Homepage = () => {
  const [selecteduser,setSelectedUser] =useState(false)
 return (
  <div
    className={`border w-full h-screen sm:px-[15%] sm:py-[5%]`}
  >
    <div
      className={`backdrop-blur-xl border-2 border-gray-600 rounded-2xl
      overflow-hidden grid grid-cols-1 relative h-full
      ${selecteduser ? 'md:grid-cols-[1fr_1.5fr_1fr] xl:grid-cols-[1fr_2fr_1fr]' : 'md:grid-cols-2'}`}
    >
      <Sidebar selecteduser={selecteduser} setselecteduser={setSelectedUser} />
      <ChatContainer selecteduser={selecteduser} setselecteduser={setSelectedUser} />
      <RightSidebar selecteduser={selecteduser} setselecteduser={setSelectedUser} />
    </div>
  </div>
);

}

export default Homepage
