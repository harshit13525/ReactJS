import React from "react";

function Contact() {
  return (
    <>
    <h2 className="text-center my-5 ">
      <b>Contact</b>
    </h2>
      <form className="form bg-nevy-all text-white p-5">
        <div>
          <label>Name : </label>
          <input type="text" />
        </div>
        <div>
          <label>Contact No : </label>
          <input type="number" />
        </div>
        <div>
          <label>Details : </label>
          <input type="text" />
        </div>
        <button>Submit</button>
      </form>
    </>
  );
}

export default Contact;
