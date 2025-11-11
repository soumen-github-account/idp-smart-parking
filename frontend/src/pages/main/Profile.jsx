// import React, { useState } from 'react'
// import NavSystem from '../../components/navbar/NavSystem'
// import { MdEdit } from "react-icons/md";
// import profile_icon from "../../assets/profile.jpg"
// import { Check } from 'lucide-react';

// const Profile = () => {
//     const [profileImage, setProfileImage] = useState('');

//     const [gender, setGender] = useState('male')
//     const [edit, setEdit] = useState(false)

//     const handleImageChange = (e) => {
//         const file = e.target.files[0]
//         if (file) {
//         const imageUrl = URL.createObjectURL(file)
//         setProfileImage(imageUrl)
//         }
//     }
//   return (
//     <div>
//         <NavSystem title={"Profile"} />

//         <div className="sm:pt-23 pt-16 flex items-center justify-center">
//             <div className="min-w-[80vw] flex flex-col items-center">
//                 <input onChange={handleImageChange} accept="image/*" type="file" id='imgInput' hidden />
//                 <label htmlFor="imgInput">
//                 <div className='rounded-full relative'>
//                     <img src={profileImage || profile_icon} className='rounded-full w-25' alt="" />
//                     <MdEdit className='absolute bg-primary rounded-full p-1 text-white text-2xl border-3 border-white right-0 bottom-2' />
//                 </div>
//                 </label>
//                 <div className='w-full'>
//                     <div className='flex flex-col gap-1 mt-3'>
//                         <label htmlFor="" className='text-t2 font-medium'>Full Name</label>
//                         <input type="text" value='Soumen das' className='border-2 border-primary rounded-full px-4 py-2 text-t1' />
//                     </div>

//                     <div className='flex flex-col gap-1 mt-3'>
//                         <label htmlFor="" className='text-t2 font-medium'>Email</label>
//                         <input type="email" value='soumen@gmail.com' className='border-2 border-primary rounded-full px-4 py-2 text-t1' />
//                     </div>

//                     <div className='flex flex-col gap-1 mt-3'>
//                         <label htmlFor="" className='text-t2 font-medium'>First Name</label>
//                         <input type="date" className='border-2 border-primary rounded-full px-4 py-2 text-t1' />
//                     </div>

//                     <div className='flex w-full items-center justify-between mt-5'>
//                         <div onClick={()=>setGender('male')} className={`rounded-full flex items-center justify-between gap-4 py-2 px-5 ${gender === 'male' ? 'border-2 border-primary' : ' border-1 border-gray-300'}`}>
//                             <div className={`rounded-full w-6 h-6 border-1 border-gray-300 ${gender === 'male' ? 'bg-primary' : ''}`}><Check className='text-white w-[19px] ml-0.5' /></div>
//                             Male
//                         </div>

//                         <div onClick={()=>setGender('female')} className={`rounded-full flex items-center justify-between gap-4 py-2 px-5 ${gender === 'female' ? 'border-2 border-primary' : ' border-1 border-gray-300'}`}>
//                             <div className={`rounded-full w-6 h-6 border-1 border-gray-300 ${gender === 'female' ? 'bg-primary' : ''}`}><Check className='text-white w-[19px] ml-0.5' /></div>
//                             Female
//                         </div>
//                     </div>

//                     <div className='flex w-full items-center justify-between mt-5 gap-2'>
//                         <div onClick={()=>setEdit(true)} className={`flex items-center justify-center gap-5 ${edit ? 'bg-slate-200 text-slate-400' : 'bg-primary text-white'} rounded-full cursor-pointer w-full py-2`}>
//                             <MdEdit />
//                             Edit
//                         </div>
//                         <div onClick={()=>setEdit(false)} className={`flex items-center justify-center gap-5 ${edit ? 'bg-primary text-white' : 'bg-slate-200 text-slate-400'} rounded-full cursor-pointer w-full py-2`}>
//                             Save
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     </div>
//   )
// }

// export default Profile

import React, { useState } from 'react'
import NavSystem from '../../components/navbar/NavSystem'
import { MdEdit } from "react-icons/md"
import profile_icon from "../../assets/profile.jpg"
import { Check } from 'lucide-react'

