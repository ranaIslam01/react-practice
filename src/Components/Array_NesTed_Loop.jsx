const Array = () => {
  const collageData = [
    {
      id: 1,
      name: "DPI Dinajpur",
      city: "Dinajpur",
      website: "www.dpi.edu.com",
      student: [
        {
          name: "Rana Islam",
          age: 20,
          email: "dev.rana.cse@gmail.com",
        },
      ],
    },
    {
      id: 2,
      name: "TPI Thakurgaon",
      city: "Thakurgaon",
      website: "www.thakpoly.bd.com",
      student: [
        {
          name: "Rakib Islam",
          age: 19,
          email: "dev.rakib.cse@gmail.com",
        },
      ],
    },
    {
      id: 3,
      name: "RPI Rangpur",
      city: "Rangpur",
      website: "www.rpi.com",
      student: [
        {
          name: "Rony Islam",
          age: 18,
          email: "dev.rony.cse@gmail.com",
        },
      ],
    },
  ];
  return (
      <div>
        {
          // Collage Data
          collageData.map((data,index)=> (
            <div key={index} className="border m-10 p-10">
              <ul className="flex flex-col gap-3">
                <h1 className="text-2xl">Collage data</h1>
                <li className="list-disc ml-10">
                  <h1>Name: {data.name}</h1>
                </li>
                <li className="list-disc ml-10">
                  <h1>City: {data.city}</h1>
                </li>
                <li className="list-disc ml-10">
                  <h1>Website: {data.website}</h1>
                </li>

                {/* Student Data */}
                {
                  data.student.map((std,index) => (
                    <div key={index} className="ml-8">
                      <h1 className="text-2xl my-4">Student Data</h1>
                      <ul className="flex flex-col gap-3">
                        <li className="list-disc ml-10">
                            <h1>Name: {std.name}</h1>
                        </li>
                        <li className="list-disc ml-10">
                            <h1>Age: {std.age}</h1>
                        </li>
                        <li className="list-disc ml-10">
                            <h1>Email: {std.email}</h1>
                        </li>
                      </ul>
                    </div>
                  ))
                }
              </ul>
            </div>
          ))
        }
      </div>
  );
};
export default Array;
