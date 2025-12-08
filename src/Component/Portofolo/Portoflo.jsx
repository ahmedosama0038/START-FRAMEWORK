import React, { useState } from "react";
import Ui from "../UI/Ui";
import PortofloCss from "./Portofolo.module.css";

export default function Portoflo() {
  const [imegs] = useState([
    {
      img_covr:
        "https://routeegy.github.io/startFramework/assets/images/poert1.png",
      title: "Project 1",
    },
    {
      img_covr:
        "https://routeegy.github.io/startFramework/assets/images/port3.png",
      title: "Project 2",
    },
    {
      img_covr:
        "https://routeegy.github.io/startFramework/assets/images/port2.png",
      title: "Project 3",
    },
    {
      img_covr:
        "https://routeegy.github.io/startFramework/assets/images/poert1.png",
      title: "Project 4",
    },
    {
      img_covr:
        "https://routeegy.github.io/startFramework/assets/images/port3.png",
      title: "Project 5",
    },
    {
      img_covr:
        "https://routeegy.github.io/startFramework/assets/images/port2.png",
      title: "Project 6",
    },
  ]);

  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <>
      <section className=" py-5 ">
        <div className=" container my-5">
          <div className="">
            <Ui title="portfolio component" textColor="#2C3E50" />
          </div>

          <div className="row g-4">
            {imegs.map((ietm, index) => (
              <div className="col-md-4 position-relative">
                <div className="iner position-relative  overflow-hidden shadow rounded">
                  <img
                    src={ietm.img_covr}
                    className=" img-fluid"
                    alt={ietm.title}
                    key={index}
                  />
                  <div
                    onClick={() => setSelectedImg(ietm.img_covr)}
                    className={`    d-flex justify-content-center align-items-center    ${PortofloCss.ilayr}  `}
                  >
                    <i
                      className={`   fa-solid fa-plus fs-1 fw-bold bg-transparent display-1 text-white   ${PortofloCss.iconn}`}
                    ></i>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {selectedImg && (
          <div
            className={`${PortofloCss.modulclos}`}
            onClick={() => setSelectedImg(null)}
          >
            <div
              className={`${PortofloCss.modul}`}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selectedImg} className={`${PortofloCss.modulImg}`} />
            </div>
          </div>
        )}
      </section>
    </>
  );
}