const Profile = () => {
  const [profileImage, setProfileImage] = useState('')
  const [gender, setGender] = useState('male')
  const [edit, setEdit] = useState(false)

  const [formData, setFormData] = useState({
    fullName: 'Soumen Das',
    email: 'soumen@gmail.com',
    dob: '',
  })

  // ✅ handle input file change (show preview)
  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const imageUrl = URL.createObjectURL(file)
      setProfileImage(imageUrl)
    }
  }

  // ✅ handle text input changes
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  // ✅ handle save
  const handleSave = () => {
    setEdit(false)
    console.log("Saved profile:", {
      ...formData,
      gender,
      profileImage,
    })
  }

  return (
    <div>
      <NavSystem title={"Profile"} />

      <div className="sm:pt-23 pt-16 flex items-center justify-center">
        <div className="min-w-[80vw] md:min-w-[30vw] flex flex-col items-center">

          {/* Profile Image Upload */}
          <input
            onChange={handleImageChange}
            type="file"
            id="imgInput"
            accept="image/*"
            hidden
          />
          <label htmlFor="imgInput" className="cursor-pointer">
            <div className="rounded-full relative">
              <img
                src={profileImage || profile_icon}
                className="rounded-full w-28 h-28 object-cover border-4 border-white shadow-md"
                alt="Profile"
              />
              <MdEdit className="absolute bg-primary rounded-full p-1 text-white text-2xl border-3 border-white right-1 bottom-1" />
            </div>
          </label>

          {/* Form Fields */}
          <div className="w-full mt-5">
            {/* Full Name */}
            <div className="flex flex-col gap-1 mt-3">
              <label className="text-t2 font-medium">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                disabled={!edit}
                className={`border-2 rounded-full px-4 py-2 text-t1 focus:outline-none ${
                  edit
                    ? "border-primary focus:ring-2 focus:ring-primary"
                    : "border-gray-300 bg-gray-100"
                }`}
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1 mt-3">
              <label className="text-t2 font-medium">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                disabled={!edit}
                className={`border-2 rounded-full px-4 py-2 text-t1 focus:outline-none ${
                  edit
                    ? "border-primary focus:ring-2 focus:ring-primary"
                    : "border-gray-300 bg-gray-100"
                }`}
              />
            </div>

            {/* DOB */}
            <div className="flex flex-col gap-1 mt-3">
              <label className="text-t2 font-medium">Date of Birth</label>
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                disabled={!edit}
                className={`border-2 rounded-full px-4 py-2 text-t1 focus:outline-none ${
                  edit
                    ? "border-primary focus:ring-2 focus:ring-primary"
                    : "border-gray-300 bg-gray-100"
                }`}
              />
            </div>

            {/* Gender */}
            <div className="flex w-full items-center justify-between mt-5">
              {['male', 'female'].map((g) => (
                <div
                  key={g}
                  onClick={() => edit && setGender(g)}
                  className={`rounded-full flex items-center justify-between gap-4 py-2 px-5 cursor-pointer transition-all ${
                    gender === g
                      ? 'border-2 border-primary text-primary'
                      : 'border-2 border-gray-300 text-gray-500'
                  } ${!edit && 'opacity-60 cursor-not-allowed'}`}
                >
                  <div
                    className={`rounded-full w-6 h-6 border-2 border-gray-300 flex items-center justify-center ${
                      gender === g ? 'bg-primary' : ''
                    }`}
                  >
                    {gender === g && <Check className="text-white w-[18px]" />}
                  </div>
                  {g.charAt(0).toUpperCase() + g.slice(1)}
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex w-full items-center justify-between mt-6 gap-2">
              <div
                onClick={() => setEdit(true)}
                className={`flex items-center justify-center gap-3 ${
                  edit
                    ? 'bg-slate-200 text-slate-400'
                    : 'bg-primary text-white hover:bg-green-700'
                } rounded-full cursor-pointer w-full py-2 transition`}
              >
                <MdEdit />
                Edit
              </div>
              <div
                onClick={handleSave}
                className={`flex items-center justify-center gap-3 ${
                  edit
                    ? 'bg-primary text-white hover:bg-green-700'
                    : 'bg-slate-200 text-slate-400'
                } rounded-full cursor-pointer w-full py-2 transition`}
              >
                <Check />
                Save
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Profile
