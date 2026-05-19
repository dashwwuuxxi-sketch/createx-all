

import img32 from "../assets/img32.svg";
import img33 from "../assets/img33.svg";
import img34 from "../assets/img34.svg";

const Section9 = () => {
  const posts = [
    {
      img: img32,
      category: "Marketing",
      date: "September 4, 2020",
      time: "36 min",
      title:
        "What is traffic arbitrage and does it really make money?",
      desc:
        "Pharetra, ullamcorper iaculis viverra parturient sed id sed. Convallis proin dignissim lacus, purus gravida...",
      action: "Listen →",
    },
    {
      img: img33,
      category: "Management",
      date: "August 25, 2020",
      time: "45 min",
      title:
        "What to do and who to talk to if you want to get feedback on the product",
      desc:
        "Neque a, senectus consectetur odio in aliquet nec eu. Ultricies ac nibh urna urna sagittis faucibus...",
      action: "Watch →",
    },
    {
      img: img34,
      category: "Design",
      date: "August 8, 2020",
      time: "",
      title:
        "Should you choose a creative profession if you are attracted to creativity?",
      desc:
        "Curabitur nisl tincidunt eros venenatis vestibulum ac placerat. Tortor, viverra sed vulputate ultrices...",
      action: "Read →",
    },
  ];

  return (
    <>
      <section>
        <div className="px-[20px] md:px-[60px] lg:px-[120px] xl:px-[200px] mt-[100px] lg:mt-[180px]">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-[30px]">
            <div className="text-center lg:text-left">
              <p className="uppercase tracking-[2px] text-[14px]">
                Our blog
              </p>
              <h2 className="text-[28px] md:text-[35px] font-bold mt-[10px]">
                Latest posts
              </h2>
            </div>
            <div className="flex justify-center lg:justify-end">
              <button className="bg-[#FF3F3A] text-white px-[20px] py-[12px] rounded-[5px] hover:opacity-90 duration-300">
                Go to blog
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px] mt-[60px]">
            {posts.map((post, index) => (
              <div
                key={index}
                className="rounded-[12px] overflow-hidden hover:shadow-xl duration-300" >
                <img
                  src={post.img}
                  alt={post.title}
                  className="w-full"
                />
                <div className="p-[20px]">
                  <div className="flex flex-wrap gap-[10px] text-gray-500 text-[14px]">
                    <p>{post.category}</p>
                    <p>{post.date}</p>
                    {post.time && <p>{post.time}</p>}
                  </div>
                  <h3 className="text-[22px] font-bold mt-[20px] leading-[34px]">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mt-[15px] leading-[28px]">
                    {post.desc}
                  </p>
                  <p className="mt-[20px] font-bold cursor-pointer hover:text-[#FF3F3A] duration-300">
                    {post.action}
                  </p>

                </div>
              </div>
            ))}

          </div>
        </div>
      </section>
    </>
  );
};

export default Section9;