const Formation = () => {
  return (
    <section className="bg-orange-100 py-24 relative overflow-hidden">
      
      
      <div className="max-w-4xl mx-auto text-center px-4">
        
        <p className="text-orange-500 text-sm tracking-widest mb-4">
          ONLINE LECTURE
        </p>

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
          Formation of the organizational structure of the company in the face of uncertainty
        </h1>

      </div>

   
      <div className="absolute left-0 bottom-0 opacity-20">
        <div className="w-40 h-40 border-4 border-orange-300 rounded-full"></div>
      </div>

     
      <div className="absolute right-10 top-10 grid grid-cols-6 gap-2 opacity-30">
        {Array.from({ length: 24 }).map((_, i) => (
          <div key={i} className="w-1 h-1 bg-gray-400 rounded-full"></div>
        ))}
      </div>

    </section>
  );
};























<section className="bg-gray-50 py-16">
  <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10">

   
    <div>
      <h2 className="text-2xl font-bold mb-6">
        We will talk about:
      </h2>

      <ul className="space-y-4 text-gray-700">
        <li>
          <span className="text-red-500 font-semibold">Theme 1.</span> Aliquet lectus urna viverra in odio.
        </li>
        <li>
          <span className="text-red-500 font-semibold">Theme 2.</span> Orci commodo, viverra orci mollis et euismod.
        </li>
        <li>
          <span className="text-red-500 font-semibold">Theme 3.</span> Sagittis vitae facilisi rutrum amet mauris quisque vel.
        </li>
        <li>
          <span className="text-red-500 font-semibold">Theme 4.</span> In id dolor quis nunc, urna hendrerit pharetra.
        </li>
      </ul>
    </div>

    
    <div className="bg-white p-6 rounded-lg shadow-md">
      
      <p className="text-xs text-gray-400 mb-2">TIME</p>
      <p className="text-red-500 font-semibold mb-4">
        August 5, 11:00 – 14:00
      </p>

      <p className="text-xs text-gray-400 mb-2">PRICE</p>
      <p className="text-red-500 font-semibold mb-4">
        Free
      </p>

      <p className="text-sm text-red-500 mb-4 cursor-pointer">
        EVENT ON FACEBOOK
      </p>

      <button className="w-full bg-orange-500 text-white py-3 rounded hover:bg-orange-600 transition">
        Join the event
      </button>

    </div>

  </div>
</section>




    {}
<section className="bg-white py-16">
  <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-10">

   
    <div className="bg-yellow-400 p-6 rounded-lg">
      <img
        src="https://via.placeholder.com/300x400"
        alt="speaker"
        className="rounded"
      />
    </div>

    
    <div>
      <p className="text-sm text-gray-400 mb-2">SPEAKER</p>

      <h3 className="text-2xl font-bold mb-2">
        Kathryn Murphy
      </h3>

      <p className="text-gray-500 mb-4">
        Analyst and Marketing specialist in IT company
      </p>

      <p className="text-gray-600 text-sm mb-6 max-w-md">
        Mattis adipiscing aliquam eu proin metus a iaculis faucibus. Tempus curabitur venenatis, vulputate venenatis fermentum amet.
      </p>

     
      <div className="flex gap-4 text-gray-400 text-sm">
        <span>fb</span>
        <span>tw</span>
        <span>in</span>
      </div>

    </div>

  </div>
</section>

export default Formation;