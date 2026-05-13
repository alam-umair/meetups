import { useRef } from "react";
import classes from "./NewMeetupForm.module.css";
import Card from "../UI/Card";

const NewMeetupForm = ({ onAddMeetupData }) => {
  const titleInputRef = useRef();
  const imageInputRef = useRef();
  const addressInputRef = useRef();
  const descriptionInputRef = useRef();

  const submitHandler = (e) => {
    e.preventDefault();

    const title = titleInputRef.current.value;
    const image = imageInputRef.current.value;
    const description = descriptionInputRef.current.value;
    const address = addressInputRef.current.value;

    const meetupData = {
      title: title,
      image: image,
      description: description,
      address: address,
    };

    onAddMeetupData(meetupData);

    titleInputRef.current.value = "";
    imageInputRef.current.value = "";
    descriptionInputRef.current.value = "";
    addressInputRef.current.value = "";
  };

  return (
    <Card>
      <form className={classes.form} onSubmit={submitHandler}>
        <div className={classes.control}>
          <label id="title">Title</label>
          <input
            type="text"
            htmlFor="title"
            required
            ref={titleInputRef}
          ></input>
        </div>
        <div className={classes.control}>
          <label id="image">Image</label>
          <input
            type="url"
            htmlFor="image"
            required
            ref={imageInputRef}
          ></input>
        </div>
        <div className={classes.control}>
          <label id="address">Address</label>
          <input
            type="text"
            htmlFor="address"
            required
            ref={addressInputRef}
          ></input>
        </div>
        <div className={classes.control}>
          <label id="description">Description</label>
          <textarea
            type="text"
            htmlFor="description"
            row="8"
            required
            ref={descriptionInputRef}
          ></textarea>
        </div>
        <div className={classes.actions}>
          <button>Add New Meetup</button>
        </div>
      </form>
    </Card>
  );
};

export default NewMeetupForm;
