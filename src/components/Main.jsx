import { Link } from "react-router-dom";


const main = [
  {
    date: "05",
    month: "August",
    time: "11:00 – 14:00",
    title:
      "Formation of the organizational structure of the company in the face of uncertainty.",
    type: "Online master-class",
    active: false,
  },
  {
    date: "24",
    month: "July",
    time: "11:00 – 12:30",
    title: "Building a customer service department. Best Practices.",
    type: "Online lecture",
    active: false,
  },
  {
    date: "16",
    month: "July",
    time: "10:00 – 13:00",
    title:
      "How to apply methods of speculative design in practice. Worldbuilding prototyping.",
    type: "Online workshop",
    active: true,
  },
  {
    date: "10",
    month: "July",
    time: "9:00 – 14:00",
    title:
      "Find and evaluate: search and assessment tools for candidates.",
    type: "Online workshop",
    active: false,
  },
  {
    date: "27",
    month: "June",
    time: "15:00 – 19:00",
    title:
      "Connection to Microsoft Excel and Google Sheets, Data Visualization in Power BI.",
    type: "Online master-class",
    active: false,
  },
  {
    date: "15",
    month: "June",
    time: "10:00 – 12:00",
    title:
      "Marketing or growth hacking: main differences and what business needs.",
    type: "Online lecture",
    active: false,
  },
  {
    date: "02",
    month: "June",
    time: "11:00 – 13:00",
    title:
      "How to brief a client and present your design to approve it from the first show.",
    type: "Online lecture",
    active: false,
  },
  {
    date: "29",
    month: "May",
    time: "11:00 – 12:00",
    title:
      "Who is a project manager and do I want to be PM?",
    type: "Online lecture",
    active: false,
  },
  {
    date: "18",
    month: "May",
    time: "10:00 – 12:00",
    title:
      "The company's business page as an additional tool to support the announcement of vacancies.",
    type: "Online lecture",
    active: false,
  },
];



const Main = () => {
  return (
    <main className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4">

        
        <p className="text-center text-sm text-gray-400 tracking-widest mb-2">
          OUR EVENTS
        </p>

        <h1 className="text-center text-2xl md:text-4xl font-bold mb-10">
          Lectures, workshops & master-classes
        </h1>

      
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">

          <div className="flex gap-4 flex-wrap">
            <select className="border px-3 py-2 rounded text-sm">
              <option>all themes</option>
            </select>

            <select className="border px-3 py-2 rounded text-sm">
              <option>newest</option>
            </select>

            <select className="border px-3 py-2 rounded text-sm w-20">
              <option>9</option>
            </select>

            <span className="text-sm text-gray-400">
              events per page
            </span>
          </div>

          <input
            type="text"
            placeholder="Search event..."
            className="border px-4 py-2 rounded w-full md:w-64 text-sm"
          />
        </div>

        
        <div className="flex flex-col gap-4">
          {main.map((item, index) => (
            <div
              key={index}
              className={`flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-6 rounded-lg border ${
                item.active
                  ? "bg-white shadow-md"
                  : "bg-white"
              }`}
            >
              
              
              <div className="flex items-center gap-4 w-full md:w-1/4">
                <div className="text-3xl font-bold text-red-500">
                  {item.date}
                </div>
                <div>
                  <p className="font-medium">{item.month}</p>
                  <p className="text-sm text-gray-400">
                    {item.time}
                  </p>
                </div>
              </div>

              
              <div className="w-full md:w-2/4">
                <p className="font-medium text-gray-800">
                  {item.title}
                </p>
                <p className="text-sm text-gray-400">
                  {item.type}
                </p>
              </div>

              
              <div className="w-full md:w-1/4 md:flex md:justify-end">
                
              
                <Link to={"/Events2"}>
                <button
                  className={`px-5 py-2 rounded border transition ${
                    item.active
                      ? "bg-orange-500 text-white border-orange-500"
                      : "text-orange-500 border-orange-500 hover:bg-orange-500 hover:text-white"
                  }`}
                >
                  View more
                </button>
                </Link>
            
                
              </div>

            </div>
          ))}
        </div>

        
        <div className="flex justify-center mt-10 gap-4 text-sm">
          <span className="text-red-500">1</span>
          <span>2</span>
          <span>3</span>
          <span>4</span>
          <span>→</span>
        </div>

      </div>
    </main>
  );
};

export default Main;