

const events = [
  {
    date: "05 Aug",
    time: "11:00 – 14:00",
    title:
      "Formation of the organizational structure of the company in the face of uncertainty.",
    type: "Online master-class",
  },
  {
    date: "24 Jul",
    time: "11:00 – 12:30",
    title: "Building a customer service department. Best Practices.",
    type: "Online lecture",
  },
  {
    date: "10 Jul",
    time: "9:00 – 14:00",
    title:
      "Find and evaluate: search and assessment tools for candidates.",
    type: "Online workshop",
  },
];

const FormationFooter = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-6xl mx-auto px-4">

        {/* TITLE */}
        <p className="text-sm text-gray-400 mb-2">
          CHECK OTHER ONLINE EVENTS
        </p>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-center md:text-left">
            You may be interested in
          </h2>

          
          <div className="flex gap-4 text-gray-500 text-xl">
            <span>←</span>
            <span>→</span>
          </div>
        </div>

       
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

          {events.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-sm"
            >
              <p className="text-red-500 font-bold mb-1">
                {item.date}
              </p>

              <p className="text-sm text-gray-400 mb-4">
                {item.time}
              </p>

              <p className="font-medium text-gray-800 mb-2">
                {item.title}
              </p>

              <p className="text-sm text-gray-400 mb-6">
                {item.type}
              </p>

              <button className="w-full border border-orange-500 text-orange-500 py-2 rounded hover:bg-orange-500 hover:text-white transition">
                View more
              </button>
            </div>
          ))}

        </div>

        
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 mt-12 text-center">
          <p className="text-gray-700">
            Do you want more?
          </p>

          <button className="bg-orange-500 text-white px-6 py-3 rounded hover:bg-orange-600 w-full md:w-auto">
            Explore all events
          </button>
        </div>

      </div>
    </section>
  );
};

export default FormationFooter;