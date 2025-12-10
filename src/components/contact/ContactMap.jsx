import React from 'react'
import Nepal from '../../assets/images/Nepal.png'
function ContactMap() {
  return (
    <div className="bg-white flex p-10 justify-between">
        <div className="text-white rounded-2xl bg-white ">
             <iframe className='w-[90vh] h-[120vh] ' 
 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28262.43593962273!2d85.40919517270598!3d27.692436876197114!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb1acf27793fc5%3A0xfec900900962fa59!2sJhaukhel%2C%20Changunarayan!5e0!3m2!1sen!2snp!4v1764125520418!5m2!1sen!2snp"  loading="lazy"></iframe>
          </div>

       <div className=" p-6  bg-white ">
      {/* Name Fields */}
      <h1 className='font-bold text-2xl flex gap-2'>Contact <p className='text-orange-500 font-bold text-2xl'>Us</p></h1> <br />
      <p className='text-[#6B788E] font-medium'>If you have any queries, send us a message. Our Friendly team would love to hear from you. <br /> Feel free to contact us.</p> <br />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="mb-1 text-gray-700">First Name</label>
          <input
            type="text"
            className="w-full p-3 border rounded-xl "
          />
        </div>

        <div>
          <label className=" mb-1 text-gray-700">Last Name</label>
          <input
            type="text"
            className="w-full p-3 border rounded-xl "
          />
        </div>
      </div>

      {/* Email */}
      <div className="mt-4">
        <label className=" mb-1 text-gray-700">Email</label>
        <input
          type="email"
          className="w-full p-3 border rounded-xl "
        />
      </div>

      {/* Select */}
      <div className="mt-4">
        <label className=" mb-1 text-gray-700">What can we do for you</label>
        <select className="w-full p-3 border rounded-xl ">
          <option>Choose</option>
          <option>Support</option>
          <option>Service</option>
          <option>Feedback</option>
        </select>
      </div>

      {/* Phone Number */}
      <div className="mt-4">
        <label className=" mb-1 text-gray-700">Phone Number</label>
        <div className="flex">
          <div className="flex items-center p-3 border rounded-l-xl bg-gray-100">
            <img src={Nepal} alt=""/>+977  
          </div> 
          <input
            type="number"
            className="w-full p-2 border rounded-r-xl "
          />
        </div>
      </div>

      {/* Message */}
      <div className="mt-4">
        <label className=" mb-1 text-gray-700">Message</label>
        <textarea
          rows="5"
          className="w-full p-3 border rounded-xl"
        ></textarea>
      </div>

      {/* Button */}
      <div className="mt-6">
        <button className="w-full md:w-auto px-10 py-3 bg-[#0C6967] text-white rounded-full hover:bg-green-600 ">
          Send Message
        </button>
      </div>
    </div>


      </div>
  )
}

export default ContactMap