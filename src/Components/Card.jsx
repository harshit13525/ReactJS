import React from "react";

export default function Card() {
  return (
    <>
      <div className="text-white pro rounded-4 m-3">
        <div className="p-5">
          <img className="w-75 " src="pr1.jpg"  alt="Card image cap" />
          <div className="card-body">
            <h5 className="card-title py-4">Card title</h5>
            <p>Lorem ipsum dolor sit amet consectetur elit. itaque odio voluptatum optio eveniet magni similique.</p>
          </div>
          <div className="card-body">
            <a href="#" className="card-link py-5 px-3 text-warning">
              project link
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
