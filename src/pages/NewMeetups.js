import NewMeetupForm from "../components/meetups/NewMeetupForm";
import { useNavigate } from "react-router-dom";

const NewMeetups = () => {
  const navigate = useNavigate();
  const addMeetupHandler = (meetupData) => {
    fetch("https://meetup-5b824-default-rtdb.firebaseio.com/meetup.json", {
      method: "POST",
      body: JSON.stringify(meetupData),
      headers: {
        "Content-Type": "Application/JSON",
      },
    }).then(() => {
      navigate("/");
    });
  };

  return (
    <section>
      <h1>Add New Meetup</h1>
      <NewMeetupForm onAddMeetupData={addMeetupHandler} />
    </section>
  );
};

export default NewMeetups;
