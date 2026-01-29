import React from "react";
import TD, { TH } from "./TD";

function Home() {
  return (
    <div>
      <div>
        <div className="bg-red-600 opacity-0.1 text-center py-3">
          <h1 className="text-[10px] sm:text-xl md:text-2xl lg:text-4xl text-white">
            Welcome to Jeevandhara Charitable Blood Bank
          </h1>
          <p className="text-white text-lg">Sharing Life. Saving lives</p>
        </div>
        <div className="flex flex-col md:flex-row ">
          <p className="text-[10px] sm:text-sm px-2 py-4">
            We are passionate about blood banking. Passionate about blood
            availability to every needy patient. Our compassion towards the
            human sufferings is the major factor that drives us for excellence
            in prompt and quality services to the society.
          </p>
          <div>
            <table border="1" cellSpacing="0" className="my-6 mx-10 ">
              <thead>
                <tr className="">
                  <TH>Blood Group</TH>
                  <TH>Whole Blood</TH>
                  <TH>Packed Cells</TH>
                  <TH>Frozen Plasma</TH>
                  <TH>Platelet</TH>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <TD>
                    A<sup>+ve</sup>
                  </TD>
                  <TD>0</TD>
                  <TD>27</TD>
                  <TD>50</TD>
                  <TD>0</TD>
                </tr>
                <tr>
                  <TD>
                    A<sup>-ve</sup>
                  </TD>
                  <TD>0</TD>
                  <TD>0</TD>
                  <TD>5</TD>
                  <TD>0</TD>
                </tr>
                <tr>
                  <TD>
                    B<sup>+ve</sup>
                  </TD>
                  <TD>0</TD>
                  <TD>8</TD>
                  <TD>79</TD>
                  <TD>0</TD>
                </tr>
                <tr>
                  <TD>
                    B<sup>-ve</sup>
                  </TD>
                  <TD>0</TD>
                  <TD>0</TD>
                  <TD>4</TD>
                  <TD>0</TD>
                </tr>
                <tr>
                  <TD>
                    O<sup>+ve</sup>
                  </TD>
                  <TD>0</TD>
                  <TD>0</TD>
                  <TD>94</TD>
                  <TD>0</TD>
                </tr>
                <tr>
                  <TD>
                    O<sup>-ve</sup>
                  </TD>
                  <TD>0</TD>
                  <TD>0</TD>
                  <TD>9</TD>
                  <TD>0</TD>
                </tr>
                <tr>
                  <TD>
                    AB<sup>+ve</sup>
                  </TD>
                  <TD>0</TD>
                  <TD>14</TD>
                  <TD>20</TD>
                  <TD>0</TD>
                </tr>
                <tr>
                  <TD>
                    AB<sup>-ve</sup>
                  </TD>
                  <TD>0</TD>
                  <TD>2</TD>
                  <TD>3</TD>
                  <TD>0</TD>
                </tr>
              </tbody>
            </table>
            <p className="text-end text-[10px] px-10">
              Status as on July 29, 2025 @ 10:27 AM{" "}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
