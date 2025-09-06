import React from "react";
import jimny from "../../public/jimny-Bu7_zXj9.webp";
import Image from "next/image";
import Link from "next/link";

const page = () => {
  return (
    <main className="p-4">
      {Array.from([1, 2, 3,4,5,6,7])?.map((value, index) => (
        <Link href={`/blog/${"dsd"}`} key={index}>
          <div className="flex mt-2 border-b">
            <Image
              src={jimny}
              alt="GRAND VITARA"
              className="object-cover w-84"
            />
            <div className="car-info-container">
              <p className="text-2xl font-bold flex-auto">
                Maruti Suzuki Swift की भारतीय बाजार में जबरदस्त डिमांड, सेगमेंट
                में 31 फीसदी की...
              </p>
              <p className="text-md  font-medium  mt-1 ">
                कार न्यूज़ Amit Rawat - June 23, 20250
              </p>
              <p className="text-sm font-semibold mt-2">
                4 जेनरेशन और 20 सालों में मारुति सुजुकी ने Swift की भारत में 30
                लाख यू
              </p>
            </div>
          </div>
        </Link>
      ))}
    </main>
  );
};

export default page;
