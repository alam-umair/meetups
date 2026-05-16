import { useState, useEffect } from "react";
import MeetupList from "../components/meetups/MeetupList";

const AllMeetups = () => {
  const [meetupFetchedData, setMeetupFetchedData] = useState([]);
  useEffect(() => {
    fetch("https://meetup-5b824-default-rtdb.firebaseio.com/meetup.json")
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        const meetupData = [];

        for (const key in data) {
          meetupData.push({ id: key, ...data[key] });
        }

        setMeetupFetchedData(meetupData);
      });
  }, []);

  return (
    <div>
      <h1>All Meetups</h1>
      <section>
        <MeetupList meetups={meetupFetchedData} />
      </section>
    </div>
  );
};
export default AllMeetups;
