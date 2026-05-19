



import img9 from "../assets/img9.svg";
import img10 from "../assets/img10.svg";
import img11 from "../assets/img11.svg";
import img12 from "../assets/img12.svg";
import img13 from "../assets/img13.svg";
import img14 from "../assets/img14.svg";
import img15 from "../assets/img15.svg";
import img16 from "../assets/img16.svg";

const Section7 = () => {
  const team = [
    {
      img: img16,
      name: "Dianne Russell",
      job: "Founder and CEO",
    },
    {
      img: img9,
      name: "Jerome Bell",
      job: "Founder and Program Director",
    },
    {
      img: img10,
      name: "Kristin Watson",
      job: "Marketer, Curator of Marketing Course",
    },
    {
      img: img11,
      name: "Marvin McKinney",
      job: "PM, Curator of Management Course",
    },
    {
      img: img12,
      name: "Leslie Alexander Li",
      job: "Curator of HR & Recruiting Course",
    },
    {
      img: img13,
      name: "Kathryn Murphy",
      job: "Analyst and Marketing Specialist",
    },
    {
      img: img14,
      name: "Brooklyn Simmons",
      job: "Curator of Development Course",
    },
    {
      img: img15,
      name: "Cody Fisher",
      job: "UX Designer, Curator of Design Course",
    },
  ];

  return (
    <>
      <section>
        <div className="px-[20px] md:px-[60px] lg:px-[120px] xl:px-[200px] mt-[100px] lg:mt-[180px]">
          <div className="text-center">
            <p className="uppercase tracking-[2px] text-[14px]">
              Best tutors are all here
            </p>
            <h2 className="text-[28px] md:text-[35px] font-bold mt-[10px]">
              Meet our team
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[30px] mt-[60px]">
            {team.map((member, index) => (
              <div
                key={index}
                className="text-center group">
                <div className="overflow-hidden rounded-[12px] bg-[#FFCF2D]">
                  <img
                    className="w-full h-[320px] object-cover group-hover:scale-105 duration-300"
                    src={member.img}
                    alt={member.name}
                  />
                </div>
                <h3 className="mt-[20px] text-[20px] font-bold">
                  {member.name}
                </h3>
                <p className="text-gray-500 mt-[8px] leading-[26px] text-[15px]">
                  {member.job}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Section7;